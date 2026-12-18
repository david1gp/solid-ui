import { type Accessor, createEffect } from "solid-js"
import type { ScrollProgressOptions } from "#ui/media/ScrollProgressOptions.js"
import { scrollProgressStart } from "#ui/media/scrollProgressStart.js"
import { createSignalObject } from "#ui/utils/createSignalObject.js"

/**
 * Element scroll progress 0..1 as an accessor (client only, 0 on the server and before the element exists).
 * `element` is an accessor so it can come from a ref signal; `options` are read when the element appears.
 */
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
