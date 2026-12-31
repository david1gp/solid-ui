import { onCleanup } from "solid-js"

export interface SidebarScrollFade {
  scrollerRef: (list: HTMLElement) => void
  handleScroll: () => void
}

export function appSidebarScrollFadeCreate(): SidebarScrollFade {
  let scroller: HTMLElement | undefined
  let sizes: ResizeObserver | undefined
  let rows: MutationObserver | undefined

  const update = () => {
    if (!scroller) return
    const max = scroller.scrollHeight - scroller.clientHeight
    const top = scroller.scrollTop
    scroller.toggleAttribute("data-scroll-top", max > 1 && top > 1)
    scroller.toggleAttribute("data-scroll-bottom", max > 1 && top < max - 1)
  }

  const scrollerRef = (list: HTMLElement) => {
    sizes?.disconnect()
    rows?.disconnect()
    scroller = list
    update()
    if (typeof ResizeObserver !== "undefined") {
      sizes = new ResizeObserver(() => update())
      sizes.observe(list)
    }
    if (typeof MutationObserver !== "undefined") {
      rows = new MutationObserver(() => update())
      rows.observe(list, { childList: true, subtree: true })
    }
  }

  onCleanup(() => {
    sizes?.disconnect()
    rows?.disconnect()
    scroller = undefined
  })

  return { scrollerRef, handleScroll: update }
}
