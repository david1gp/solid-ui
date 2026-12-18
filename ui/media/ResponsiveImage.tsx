import type { ResponsiveImageProps } from "#ui/media/ResponsiveImageProps.js"
import { responsiveImageAttrsGet } from "#ui/media/responsiveImageAttrsGet.js"

/** Image with srcset/sizes, intrinsic width/height (no layout shift), loading priority and decorative alt. */
export function ResponsiveImage(p: ResponsiveImageProps) {
  // biome-ignore lint/a11y/useAltText: alt comes from responsiveImageAttrsGet (empty when decorative)
  return <img {...responsiveImageAttrsGet(p)} />
}
