import type { Element as JSXElement } from "solid-js"

export type ScrubVideoProps = {
  readonly src: string
  /** Shown by the browser until the first frame (and kept as the still of the video box). */
  readonly poster?: string
  /** Scene progress 0..1 that drives the film. Default: the scroll progress of the video element itself. */
  readonly progress?: () => number
  /** Progress range that maps onto the whole film: first frame before `start`, last frame after `end`. Default 0..1. */
  readonly start?: number
  readonly end?: number
  /** Seconds before the end where the last frame is held (a seek never lands past the video). Default 0.05. */
  readonly endMargin?: number
  /** `visible` (the `data-playing` attribute) per progress, e.g. hide the film once it is done. Default always. */
  readonly visibleAt?: (progress: number) => boolean
  /** Content for touch/coarse pointers, reduced motion and data saver (the video is not rendered). */
  readonly fallback?: JSXElement
  /** Force the film on/off instead of detecting pointer, motion and data saver. */
  readonly enabled?: boolean
  /** IntersectionObserver margin that starts loading. Default `150% 0px`. */
  readonly loadMargin?: string
  readonly class?: string
}
