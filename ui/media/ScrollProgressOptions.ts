export type ScrollProgressOptions = {
  /** Viewport line (0 top … 1 bottom) where progress is 0: the element's top reaches it. Default 1. */
  readonly from?: number
  /** Viewport line (0 top … 1 bottom) where progress is 1: the element's bottom reaches it. Default 0. */
  readonly to?: number
  /** IntersectionObserver margin: measuring pauses while the element is further away. Default `25% 0px`. */
  readonly margin?: string
}
