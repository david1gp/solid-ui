import type { MediaLayoutBox } from "#ui/media/MediaLayoutBox.js"

/**
 * Placement of one scene layer, the shape the asset manifest exports as `layout`.
 * - `depth`: scroll drift, positive is near (moves faster than the page), negative is far (lags behind).
 * - `z`: stacking order, ascending; layers without `z` keep their input order.
 * - `fit`: how the image fills its box (default `contain`, like the v6 layers).
 * - `anchor`: `[x, y]` in percent, the focal point of the image inside its box (`object-position`).
 * - `box`: percent boxes per breakpoint name, resolved with the breakpoint → media query map of the stack.
 */
export type MediaLayout = {
  readonly depth?: number
  readonly z?: number
  readonly fit?: "cover" | "contain"
  readonly anchor?: readonly [number, number]
  readonly box?: { readonly [breakpoint: string]: MediaLayoutBox }
}
