import { createRibbonGeometry } from './ribbon-geometry';
import { ActiveSceneClock, RIBBON_MOTIONS, sampleRibbonMotion } from './ribbon-motion';
import {
  ACESFilmicToneMapping,
  DataTexture,
  DirectionalLight,
  EquirectangularReflectionMapping,
  FloatType,
  Group,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  MeshStandardMaterial,
  OrthographicCamera,
  PlaneGeometry,
  PMREMGenerator,
  PointLight,
  Quaternion,
  RGBAFormat,
  RepeatWrapping,
  Scene,
  ShaderMaterial,
  Vector3,
  WebGLRenderer,
} from 'three';

export interface RibbonSceneController {
  setPaused(paused: boolean): void;
  setVisible(visible: boolean): void;
  dispose(): void;
}

// Original HDR studio illumination, generated in memory in linear colour space.
function createStudioTexture() {
  const width = 256;
  const height = 128;
  const data = new Float32Array(width * height * 4);
  const panels = [
    { u: 0.18, v: 0.3, w: 0.1, h: 0.22, color: [6, 6.3, 7] },
    { u: 0.72, v: 0.36, w: 0.14, h: 0.2, color: [3.4, 3.6, 4.1] },
    { u: 0.48, v: 0.1, w: 0.3, h: 0.065, color: [5, 5, 5.2] },
    { u: 0.91, v: 0.57, w: 0.08, h: 0.18, color: [0.45, 0.3, 5.4] },
    { u: 0.4, v: 0.55, w: 0.055, h: 0.2, color: [1.1, 3.3, 2.7] },
  ];
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const offset = (y * width + x) * 4;
      data[offset] = 0.035;
      data[offset + 1] = 0.045;
      data[offset + 2] = 0.09;
      data[offset + 3] = 1;
      for (const panel of panels) {
        const distance = Math.abs(x / width - panel.u);
        const dx = Math.min(distance, 1 - distance) / panel.w;
        const dy = (y / height - panel.v) / panel.h;
        const strength = Math.exp(-(dx * dx + dy * dy) * 2);
        for (let channel = 0; channel < 3; channel++)
          data[offset + channel] += panel.color[channel] * strength;
      }
    }
  }
  const texture = new DataTexture(data, width, height, RGBAFormat, FloatType);
  texture.mapping = EquirectangularReflectionMapping;
  texture.needsUpdate = true;
  return texture;
}

function createBrushedTexture() {
  const width = 128;
  const height = 256;
  const data = new Uint8Array(width * height * 4);
  for (let y = 0; y < height; y++) {
    const grain = Math.sin(y * 127.1 + 311.7) * 43758.5453;
    const line = 168 + (grain - Math.floor(grain)) * 38;
    for (let x = 0; x < width; x++) {
      const offset = (y * width + x) * 4;
      const value = line + Math.sin(x * 0.2 + y) * 3;
      data[offset] = data[offset + 1] = data[offset + 2] = value;
      data[offset + 3] = 255;
    }
  }
  const texture = new DataTexture(data, width, height);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.repeat.set(8, 1);
  texture.needsUpdate = true;
  return texture;
}

