import { mediaReducedMotionQuery } from "#ui/media/mediaReducedMotionQuery.js"

export function mediaMotionOkGet(): boolean {
  if (typeof window === "undefined") return false
  return !window.matchMedia(mediaReducedMotionQuery).matches
}
