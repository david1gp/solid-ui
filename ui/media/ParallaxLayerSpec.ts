import type { MediaLayout } from "#ui/media/MediaLayout.js"
import type { ResponsiveImageProps } from "#ui/media/ResponsiveImageProps.js"

/** One layer of a `ParallaxLayerStack`; extend it with your own fields and read them in the render function. */
export type ParallaxLayerSpec = {
  readonly id: string
  readonly layout?: MediaLayout
  /** Extra classes for the layer element. */
  readonly class?: string
  /** Rendered as a `ResponsiveImage` when the stack has no render function. */
  readonly image?: ResponsiveImageProps
}
