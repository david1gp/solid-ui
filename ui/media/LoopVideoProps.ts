import type { Element as JSXElement } from "solid-js"

export type LoopVideoProps = {
  readonly src: string
  readonly poster?: string
  /** Content while the video is not used (reduced motion): rendered next to the video box. */
  readonly fallback?: JSXElement
  /** Classes of the wrapper (geometry) and of the `<video>` (e.g. a fade class reading `[data-playing]`). */
  readonly class?: string
  readonly videoClass?: string
}
