import type { IconDemoItem } from "#src/demos/static/icons/IconDemoItem.js"

/** Top-level catalog section (e.g. UI icons, brand icons) holding titled icon groups. */
export type IconDemoSection = {
  id: string
  title: string
  description: string
  groups: { id: string; title: string; items: IconDemoItem[] }[]
}
