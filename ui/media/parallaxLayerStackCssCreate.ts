import type { MediaBreakpointMap } from "#ui/media/MediaBreakpointMap.js"
import type { MediaLayout } from "#ui/media/MediaLayout.js"

export type ParallaxLayerStackCssInput = {
  /** Value of the stack's `data-pls` attribute (letters, digits, `-`, `_`). */
  readonly stackId: string
  /** Layers in painting order; the position in this list is the layer's `data-pls-layer` index. */
  readonly layers: readonly { readonly layout?: MediaLayout }[]
  readonly breakpoints: MediaBreakpointMap
  /** CSS `aspect-ratio` of the stack: one value, or one per breakpoint. Reserves the space (no layout shift). */
  readonly aspectRatio?: string | { readonly [breakpoint: string]: string }
}

function percent(value: number): string {
  return `${Number.isFinite(value) ? Math.round(value * 10000) / 10000 : 0}%`
}

function queryValid(query: string): boolean {
  return query.length > 0 && !/[<{}]/.test(query)
}

/** `(max-width: 40rem)` is a media query; an at-rule such as `@container scene (max-aspect-ratio: 1 / 1)` is used as written. */
function atRuleGet(query: string): string {
  return query.startsWith("@") ? query : `@media ${query}`
}

function ruleCreate(selector: string, declarations: string, query: string | undefined, first: boolean): string[] {
  const rule = `${selector}{${declarations}}`
  const rules: string[] = []
  // the first value is the default of every screen, later matching ones override it
  if (first) rules.push(rule)
  if (query !== undefined && queryValid(query)) rules.push(`${atRuleGet(query)}{${rule}}`)
  return rules
}

/**
 * Scoped CSS of a stack: base positioning (zero specificity, so a consumer class wins), per-layer percent boxes and
 * the aspect ratio, per breakpoint. Pure CSS (no JS measuring), so server render and first paint already have the
 * final geometry. Breakpoints are emitted in map order; a layer's first box doubles as the default.
 */
export function parallaxLayerStackCssCreate(input: ParallaxLayerStackCssInput): string {
  const root = `[data-pls="${input.stackId}"]`
  const rules = [
    `:where(${root}){position:relative}`,
    `:where(${root}>[data-pls-layer]){position:absolute;pointer-events:none;user-select:none}`,
    `:where(${root}>[data-pls-layer]>img){display:block;width:100%;height:100%}`,
  ]
  const names = Object.keys(input.breakpoints)

  const ratio = input.aspectRatio
  if (typeof ratio === "string") rules.push(`:where(${root}){aspect-ratio:${ratio}}`)
  else if (ratio !== undefined) {
    let first = true
    for (const name of names) {
      const value = ratio[name]
      if (value === undefined) continue
      rules.push(...ruleCreate(`:where(${root})`, `aspect-ratio:${value}`, input.breakpoints[name], first))
      first = false
    }
  }

  input.layers.forEach((layer, index) => {
    const boxes = layer.layout?.box
    if (boxes === undefined) return
    let first = true
    // none of the boxes is a named breakpoint (e.g. a stack without breakpoints): the first box is the only one
    const listed = names.filter((name) => boxes[name] !== undefined)
    for (const name of listed.length > 0 ? names : Object.keys(boxes).slice(0, 1)) {
      const box = boxes[name]
      if (box === undefined) continue
      const declarations = `left:${percent(box.left)};top:${percent(box.top)};width:${percent(box.width)};height:${percent(box.height)}`
      rules.push(...ruleCreate(`${root}>[data-pls-layer="${index}"]`, declarations, input.breakpoints[name], first))
      first = false
    }
  })
  return rules.join("\n")
}
