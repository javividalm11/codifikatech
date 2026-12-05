const radians = Math.PI / 180;
const turn = Math.PI * 2;
export const RIBBON_SPIN = 2.3 * radians;

export const RIBBON_MOTIONS = [
  {
    period: 16,
    phase: 0.35,
    direction: 1,
    tilt: 6 * radians,
    spinAxis: [0.05, 1, 0.08],
    tiltAxis: [1, 0, 0.06],
  },
  {
    period: 20,
    phase: 2.4,
    direction: -1,
    tilt: 7 * radians,
    spinAxis: [-0.08, 1, -0.05],
    tiltAxis: [1, 0.03, -0.08],
  },
  {
    period: 24,
    phase: 4.55,
    direction: 1,
    tilt: 5.5 * radians,
    spinAxis: [0.09, 1, -0.06],
    tiltAxis: [1, -0.02, 0.1],
  },
] as const;

// Analytic closed paths: orientation AND its derivatives repeat at each period.
// Short arcs preserve the horizontal silhouette while paired sine/cosine axes
// keep each ribbon moving smoothly through its turning points.
export function sampleRibbonMotion(index: number, seconds: number) {
  const motion = RIBBON_MOTIONS[index];
  const phase = motion.phase + motion.direction * turn * (seconds / motion.period);
  return {
    spin: Math.cos(phase) * RIBBON_SPIN,
    tilt: Math.sin(phase) * motion.tilt,
    reflection: Math.sin(phase) * 0.22 + Math.cos(phase) * 0.09 + index * 0.13,
  };
}

// Time advances only between displayed frames; pauses retain the exact pose.
export class ActiveSceneClock {
  private seconds = 0;
  private previous: number | undefined;
  sample(timestamp: number) {
    if (this.previous !== undefined) this.seconds += Math.max(0, timestamp - this.previous) / 1000;
    this.previous = timestamp;
    return this.seconds;
  }
  hold() {
    this.previous = undefined;
  }
}
