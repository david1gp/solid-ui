import type { MediaLayoutBox } from "#ui/media/MediaLayoutBox.js"

export type MediaLayout = {
  readonly depth?: number
  readonly z?: number
  readonly fit?: "cover" | "contain"
  readonly anchor?: readonly [number, number]
  readonly box?: { readonly [breakpoint: string]: MediaLayoutBox }
}
