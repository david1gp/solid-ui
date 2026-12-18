/**
 * Breakpoint name → media query, e.g. `{ phone: "(max-width: 899px)", desktop: "(min-width: 900px)" }`.
 * A value starting with `@` is an at-rule prefix used as written, e.g. `@container scene (max-aspect-ratio: 1 / 1)`.
 * Order matters: the first entry with a value is the default for every screen, later matching entries override it.
 */
export type MediaBreakpointMap = { readonly [breakpoint: string]: string }
