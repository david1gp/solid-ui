import type { MediaLayout } from "#ui/media/MediaLayout.js"
import type { ResponsiveImageProps } from "#ui/media/ResponsiveImageProps.js"

export type ParallaxLayerSpec = {
  readonly id: string
  readonly layout?: MediaLayout
  readonly class?: string
  readonly image?: ResponsiveImageProps
}
