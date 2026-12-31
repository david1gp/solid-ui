import type { Element as JSXElement } from "solid-js"
import type { MediaBreakpointMap } from "#ui/media/MediaBreakpointMap.js"
import type { ParallaxLayerSpec } from "#ui/media/ParallaxLayerSpec.js"
import type { ParallaxDriftOptions } from "#ui/media/parallaxDriftStart.js"

export type ParallaxLayerContext = {
  readonly index: number
  readonly fit: "cover" | "contain"
  readonly anchor?: readonly [number, number]
}

export type ParallaxLayerStackProps<T extends ParallaxLayerSpec> = {
  readonly layers: readonly T[]
  readonly breakpoints?: MediaBreakpointMap
  readonly aspectRatio?: string | { readonly [breakpoint: string]: string }
  readonly children?: (layer: T, context: ParallaxLayerContext) => JSXElement
  readonly class?: string
  readonly layerClass?: string
  readonly id?: string
  readonly depthAttribute?: string
  readonly drift?: Omit<ParallaxDriftOptions, "attribute">
  readonly decorative?: boolean
}
