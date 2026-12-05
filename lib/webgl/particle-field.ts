/** Original GPU particle surface, shaped from the authorized symbol's alpha. No GPU textures. */
import type { HeroPointer } from '@/lib/hero-title-motion';
import { codifikaLogoPoints, codifikaMaskWidth, codifikaMaskHeight } from './codifika-mask';
import { codifikaParticlePalette } from './codifika-palette';
export type ParticleFieldController = {
  setPointer(x: number, y: number, active: boolean): void;
  setVisible(visible: boolean): void;
  dispose(): void;
};

const colorVector = (hex: string) =>
  `vec3(${[1, 3, 5].map((start) => (parseInt(hex.slice(start, start + 2), 16) / 255).toFixed(5)).join(', ')})`;

const vertexSource = `
  attribute vec3 aGrid;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uAspect;
  uniform float uHeight;
  uniform vec2 uLogoSize;
  uniform vec3 uPointer;
  varying float vAlpha;
  varying float vTone;
  varying float vLogo;
  varying float vBrandTone;
  float hash(vec2 seed) {
    return fract(sin(dot(seed, vec2(127.1, 311.7))) * 43758.5453);
  }
  void main() {
    float logo = step(0.1, aGrid.z);
    vec2 point = vec2(aGrid.x * uAspect, aGrid.y);
    // A single soft assembly resolves into the official silhouette, then stays readable.
    float assembly = smoothstep(0.0, 1.9, uTime);
    vec2 origin = vec2(hash(aGrid.xy), hash(aGrid.yx + 1.7)) * 2.0 - 1.0;
    origin.x *= uAspect;
    point = mix(mix(origin, point, assembly), point, 1.0 - logo);
    float pixel = 2.0 / uHeight;
    point += vec2(sin(aGrid.y * 4.0 + uTime * 0.42) * 1.8,
                  sin(aGrid.x * 3.0 - uTime * 0.36) * 2.2) * pixel;

    vec2 offset = (point - vec2(uPointer.x * uAspect, uPointer.y)) / pixel;
    float compact = 1.0 - smoothstep(600.0, 900.0, uHeight * uAspect);
    float radius = mix(155.0, 105.0, compact);
    vec2 brush = offset / vec2(0.85, 1.0);
    float influence = exp(-dot(brush, brush) / (radius * radius)) * uPointer.z;
    // A bounded square-normal repulsion gathers rows along a pinched, vertical opening.
    // The far field stays ordered; no tangential rotation or travelling circular crest.
    float norm = max(max(abs(offset.x) / 0.78, abs(offset.y)), 4.0);
    vec2 direction = offset / norm;
    point += direction * mix(65.0, 40.0, compact) * influence * pixel * mix(1.0, 0.65, logo);

    gl_Position = vec4(point.x / uAspect, point.y, 0.0, 1.0);
    gl_PointSize = (mix(1.8, aGrid.z, logo) + influence * 0.25) * uPixelRatio;
    vAlpha = mix(0.14, mix(0.14, 0.72, assembly), logo) + influence * 0.2;
    vTone = influence;
    vLogo = logo;
    // Match the static mark's diagonal gradient, using the undeformed logo geometry.
    vBrandTone = clamp(0.5 + 0.5 * (aGrid.x / uLogoSize.x + (aGrid.y + 0.1) / uLogoSize.y), 0.0, 1.0);
  }
`;

const fragmentSource = `
  precision mediump float;
  varying float vAlpha;
  varying float vTone;
  varying float vLogo;
  varying float vBrandTone;
  void main() {
    float radius = length(gl_PointCoord - vec2(0.5));
    float dot = 1.0 - smoothstep(0.30, 0.49, radius);
    vec3 brand = mix(${colorVector(codifikaParticlePalette.blue)}, ${colorVector(codifikaParticlePalette.cyan)}, vBrandTone);
    vec3 base = mix(vec3(0.32, 0.48, 0.53), brand, vLogo);
    vec3 color = mix(base, ${colorVector(codifikaParticlePalette.highlight)}, vTone * 0.65);
    gl_FragColor = vec4(color, dot * vAlpha);
  }
`;

