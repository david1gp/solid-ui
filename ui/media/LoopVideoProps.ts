import type { Element as JSXElement } from "solid-js"

export type LoopVideoProps = {
  readonly src: string
  readonly poster?: string
  readonly fallback?: JSXElement
  readonly class?: string
  readonly videoClass?: string
}
