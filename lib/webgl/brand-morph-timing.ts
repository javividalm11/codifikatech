/** Long readable holds, with a continuous return to the first shape. Seconds are active time. */
export const brandMorphDuration = 18;

export function brandMorphProgress(seconds: number): number {
  const time = Math.max(0, seconds) % brandMorphDuration;
  const smooth = (value: number) => value * value * (3 - 2 * value);
  if (time < 4) return 0;
  if (time < 7) return smooth((time - 4) / 3);
  if (time < 11) return 1;
  if (time < 14) return 1 - smooth((time - 11) / 3);
  return 0;
}
