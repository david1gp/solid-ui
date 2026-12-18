import { mediaScrubLagCoarse } from "#ui/media/mediaScrubLagCoarse.js"

/**
 * Catch-up time in seconds of a scroll-driven timeline (0 = follow the scroll position directly).
 * Smooth-scroll libraries already ease the wheel on fine pointers; touch scrolling gets a short catch-up.
 */
export function mediaScrubLagGet(finePointer: boolean, coarseLag: number = mediaScrubLagCoarse): number {
  return finePointer ? 0 : coarseLag
}
