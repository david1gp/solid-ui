import type { Accessor, Element as JSXElement } from "solid-js"
import type { ScrollProgressOptions } from "#ui/media/ScrollProgressOptions.js"
import { scrollProgressStateCreate } from "#ui/media/scrollProgressStateCreate.js"

export type ScrollProgressProps = ScrollProgressOptions & {
  readonly class?: string
  readonly children: (progress: Accessor<number>) => JSXElement
}

export function ScrollProgress(p: ScrollProgressProps) {
  const state = scrollProgressStateCreate(() => ({ from: p.from, to: p.to, margin: p.margin }))
  return (
    <div ref={state.ref} class={p.class}>
      {p.children(state.progress)}
    </div>
  )
}
