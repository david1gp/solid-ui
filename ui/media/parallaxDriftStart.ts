import { mediaSmoothingStep } from "#ui/media/mediaSmoothingStep.js"
import { parallaxLayerOffsetCompute } from "#ui/media/parallaxLayerOffsetCompute.js"
import { parallaxTravelDefault } from "#ui/media/parallaxTravelDefault.js"
import { scrollProgressStart } from "#ui/media/scrollProgressStart.js"

export type ParallaxDriftOptions = {
  readonly attribute?: string
  readonly travel?: number
  readonly lag?: number
  readonly scope?: string
}

export function parallaxDriftStart(root: HTMLElement, options: ParallaxDriftOptions = {}): () => void {
  const attribute = options.attribute ?? "data-depth"
  const travel = options.travel ?? parallaxTravelDefault
  const lag = options.lag ?? 0
  const selector = `[${attribute}]`
  let target = 0
  let current: number | undefined
  let frame = 0
  let last = 0

  const apply = (progress: number) => {
    const viewportHeight = window.innerHeight
    for (const layer of root.querySelectorAll<HTMLElement>(selector)) {
      const depth = Number(layer.getAttribute(attribute))
      if (!Number.isFinite(depth)) continue
      layer.style.transform = `translate3d(0, ${parallaxLayerOffsetCompute(depth, progress, viewportHeight, travel)}px, 0)`
    }
  }
  const tick = (now: number) => {
    frame = 0
    current = mediaSmoothingStep(current ?? target, target, (now - last) / 1000, lag)
    last = now
    apply(current)
    if (current !== target) frame = requestAnimationFrame(tick)
  }
  const onProgress = (progress: number) => {
    target = progress
    if (current === undefined || lag <= 0) {
      current = progress
      apply(progress)
      return
    }
    if (frame !== 0) return
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }

  const stopProgress = scrollProgressStart(root, onProgress)
  const observer = new MutationObserver(() => apply(current ?? target))
  observer.observe(root, { childList: true, subtree: true })

  return () => {
    stopProgress()
    observer.disconnect()
    cancelAnimationFrame(frame)
    for (const layer of root.querySelectorAll<HTMLElement>(selector)) layer.style.transform = ""
  }
}
