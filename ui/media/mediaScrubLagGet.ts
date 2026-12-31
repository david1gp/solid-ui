import { mediaScrubLagCoarse } from "#ui/media/mediaScrubLagCoarse.js"

export function mediaScrubLagGet(finePointer: boolean, coarseLag: number = mediaScrubLagCoarse): number {
  return finePointer ? 0 : coarseLag
}
