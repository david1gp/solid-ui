/**
 * Breakpoint name → media query, e.g. `{ phone: "(max-width: 899px)", desktop: "(min-width: 900px)" }`.
 * Order matters: the first entry with a value is the default for every screen, later matching entries override it.
 */
export type MediaBreakpointMap = { readonly [breakpoint: string]: string }
