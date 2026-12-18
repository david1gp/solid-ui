import { mediaClamp01 } from "#ui/media/mediaClamp01.js"
import { parallaxTravelDefault } from "#ui/media/parallaxTravelDefault.js"

/**
 * Vertical offset in px of a depth layer at section progress 0..1: it runs linearly from `+distance` to
 * `-distance`, with `distance = depth * viewportHeight * travel` (so it rests at 0 in the middle of the crossing).
 */
export function parallaxLayerOffsetCompute(
  depth: number,
  progress: number,
  viewportHeight: number,
  travel: number = parallaxTravelDefault,
): number {
  const distance = depth * viewportHeight * travel
  return distance - 2 * distance * mediaClamp01(progress)
}
