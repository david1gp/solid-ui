import { mediaClamp01 } from "#ui/media/mediaClamp01.js"

export type ScrubVideoTimeInput = {
  readonly progress: number
  readonly duration: number
  /** Progress at which the video starts / ends (default 0 and 1). */
  readonly start?: number
  readonly end?: number
  /** The last frame is kept this many seconds before the very end so a seek never lands past the video. */
  readonly endMargin?: number
}

/** `currentTime` for a scroll progress: first frame before `start`, last frame after `end`; undefined without a duration. */
export function scrubVideoTimeCompute(input: ScrubVideoTimeInput): number | undefined {
  const { progress, duration } = input
  if (!Number.isFinite(duration)) return undefined
  const start = input.start ?? 0
  const end = input.end ?? 1
  const t = end > start ? mediaClamp01((progress - start) / (end - start)) : progress >= end ? 1 : 0
  return Math.max(Math.min(t * duration, duration - (input.endMargin ?? 0.05)), 0)
}
