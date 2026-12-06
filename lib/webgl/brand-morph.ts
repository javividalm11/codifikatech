import { codifikaLogoPoints } from './codifika-mask';
import { codifikaParticlePalette } from './codifika-palette';
import { brandMorphProgress } from './brand-morph-timing';

export type BrandMorphController = {
  setRunning(running: boolean): void;
  dispose(): void;
};

const color = (hex: string) =>
  `vec3(${[1, 3, 5].map((offset) => (parseInt(hex.slice(offset, offset + 2), 16) / 255).toFixed(5)).join(',')})`;

const vertexSource = `
  attribute vec2 aLogo;
  attribute vec2 aText;
  attribute vec2 aScatter;
  attribute float aSeed;
  uniform float uTime;
  uniform float uMorph;
  uniform float uAssembly;
  uniform float uAspect;
  uniform float uPointSize;
  varying float vTone;
  void main() {
    vec2 logo = aLogo * vec2(min(1.0, 1.0 / uAspect), min(1.0, uAspect)) * 0.94;
    vec2 point = mix(logo, aText, uMorph);
    // The same dots travel between both masks; the cloud opens only during the transition.
    float dispersion = sin(uMorph * 3.14159265);
    point += aScatter * dispersion * 0.48;
    point = mix(aScatter * 1.65, point, uAssembly);
    point += vec2(sin(uTime * 0.8 + aSeed * 21.0), cos(uTime * 0.65 + aSeed * 17.0)) * 0.0035;
    gl_Position = vec4(point, 0.0, 1.0);
    gl_PointSize = uPointSize * (0.85 + aSeed * 0.3);
    vTone = clamp(0.5 + point.x * 0.3 + point.y * 0.4, 0.0, 1.0);
  }
`;
const fragmentSource = `
  precision mediump float;
  varying float vTone;
  void main() {
    float dotAlpha = 1.0 - smoothstep(0.34, 0.49, length(gl_PointCoord - vec2(0.5)));
    vec3 brand = mix(${color(codifikaParticlePalette.blue)}, ${color(codifikaParticlePalette.cyan)}, vTone);
    gl_FragColor = vec4(brand, dotAlpha);
  }
`;

function textPoints(fontFamily: string): number[] {
  const mask = document.createElement('canvas');
  mask.width = 1024;
  mask.height = 768;
  const context = mask.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('Text mask unavailable');
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillStyle = '#fff';
  const lines = ['Codifika', 'Technologies'];
  context.font = `700 148px ${fontFamily}`;
  const size = Math.min(
    148,
    (960 / Math.max(...lines.map((line) => context.measureText(line).width))) * 148,
  );
  context.font = `700 ${size}px ${fontFamily}`;
  lines.forEach((line, index) => context.fillText(line, 512, 284 + index * 196));
  const pixels = context.getImageData(0, 0, mask.width, mask.height).data;
  const points: number[] = [];
  for (let y = 0; y < mask.height; y += 3)
    for (let x = 0; x < mask.width; x += 3)
      if (pixels[(y * mask.width + x) * 4 + 3] > 160)
        points.push((x / mask.width) * 2 - 1, 1 - (y / mask.height) * 2);
  if (points.length < 2) throw new Error('Empty text mask');
  return points;
}

