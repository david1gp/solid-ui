import type { ScrollProgressOptions } from "#ui/media/ScrollProgressOptions.js"
import { scrollProgressCompute } from "#ui/media/scrollProgressCompute.js"

/**
 * Reports the element's scroll progress (0..1) to `onProgress`: once now, then whenever it changes, at most once per
 * animation frame. Measuring pauses while the element is far off screen (one last measure on leaving gives the
 * clamped 0 or 1). Returns the stop function.
 */
export function scrollProgressStart(
  element: HTMLElement,
  onProgress: (progress: number) => void,
  options: ScrollProgressOptions = {},
): () => void {
  let frame = 0
  let near = true
  let last = Number.NaN

  const measure = () => {
    frame = 0
    const rect = element.getBoundingClientRect()
    const progress = scrollProgressCompute({
      top: rect.top,
      height: rect.height,
      viewportHeight: window.innerHeight,
      from: options.from,
      to: options.to,
    })
    if (progress === last) return
    last = progress
    onProgress(progress)
  }
  const request = () => {
    if (frame === 0) frame = requestAnimationFrame(measure)
  }
  const onScroll = () => {
    if (near) request()
  }

  const observer =
    typeof IntersectionObserver === "undefined"
      ? undefined
      : new IntersectionObserver(
          (entries) => {
            const entry = entries[entries.length - 1]
            near = entry?.isIntersecting ?? true
            request()
          },
          { rootMargin: options.margin ?? "25% 0px" },
        )
  observer?.observe(element)
  window.addEventListener("scroll", onScroll, { passive: true })
  window.addEventListener("resize", request, { passive: true })
  measure()

  return () => {
    observer?.disconnect()
    window.removeEventListener("scroll", onScroll)
    window.removeEventListener("resize", request)
    cancelAnimationFrame(frame)
    frame = 0
  }
}
