import { mediaReducedMotionQuery } from "#ui/media/mediaReducedMotionQuery.js"

/** True when animation is allowed (client only): no `prefers-reduced-motion: reduce`. */
export function mediaMotionOkGet(): boolean {
  if (typeof window === "undefined") return false
  return !window.matchMedia(mediaReducedMotionQuery).matches
}
