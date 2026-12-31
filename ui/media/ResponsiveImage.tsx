import type { ResponsiveImageProps } from "#ui/media/ResponsiveImageProps.js"
import { responsiveImageAttrsGet } from "#ui/media/responsiveImageAttrsGet.js"

export function ResponsiveImage(p: ResponsiveImageProps) {
  // eslint-disable-next-line jsx-a11y/alt-text -- alt comes from responsiveImageAttrsGet (empty when decorative)
  return <img {...responsiveImageAttrsGet(p)} />
}
