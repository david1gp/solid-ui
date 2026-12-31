import { type Accessor, createEffect } from "solid-js"
import type { ScrollProgressOptions } from "#ui/media/ScrollProgressOptions.js"
import { scrollProgressStart } from "#ui/media/scrollProgressStart.js"
import { createSignalObject } from "#ui/utils/createSignalObject.js"

export function scrollProgressCreate(
  element: () => HTMLElement | undefined,
  options?: () => ScrollProgressOptions,
): Accessor<number> {
  const progress = createSignalObject(0)
  createEffect(element, (el) => {
    if (el === undefined) return
    return scrollProgressStart(el, progress.set, options?.())
  })
  return progress.get
}
