import { mediaClamp01 } from "#ui/media/mediaClamp01.js"

export type ScrubVideoTimeInput = {
  readonly progress: number
  readonly duration: number
  readonly start?: number
  readonly end?: number
  readonly endMargin?: number
}

export function scrubVideoTimeCompute(input: ScrubVideoTimeInput): number | undefined {
  const { progress, duration } = input
  if (!Number.isFinite(duration)) return undefined
  const start = input.start ?? 0
  const end = input.end ?? 1
  const t = end > start ? mediaClamp01((progress - start) / (end - start)) : progress >= end ? 1 : 0
  return Math.max(Math.min(t * duration, duration - (input.endMargin ?? 0.05)), 0)
}
