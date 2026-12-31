import { mediaClamp01 } from "#ui/media/mediaClamp01.js"
import { parallaxTravelDefault } from "#ui/media/parallaxTravelDefault.js"

export function parallaxLayerOffsetCompute(
  depth: number,
  progress: number,
  viewportHeight: number,
  travel: number = parallaxTravelDefault,
): number {
  const distance = depth * viewportHeight * travel
  return distance - 2 * distance * mediaClamp01(progress)
}
