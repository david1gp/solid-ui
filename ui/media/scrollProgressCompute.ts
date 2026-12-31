import { mediaClamp01 } from "#ui/media/mediaClamp01.js"

export type ScrollProgressInput = {
  readonly top: number
  readonly height: number
  readonly viewportHeight: number
  readonly from?: number
  readonly to?: number
}

export function scrollProgressCompute(input: ScrollProgressInput): number {
  const { top, height, viewportHeight } = input
  const from = input.from ?? 1
  const to = input.to ?? 0
  const distance = (from - to) * viewportHeight + height
  const travelled = from * viewportHeight - top
  if (!(distance > 0)) return travelled >= 0 ? 1 : 0
  return mediaClamp01(travelled / distance)
}
