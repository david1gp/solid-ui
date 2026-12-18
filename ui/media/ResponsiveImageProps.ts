export type ResponsiveImageProps = {
  readonly src: string
  /** Width descriptors of the variants, e.g. `a.avif 640w, b.avif 1280w`. */
  readonly srcset?: string
  /** Width hint for `srcset`. Without it the browser assumes 100vw. */
  readonly sizes?: string
  /** Intrinsic size: reserves the box before the image loads (no layout shift). */
  readonly width?: number
  readonly height?: number
  /** Content alt; ignored when `decorative`. */
  readonly alt?: string
  /** Decorative image: empty alt, hidden from assistive tech. */
  readonly decorative?: boolean
  /** Above the fold / LCP: eager + fetchpriority high. Default lazy + async decoding. */
  readonly priority?: boolean
  /** `cover` (default) or `contain`; only matters when the box differs from the intrinsic ratio. */
  readonly fit?: "cover" | "contain"
  /** `[x, y]` in percent: the focal point kept visible when cropped (`object-position`). */
  readonly anchor?: readonly [number, number]
  readonly class?: string
}
