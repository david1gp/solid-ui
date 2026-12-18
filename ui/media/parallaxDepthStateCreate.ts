import { onSettled } from "solid-js"
import { mediaFinePointerGet } from "#ui/media/mediaFinePointerGet.js"
import { mediaReducedMotionQuery } from "#ui/media/mediaReducedMotionQuery.js"
import { mediaScrubLagGet } from "#ui/media/mediaScrubLagGet.js"
import { type ParallaxDriftOptions, parallaxDriftStart } from "#ui/media/parallaxDriftStart.js"

/**
 * Depth for a section in normal flow: every element with the depth attribute inside drifts against the scroll while
 * the section crosses the viewport (positive depth is near, negative is far). With `prefers-reduced-motion: reduce`
 * the layers rest where the layout puts them; the preference is followed live.
 * `options` is read once on mount; `lag` defaults to `mediaScrubLagGet` (direct on fine pointers, short catch-up on touch).
 */
export function parallaxDepthStateCreate(options: () => ParallaxDriftOptions = () => ({})) {
  let section: HTMLElement | undefined

  onSettled(() => {
    if (section === undefined) return
    const resolved = options()
    const root = (resolved.scope === undefined ? undefined : section.closest<HTMLElement>(resolved.scope)) ?? section
    const drift = { ...resolved, lag: resolved.lag ?? mediaScrubLagGet(mediaFinePointerGet()) }
    const reduced = window.matchMedia(mediaReducedMotionQuery)
    let stop: (() => void) | undefined
    const sync = () => {
      stop?.()
      stop = reduced.matches ? undefined : parallaxDriftStart(root, drift)
    }
    reduced.addEventListener("change", sync)
    sync()
    return () => {
      reduced.removeEventListener("change", sync)
      stop?.()
    }
  })

  return {
    ref(node: HTMLElement) {
      section = node
    },
  }
}
