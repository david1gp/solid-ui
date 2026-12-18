/** Clamps to 0..1; NaN becomes 0. */
export function mediaClamp01(value: number): number {
  if (!(value > 0)) return 0
  return value > 1 ? 1 : value
}
