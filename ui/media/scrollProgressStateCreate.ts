import type { ScrollProgressOptions } from "#ui/media/ScrollProgressOptions.js"
import { scrollProgressCreate } from "#ui/media/scrollProgressCreate.js"
import { createSignalObject } from "#ui/utils/createSignalObject.js"

export function scrollProgressStateCreate(options?: () => ScrollProgressOptions) {
  const element = createSignalObject<HTMLElement | undefined>(undefined)
  return {
    progress: scrollProgressCreate(element.get, options),
    ref(node: HTMLElement) {
      element.set(node)
    },
  }
}
