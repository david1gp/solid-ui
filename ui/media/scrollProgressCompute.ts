import { mediaClamp01 } from "#ui/media/mediaClamp01.js"

export type ScrollProgressInput = {
  /** Viewport-relative top of the element (`getBoundingClientRect().top`). */
  readonly top: number
  readonly height: number
  readonly viewportHeight: number
  /** Line of the viewport (0 = top, 1 = bottom) where progress is 0: the element's top reaches it. Default 1. */
  readonly from?: number
  /** Line of the viewport (0 = top, 1 = bottom) where progress is 1: the element's bottom reaches it. Default 0. */
  readonly to?: number
}

/**
 * Element progress 0..1, clamped. The defaults (`from` 1, `to` 0) are ScrollTrigger's `top bottom` → `bottom top`:
 * 0 when the element's top enters at the bottom of the screen, 1 when its bottom leaves at the top.
 * A pinned scene uses `from: 0, to: 1` (`top top` → `bottom bottom`).
 */
export function scrollProgressCompute(input: ScrollProgressInput): number {
  const { top, height, viewportHeight } = input
  const from = input.from ?? 1
  const to = input.to ?? 0
  const distance = (from - to) * viewportHeight + height
  const travelled = from * viewportHeight - top
  if (!(distance > 0)) return travelled >= 0 ? 1 : 0
  return mediaClamp01(travelled / distance)
}