export function createBrandMorph(
  canvas: HTMLCanvasElement,
  onFailure: () => void,
): BrandMorphController {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: false,
    powerPreference: 'low-power',
  });
  if (!gl) throw new Error('WebGL unavailable');
  const program = gl.createProgram();
  const buffer = gl.createBuffer();
  const shaders: WebGLShader[] = [];
  let observer: ResizeObserver | undefined;
  let disposed = false;
  let running = false;
  let frame = 0;
  let lastFrame: number | null = null;
  let seconds = 0;
  let pixelRatio = 1;
  let width = 1;
  const count = 4800;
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
    if (buffer) gl!.deleteBuffer(buffer);
    if (program) gl!.deleteProgram(program);
    shaders.forEach((shader) => gl!.deleteShader(shader));
    gl!.getExtension('WEBGL_lose_context')?.loseContext();
  }
  function contextLost(event: Event) {
    event.preventDefault();
    dispose();
    onFailure();
  }
  try {
    if (!program || !buffer) throw new Error('WebGL allocation unavailable');
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertexSource],
      [gl.FRAGMENT_SHADER, fragmentSource],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) throw new Error('Shader unavailable');
      shaders.push(shader);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw new Error('Shader program unavailable');
    gl.useProgram(program);
    const logo = codifikaLogoPoints();
    const text = textPoints(getComputedStyle(canvas).fontFamily);
    const points = new Float32Array(count * 7);
    for (let index = 0; index < count; index++) {
      const logoIndex = Math.floor((index / count) * (logo.length / 2)) * 2;
      // Coprime permutation spreads trajectories without changing the destination silhouettes.
      const textIndex = Math.floor((((index * 1999) % count) / count) * (text.length / 2)) * 2;
      const seed = ((index * 16807 + 1) % 2147483647) / 2147483647;
      const angle = index * 2.39996323;
      const radius = Math.sqrt((index + 0.5) / count);
      points.set(
        [
          logo[logoIndex] * 2 - 1,
          1 - logo[logoIndex + 1] * 2,
          text[textIndex],
          text[textIndex + 1],
          Math.cos(angle) * radius,
          Math.sin(angle) * radius,
          (seed * 97.13) % 1,
        ],
        index * 7,
      );
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
    for (const [name, size, offset] of [
      ['aLogo', 2, 0],
      ['aText', 2, 2],
      ['aScatter', 2, 4],
      ['aSeed', 1, 6],
    ] as const) {
      const location = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, size, gl.FLOAT, false, 7 * 4, offset * 4);
    }
    const timeLocation = gl.getUniformLocation(program, 'uTime');
    const morphLocation = gl.getUniformLocation(program, 'uMorph');
    const assemblyLocation = gl.getUniformLocation(program, 'uAssembly');
    const aspectLocation = gl.getUniformLocation(program, 'uAspect');
    const sizeLocation = gl.getUniformLocation(program, 'uPointSize');
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);
    function render() {
      if (disposed) return;
      gl!.uniform1f(timeLocation, seconds);
      gl!.uniform1f(morphLocation, brandMorphProgress(seconds));
      const intro = Math.min(1, seconds / 1.8);
      gl!.uniform1f(assemblyLocation, intro * intro * (3 - 2 * intro));
      gl!.uniform1f(sizeLocation, Math.max(2, Math.min(3.1, width / 155)) * pixelRatio);
      gl!.clear(gl!.COLOR_BUFFER_BIT);
      gl!.drawArrays(gl!.POINTS, 0, count);
    }
    function resize() {
      if (disposed) return;
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      width = bounds.width;
      pixelRatio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(bounds.width * pixelRatio));
      canvas.height = Math.max(1, Math.round(bounds.height * pixelRatio));
      gl!.viewport(0, 0, canvas.width, canvas.height);
      gl!.uniform1f(aspectLocation, bounds.width / bounds.height);
      render();
    }
    function tick(now: number) {
      if (disposed || !running) return;
      if (lastFrame === null || now - lastFrame >= 1000 / 30 - 0.5) {
        if (lastFrame !== null) seconds += Math.min((now - lastFrame) / 1000, 0.1);
        lastFrame = now;
        render();
      }
      frame = requestAnimationFrame(tick);
    }
    observer = new ResizeObserver(resize);
    observer.observe(canvas);
    canvas.addEventListener('webglcontextlost', contextLost);
    resize();
    return {
      setRunning(value) {
        if (running === value || disposed) return;
        running = value;
        canvas.dataset.running = String(value);
        stop();
        if (running) frame = requestAnimationFrame(tick);
      },
      dispose,
    };
  } catch (error) {
    dispose();
    throw error;
  }
}
