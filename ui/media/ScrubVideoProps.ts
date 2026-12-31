import type { Element as JSXElement } from "solid-js"

export type ScrubVideoProps = {
  readonly src: string
  readonly poster?: string
  readonly progress?: () => number
  readonly start?: number
  readonly end?: number
  readonly endMargin?: number
  readonly visibleAt?: (progress: number) => boolean
  readonly fallback?: JSXElement
  readonly enabled?: boolean
  readonly loadMargin?: string
  readonly class?: string
}
