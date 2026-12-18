/** Distance to the target below which the smoothing snaps onto it. */
const snapDistance = 0.0005

/**
 * One frame of catch-up: exponential smoothing that reaches ~95% of the way after `lagSeconds`
 * (the feel of a ScrollTrigger `scrub: <seconds>`). A lag of 0 or less returns the target.
 */
export function mediaSmoothingStep(current: number, target: number, dtSeconds: number, lagSeconds: number): number {
  if (!(lagSeconds > 0) || !(dtSeconds > 0)) return lagSeconds > 0 ? current : target
  const next = current + (target - current) * (1 - Math.exp((-3 * dtSeconds) / lagSeconds))
  return Math.abs(target - next) < snapDistance ? target : next
}
