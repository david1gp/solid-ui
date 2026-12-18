import { For } from "solid-js"
import type { ParallaxLayerSpec } from "#ui/media/ParallaxLayerSpec.js"
import type { ParallaxLayerStackProps } from "#ui/media/ParallaxLayerStackProps.js"
import { parallaxLayerStackStateCreate } from "#ui/media/parallaxLayerStackStateCreate.js"
import { ResponsiveImage } from "#ui/media/ResponsiveImage.jsx"
import { classArr } from "#ui/utils/classArr.js"

/**
 * A scene box with ordered layers placed in percent per breakpoint (`layout.box`, media queries from `breakpoints`)
 * and drifting against the scroll by `layout.depth`. Geometry is plain scoped CSS, so there is no layout shift;
 * with `prefers-reduced-motion: reduce` the layers rest at their boxes.
 */
export function ParallaxLayerStack<T extends ParallaxLayerSpec>(p: ParallaxLayerStackProps<T>) {
  const state = parallaxLayerStackStateCreate<T>({
    id: () => p.id,
    layers: () => p.layers,
    breakpoints: () => p.breakpoints,
    aspectRatio: () => p.aspectRatio,
    depthAttribute: () => p.depthAttribute,
    drift: () => p.drift,
  })
  return (
    <div ref={state.rootRef} data-pls={state.stackId()} class={p.class}>
      <style innerHTML={state.css()} />
      <For each={state.layers()}>
        {(layer, index) => {
          const context = () => ({
            index: index(),
            fit: layer.layout?.fit ?? "contain",
            anchor: layer.layout?.anchor,
          })
          return (
            <div
              data-pls-layer={index()}
              class={classArr(p.layerClass, layer.class)}
              style={{ "z-index": layer.layout?.z }}
              aria-hidden={p.decorative === false ? undefined : "true"}
              {...state.layerAttrs(layer)}
            >
              {p.children ? (
                p.children(layer, context())
              ) : (
                <ResponsiveImage {...layer.image!} decorative fit={context().fit} anchor={context().anchor} />
              )}
            </div>
          )
        }}
      </For>
    </div>
  )
}
