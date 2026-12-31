const snapDistance = 0.0005

export function mediaSmoothingStep(current: number, target: number, dtSeconds: number, lagSeconds: number): number {
  if (!(lagSeconds > 0) || !(dtSeconds > 0)) return lagSeconds > 0 ? current : target
  const next = current + (target - current) * (1 - Math.exp((-3 * dtSeconds) / lagSeconds))
  return Math.abs(target - next) < snapDistance ? target : next
}
