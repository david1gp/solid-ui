import type { Component } from "solid-js"
import type { MayHaveClass } from "#ui/utils/MayHaveClass.js"

/** One icon tile in the icon catalog: an MDI path or a custom SVG component. */
export type IconDemoItem = {
  /** German display label. */
  label: string
  /** Exported identifier, e.g. `mdiCart` or `SvgIconVisa`. */
  name: string
  /** Extra search terms (synonyms, English names). */
  keywords?: string
} & (
  | { kind: "mdi"; path: string; class?: string }
  | { kind: "svg"; component: Component<MayHaveClass>; file: string; tile?: "payment"; fullBleed?: boolean }
)
