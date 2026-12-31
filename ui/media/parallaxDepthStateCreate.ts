import { onSettled } from "solid-js"
import { mediaFinePointerGet } from "#ui/media/mediaFinePointerGet.js"
import { mediaReducedMotionQuery } from "#ui/media/mediaReducedMotionQuery.js"
import { mediaScrubLagGet } from "#ui/media/mediaScrubLagGet.js"
import { type ParallaxDriftOptions, parallaxDriftStart } from "#ui/media/parallaxDriftStart.js"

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
