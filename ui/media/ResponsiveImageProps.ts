export type ResponsiveImageProps = {
  readonly src: string
  readonly srcset?: string
  readonly sizes?: string
  readonly width?: number
  readonly height?: number
  readonly alt?: string
  readonly decorative?: boolean
  readonly priority?: boolean
  readonly fit?: "cover" | "contain"
  readonly anchor?: readonly [number, number]
  readonly class?: string
}