export async function createParticleField(
  canvas: HTMLCanvasElement,
  onFailure: () => void,
  signal: AbortSignal,
  onInteraction?: (pointer: HeroPointer) => void,
): Promise<ParticleFieldController> {
  const context = canvas.getContext('webgl', {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    powerPreference: 'low-power',
  });
  if (!context) throw new Error('WebGL unavailable');
  const gl = context;
  const shaders: WebGLShader[] = [];
  const program = gl.createProgram();
  const buffer = gl.createBuffer();
  if (!program || !buffer) {
    if (program) gl.deleteProgram(program);
    if (buffer) gl.deleteBuffer(buffer);
    throw new Error('WebGL allocation unavailable');
  }
  let disposed = false;
  let visible = true;
  let frame = 0;
  let seconds = 0;
  let lastFrame: number | null = null;
  let count = 0;
  let width = 1;
  let height = 1;
  let aspect = 1;
  const pointer = { x: 0.5, y: 0.5, strength: 0 };
  const pointerTarget = { x: 0.5, y: 0.5, strength: 0 };
  let pixelRatio = 1;
  let observer: ResizeObserver | undefined;
  const logoPoints = codifikaLogoPoints();
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastFrame = null;
  }
  function dispose() {
    if (disposed) return;
    disposed = true;
    stop();
    observer?.disconnect();
    canvas.removeEventListener('webglcontextlost', contextLost);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
    shaders.forEach((shader) => gl.deleteShader(shader));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
  function contextLost(event: Event) {
    event.preventDefault();
    dispose();
    onFailure();
  }
  try {
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertexSource],
      [gl.FRAGMENT_SHADER, fragmentSource],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) throw new Error('Shader allocation unavailable');
      shaders.push(shader);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    // Query completion without blocking on the driver. The static texture stays visible.
    const parallel = gl.getExtension('KHR_parallel_shader_compile');
    await new Promise<void>((resolve, reject) => {
      let compilationFrame = 0;
      function finish(error?: Error) {
        cancelAnimationFrame(compilationFrame);
        signal.removeEventListener('abort', aborted);
        if (error) reject(error);
        else resolve();
      }
      function aborted() {
        finish(new Error('Particle initialization cancelled'));
      }
      function check() {
        if (signal.aborted) return aborted();
        if (gl.isContextLost()) return finish(new Error('WebGL context lost'));
        if (!parallel || gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) finish();
        else compilationFrame = requestAnimationFrame(check);
      }
      signal.addEventListener('abort', aborted, { once: true });
      compilationFrame = requestAnimationFrame(check);
    });
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('Program unavailable');
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    const gridLocation = gl.getAttribLocation(program, 'aGrid');
    gl.enableVertexAttribArray(gridLocation);
    gl.vertexAttribPointer(gridLocation, 3, gl.FLOAT, false, 0, 0);
    const timeLocation = gl.getUniformLocation(program, 'uTime');
    const ratioLocation = gl.getUniformLocation(program, 'uPixelRatio');
    const aspectLocation = gl.getUniformLocation(program, 'uAspect');
    const heightLocation = gl.getUniformLocation(program, 'uHeight');
    const logoSizeLocation = gl.getUniformLocation(program, 'uLogoSize');
    const pointerLocation = gl.getUniformLocation(program, 'uPointer');
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    function render() {
      if (disposed) return;
      gl!.uniform1f(timeLocation, seconds);
      gl!.uniform1f(ratioLocation, pixelRatio);
      gl.uniform1f(aspectLocation, aspect);
      gl.uniform1f(heightLocation, height);
      gl.uniform3f(pointerLocation, pointer.x * 2 - 1, 1 - pointer.y * 2, pointer.strength);
      gl!.clear(gl!.COLOR_BUFFER_BIT);
      gl!.drawArrays(gl!.POINTS, 0, count);
      onInteraction?.(pointer);
    }
    function resize() {
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height || disposed) return;
      if (width !== bounds.width || height !== bounds.height || count === 0) {
        width = bounds.width;
        height = bounds.height;
        aspect = width / height;
        const spacing = Math.max(32, Math.sqrt((width * height) / 3_000));
        const columns = Math.ceil(width / spacing) + 3;
        const rows = Math.ceil(height / spacing) + 3;
        const grid: number[] = [];
        for (let row = 0; row < rows; row++)
          for (let column = 0; column < columns; column++)
            grid.push(
              (((column - 0.5) * spacing) / width) * 2 - 1,
              1 - (((row - 0.5) * spacing) / height) * 2,
              0,
            );
        const logoWidth = Math.min(
          width * 0.84,
          800,
          (height * 0.86 * codifikaMaskWidth) / codifikaMaskHeight,
        );
        const logoHeight = (logoWidth * codifikaMaskHeight) / codifikaMaskWidth;
        gl.uniform2f(logoSizeLocation, (logoWidth / width) * 2, (logoHeight / height) * 2);
        const pointSize = Math.max(1.2, Math.min(3.1, (logoWidth / codifikaMaskWidth) * 0.46));
        for (let index = 0; index < logoPoints.length; index += 2) {
          const x = width * 0.5 + (logoPoints[index] - 0.5) * logoWidth;
          const y = height * 0.55 + (logoPoints[index + 1] - 0.5) * logoHeight;
          grid.push((x / width) * 2 - 1, 1 - (y / height) * 2, pointSize);
        }
        count = grid.length / 3;
        gl!.bufferData(gl!.ARRAY_BUFFER, new Float32Array(grid), gl!.STATIC_DRAW);
      }
      // Bound fill rate, including on very large or high-DPI screens.
      pixelRatio = Math.min(
        devicePixelRatio || 1,
        width <= 760 ? 1.25 : 1.5,
        Math.sqrt(2_000_000 / (width * height)),
      );
      canvas.width = Math.max(1, Math.round(width * pixelRatio));
      canvas.height = Math.max(1, Math.round(height * pixelRatio));
      gl!.viewport(0, 0, canvas.width, canvas.height);
      render();
    }
    function tick(now: number) {
      frame = 0;
      if (disposed || !visible) return;
      if (lastFrame === null || now - lastFrame >= 1000 / 30 - 0.5) {
        const delta = lastFrame === null ? 0 : Math.min((now - lastFrame) / 1000, 0.1);
        if (lastFrame !== null) seconds += (now - lastFrame) / 1000;
        lastFrame = now;
        const blend = 1 - Math.exp(-delta * 10);
        pointer.x += (pointerTarget.x - pointer.x) * blend;
        pointer.y += (pointerTarget.y - pointer.y) * blend;
        pointer.strength +=
          (pointerTarget.strength - pointer.strength) * (1 - Math.exp(-delta * 5));
        render();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      stop();
      if (!disposed && visible) frame = requestAnimationFrame(tick);
    }
    observer = new ResizeObserver(resize);
    observer.observe(canvas);
    canvas.addEventListener('webglcontextlost', contextLost);
    resize();
    sync();
    return {
      setPointer(x, y, active) {
        pointerTarget.x = Math.max(0, Math.min(1, x));
        pointerTarget.y = Math.max(0, Math.min(1, y));
        pointerTarget.strength = active ? 1 : 0;
      },
      setVisible(value) {
        if (visible === value) return;
        visible = value;
        sync();
      },
      dispose,
    };
  } catch (error) {
    dispose();
    throw error;
  }
}
