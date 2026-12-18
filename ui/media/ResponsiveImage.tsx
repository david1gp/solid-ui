import { responsiveImageAttrsGet } from "#ui/media/responsiveImageAttrsGet.js"
import type { ResponsiveImageProps } from "#ui/media/ResponsiveImageProps.js"

/** Image with srcset/sizes, intrinsic width/height (no layout shift), loading priority and decorative alt. */
export function ResponsiveImage(p: ResponsiveImageProps) {
  return <img {...responsiveImageAttrsGet(p)} />
}
