import type { Component } from "solid-js"
import type { MayHaveClass } from "#ui/utils/MayHaveClass.js"

export type IconDemoItem = {
  label: string
  name: string
  keywords?: string
} & (
  | { kind: "mdi"; path: string; class?: string }
  | { kind: "svg"; component: Component<MayHaveClass>; file: string; tile?: "payment"; fullBleed?: boolean }
)
