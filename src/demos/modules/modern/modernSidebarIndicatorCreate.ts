import { type Accessor, createSignal, onCleanup, onSettled } from "solid-js"

export interface SidebarIndicatorRect {
  x: number
  y: number
  width: number
  height: number
}

/** Reactive view of the sliding active indicator. */
export interface SidebarIndicator {
  /** Pass as ref of the entries container (the scrolling nav). */
  containerRef: (container: HTMLElement) => void
  /** True once positioned on a visible entry; gates the transparent-entry styles. */
  ready: Accessor<boolean>
  /** Inline style of the indicator element. */
  style: () => {
    transform: string
    width: string
    height: string
    opacity: number
    transition?: string
  }
}

/**
 * Positions one absolutely-placed indicator behind the active `[data-nav-entry]`
 * inside its container. The position is the entry's rect relative to the container
 * plus its scroll offset, so the indicator scrolls with the content. Re-measures on
 * active changes (MutationObserver), container/entry resizes (ResizeObserver, e.g. the
 * collapsed toggle) and window resize. First positioning and resize-driven updates
 * apply instantly; active switches glide via the CSS transition. While no active
 * entry is visible (group collapsed, filtered out) the indicator hides without moving.
 */
export function modernSidebarIndicatorCreate(): SidebarIndicator {
  const [rect, setRect] = createSignal<SidebarIndicatorRect>({ x: 0, y: 0, width: 0, height: 0 })
  const [visible, setVisible] = createSignal(false)
  const [ready, setReady] = createSignal(false)
  const [animated, setAnimated] = createSignal(false)
  let container: HTMLElement | undefined
  let mutations: MutationObserver | undefined
  let sizes: ResizeObserver | undefined
  let observedEntry: Element | undefined
  /** Last known size per observed entry; the initial observe notification carries no change. */
  const entrySizes = new Map<Element, string>()
  let enableTimer: ReturnType<typeof setTimeout> | undefined
  let raf = 0

  const reducedMotion = () =>
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  // The rail tile (data-active) precedes its entries in DOM order, so the first match
  // is not always the visible one (e.g. expanded mode with the active entry inside an
  // open drawer: the rail tile is hidden). Return the first visible candidate.
  const activeEntry = (): HTMLElement | null => {
    if (!container) return null
    const candidates = container.querySelectorAll<HTMLElement>(
      ":scope [data-nav-entry][aria-current='page'], :scope [data-nav-entry][data-active]",
    )
    for (const entry of candidates) {
      if (entryVisible(entry)) return entry
    }
    return null
  }

  function entryVisible(entry: HTMLElement | null): entry is HTMLElement {
    if (!entry?.isConnected) return false
    // Collapsible wrappers hide content via aria-hidden while keeping layout for the height animation.
    if (entry.closest("[aria-hidden='true']")) return false
    if (entry.offsetParent === null) return false
    const box = entry.getBoundingClientRect()
    return box.width > 0 && box.height > 0
  }

  function entrySizeKey(entry: Element) {
    const box = entry.getBoundingClientRect()
    return `${box.width}x${box.height}`
  }

  function observeEntry(entry: HTMLElement) {
    if (!sizes || observedEntry === entry) return
    if (observedEntry) {
      sizes.unobserve(observedEntry)
      entrySizes.delete(observedEntry)
    }
    observedEntry = entry
    // Seed the size so the initial observe notification (no change yet) is ignored
    // instead of cancelling a running glide via placeInstant.
    entrySizes.set(entry, entrySizeKey(entry))
    sizes.observe(entry)
  }

  function place(animate: boolean) {
    if (!container) return
    const entry = activeEntry()
    if (!entryVisible(entry)) {
      // Keep the last rect: no movement while hidden.
      setVisible(false)
      return
    }
    const box = container.getBoundingClientRect()
    const item = entry.getBoundingClientRect()
    setRect({
      x: item.left - box.left - container.clientLeft + container.scrollLeft,
      y: item.top - box.top - container.clientTop + container.scrollTop,
      width: item.width,
      height: item.height,
    })
    observeEntry(entry)
    setVisible(true)
    // First positioning never animates: glide only once a previous position exists.
    setAnimated(animate && ready() && !reducedMotion())
    setReady(true)
  }

  function placeInstant() {
    place(false)
    if (typeof window === "undefined") return
    clearTimeout(enableTimer)
    // ResizeObserver fires until the collapse/width animation settles; re-enable after.
    enableTimer = setTimeout(() => setAnimated(!reducedMotion() && ready()), 120)
  }

  function containerRef(next: HTMLElement) {
    container = next
  }

  onSettled(() => {
    if (typeof MutationObserver !== "undefined" && container) {
      mutations = new MutationObserver(() => place(true))
      mutations.observe(container, {
        attributes: true,
        attributeFilter: ["aria-current", "data-active", "aria-hidden", "class"],
        childList: true,
        subtree: true,
      })
    }
    if (typeof ResizeObserver !== "undefined" && container) {
      sizes = new ResizeObserver((records) => {
        for (const record of records) {
          if (record.target === container) {
            placeInstant()
            return
          }
          // Entry records: ignore the initial observe notification (seeded size, no change).
          const key = entrySizeKey(record.target)
          if (entrySizes.get(record.target) === key) continue
          entrySizes.set(record.target, key)
          placeInstant()
          return
        }
      })
      sizes.observe(container)
    }
    if (typeof window !== "undefined") window.addEventListener("resize", placeInstant)
    place(false)
    raf = requestAnimationFrame(() => setAnimated(!reducedMotion() && ready()))
  })

  onCleanup(() => {
    mutations?.disconnect()
    sizes?.disconnect()
    if (typeof window !== "undefined") {
      window.removeEventListener("resize", placeInstant)
      clearTimeout(enableTimer)
      cancelAnimationFrame(raf)
    }
  })

  const style = () => {
    const box = rect()
    return {
      transform: `translate(${box.x}px, ${box.y}px)`,
      width: `${box.width}px`,
      height: `${box.height}px`,
      opacity: visible() ? 1 : 0,
      transition: animated() ? undefined : "none",
    }
  }

  return { containerRef, ready, style }
}
