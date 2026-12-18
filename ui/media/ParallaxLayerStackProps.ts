import type { Element as JSXElement } from "solid-js"
import type { MediaBreakpointMap } from "#ui/media/MediaBreakpointMap.js"
import type { ParallaxLayerSpec } from "#ui/media/ParallaxLayerSpec.js"
import type { ParallaxDriftOptions } from "#ui/media/parallaxDriftStart.js"

/** What the render function learns about its layer. */
export type ParallaxLayerContext = {
  /** Position in painting order. */
  readonly index: number
  /** `layout.fit`, default `contain` (decorative scene layers). */
  readonly fit: "cover" | "contain"
  readonly anchor?: readonly [number, number]
}

export type ParallaxLayerStackProps<T extends ParallaxLayerSpec> = {
  readonly layers: readonly T[]
  /** Breakpoint name → media query for the `layout.box` entries. Without it boxes only use their default (first) entry. */
  readonly breakpoints?: MediaBreakpointMap
  /** CSS `aspect-ratio` of the scene box (one value or per breakpoint): reserves its space, no layout shift. */
  readonly aspectRatio?: string | { readonly [breakpoint: string]: string }
  /** Content of one layer. Default: a decorative `ResponsiveImage` from `layer.image`. */
  readonly children?: (layer: T, context: ParallaxLayerContext) => JSXElement
  /** Classes of the scene box. */
  readonly class?: string
  /** Classes added to every layer element (e.g. a consumer's `v6-layer`). */
  readonly layerClass?: string
  /** `data-pls` scope of the generated CSS. Default: unique per stack. */
  readonly id?: string
  /** Attribute carrying a layer's depth for the drift. Default `data-depth`. */
  readonly depthAttribute?: string
  /** Drift tuning: `travel` (default 0.1 of the viewport height per depth), `lag` seconds. */
  readonly drift?: Omit<ParallaxDriftOptions, "attribute">
  /** Layers are decoration: `aria-hidden` (default true). */
  readonly decorative?: boolean
}