export function createRibbonScene(
  canvas: HTMLCanvasElement,
  context: WebGL2RenderingContext,
  onUnavailable: () => void,
): RibbonSceneController {
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, stencil: false });
  renderer.setClearColor(0x05091d, 0);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  const scene = new Scene();
  const camera = new OrthographicCamera(-6, 6, 1.85, -1.85, 0.1, 50);
  camera.position.set(0, 6, 11);
  camera.lookAt(0, -0.1, 0);
  const sculpture = new Group();
  scene.add(sculpture);
  const geometries = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map(createRibbonGeometry);
  const brushed = createBrushedTexture();
  const silver = new MeshStandardMaterial({
    color: 0xc9cddd,
    metalness: 1,
    roughness: 0.38,
    roughnessMap: brushed,
    bumpMap: brushed,
    bumpScale: 0.0015,
    envMapIntensity: 1.6,
  });
  const ribbons = geometries.map((geometry, index) => {
    const material = silver.clone();
    const mesh = new Mesh(geometry, material);
    mesh.name = `ribbon-${index + 1}`;
    sculpture.add(mesh);
    return {
      mesh,
      material,
      spinAxis: new Vector3(...RIBBON_MOTIONS[index].spinAxis).normalize(),
      tiltAxis: new Vector3(...RIBBON_MOTIONS[index].tiltAxis).normalize(),
    };
  });
  silver.dispose();
  sculpture.scale.y = 0.78;
  const studio = createStudioTexture();
  const pmrem = new PMREMGenerator(renderer);
  let environment: ReturnType<typeof pmrem.fromEquirectangular> | undefined;
  const glowGeometry = new PlaneGeometry(13, 6);
  const glowMaterial = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader: `varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `varying vec2 vUv;
      void main() {
        vec2 p = vUv - 0.5;
        float base = exp(-dot(p * vec2(2.4, 6.0), p * vec2(2.4, 6.0)) * 4.0);
        float mint = exp(-dot((p - vec2(-0.17, 0.0)) * vec2(8.0, 5.0),
                             (p - vec2(-0.17, 0.0)) * vec2(8.0, 5.0)) * 2.0);
        vec3 color = mix(vec3(0.17, 0.11, 0.65), vec3(0.28, 0.65, 0.57), mint);
        gl_FragColor = vec4(color, base * 0.32);
      }`,
  });
  const glow = new Mesh(glowGeometry, glowMaterial);
  glow.rotation.x = -Math.PI / 2;
  glow.position.y = -1.1;
  scene.add(glow);
  const key = new DirectionalLight(0xe2e7ff, 3);
  key.position.set(-2, 5, 4);
  scene.add(key);
  const indigo = new PointLight(0x6351ff, 35, 14);
  indigo.position.set(4, 0, -3);
  scene.add(indigo);
  const mint = new PointLight(0xa7f3d0, 16, 12);
  mint.position.set(-3, 2, 3);
  scene.add(mint);

  let disposed = false;
  let paused = false;
  let visible = true;
  let frame = 0;
  let previous = 0;
  let displayedTime = 0;
  const clock = new ActiveSceneClock();
  const tiltRotation = new Quaternion();
  let pointerX = 0;
  let pointerY = 0;
  let smoothX = 0;
  let smoothY = 0;
  const parent = canvas.parentElement!;
  const canAnimate = () => !disposed && !paused && visible && !document.hidden;

  function render() {
    renderer.render(scene, camera);
  }

  function pose(seconds: number, delta: number) {
    const damping = 1 - Math.exp(-delta * 5);
    smoothX += (pointerX - smoothX) * damping;
    smoothY += (pointerY - smoothY) * damping;
    sculpture.rotation.set(smoothY * 0.02, smoothX * 0.03, 0);
    for (const [index, ribbon] of ribbons.entries()) {
      const motion = sampleRibbonMotion(index, seconds);
      ribbon.mesh.quaternion.setFromAxisAngle(ribbon.spinAxis, motion.spin);
      tiltRotation.setFromAxisAngle(ribbon.tiltAxis, motion.tilt);
      ribbon.mesh.quaternion.multiply(tiltRotation);
      ribbon.material.envMapRotation.set(0, motion.reflection, 0);
    }
  }

  function tick(now: number) {
    frame = 0;
    if (!canAnimate()) return;
    if (!previous || now - previous >= 1000 / 30 - 0.5) {
      const seconds = clock.sample(now);
      pose(seconds, seconds - displayedTime);
      displayedTime = seconds;
      previous = now;
      render();
    }
    frame = requestAnimationFrame(tick);
  }

  function synchronize() {
    cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
    clock.hold();
    if (canAnimate()) frame = requestAnimationFrame(tick);
  }

  function resize() {
    if (disposed) return;
    const { width, height } = parent.getBoundingClientRect();
    if (!width || !height) return;
    const aspect = width / height;
    const halfHeight = Math.max(1.85, 5.3 / aspect);
    camera.left = -halfHeight * aspect;
    camera.right = halfHeight * aspect;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
    const ratio = Math.min(
      window.devicePixelRatio,
      width < 600 ? 1.25 : 1.5,
      Math.sqrt(1_200_000 / (width * height)),
    );
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    render();
  }

  function pointer(event: PointerEvent) {
    if (event.pointerType !== 'mouse' || !canAnimate()) return;
    const box = parent.getBoundingClientRect();
    pointerX = ((event.clientX - box.left) / box.width) * 2 - 1;
    pointerY = ((event.clientY - box.top) / box.height) * 2 - 1;
  }
  function resetPointer() {
    pointerX = pointerY = 0;
  }
  function contextLost(event: Event) {
    event.preventDefault();
    onUnavailable();
  }
  const resizeObserver = new ResizeObserver(resize);

  function dispose() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    document.removeEventListener('visibilitychange', synchronize);
    parent.removeEventListener('pointermove', pointer);
    parent.removeEventListener('pointerleave', resetPointer);
    canvas.removeEventListener('webglcontextlost', contextLost);
    for (const geometry of geometries) geometry.dispose();
    silver.dispose();
    for (const ribbon of ribbons) ribbon.material.dispose();
    brushed.dispose();
    glowGeometry.dispose();
    glowMaterial.dispose();
    environment?.dispose();
    studio.dispose();
    pmrem.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  }

  try {
    environment = pmrem.fromEquirectangular(studio);
    scene.environment = environment.texture;
    for (const ribbon of ribbons) ribbon.material.envMap = environment.texture;
    pose(0, 0);
    studio.dispose();
    pmrem.dispose();
    resize();
    resizeObserver.observe(parent);
    parent.addEventListener('pointermove', pointer, { passive: true });
    parent.addEventListener('pointerleave', resetPointer);
    document.addEventListener('visibilitychange', synchronize);
    canvas.addEventListener('webglcontextlost', contextLost);
    synchronize();
  } catch (error) {
    dispose();
    throw error;
  }
  return {
    setPaused(value) {
      paused = value;
      synchronize();
    },
    setVisible(value) {
      visible = value;
      synchronize();
    },
    dispose,
  };
}
