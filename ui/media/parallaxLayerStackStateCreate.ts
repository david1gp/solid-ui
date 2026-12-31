import { createUniqueId } from "solid-js"
import type { MediaBreakpointMap } from "#ui/media/MediaBreakpointMap.js"
import type { ParallaxLayerSpec } from "#ui/media/ParallaxLayerSpec.js"
import { parallaxDepthStateCreate } from "#ui/media/parallaxDepthStateCreate.js"
import type { ParallaxDriftOptions } from "#ui/media/parallaxDriftStart.js"
import { parallaxLayerAttrsGet } from "#ui/media/parallaxLayerAttrsGet.js"
import { parallaxLayerStackCssCreate } from "#ui/media/parallaxLayerStackCssCreate.js"
import { parallaxLayersSort } from "#ui/media/parallaxLayersSort.js"

export type ParallaxLayerStackStateInput<T extends ParallaxLayerSpec> = {
  readonly id: () => string | undefined
  readonly layers: () => readonly T[]
  readonly breakpoints: () => MediaBreakpointMap | undefined
  readonly aspectRatio: () => string | { readonly [breakpoint: string]: string } | undefined
  readonly depthAttribute: () => string | undefined
  readonly drift: () => ParallaxDriftOptions | undefined
}

export function parallaxLayerStackStateCreate<T extends ParallaxLayerSpec>(input: ParallaxLayerStackStateInput<T>) {
  const uniqueId = createUniqueId().replace(/[^a-zA-Z0-9_-]/g, "_")
  const depthAttribute = () => input.depthAttribute() ?? "data-depth"
  const stackId = () => (input.id() ?? `pls-${uniqueId}`).replace(/[^a-zA-Z0-9_-]/g, "_")
  const sorted = () => parallaxLayersSort(input.layers())
  const depth = parallaxDepthStateCreate(() => ({ ...input.drift(), attribute: depthAttribute() }))
  const drifts = () =>
    input.drift()?.scope !== undefined || input.layers().some((layer) => layer.layout?.depth !== undefined)

  return {
    stackId,
    layers: sorted,
    css: () =>
      parallaxLayerStackCssCreate({
        stackId: stackId(),
        layers: sorted(),
        breakpoints: input.breakpoints() ?? {},
        aspectRatio: input.aspectRatio(),
      }),
    layerAttrs: (layer: T) => parallaxLayerAttrsGet(layer.layout, depthAttribute()),
    rootRef(node: HTMLElement) {
      if (drifts()) depth.ref(node)
    },
  }
}
