import type { IconDemoItem } from "#src/demos/static/icons/IconDemoItem.js"

export type IconDemoSection = {
  id: string
  title: string
  description: string
  groups: { id: string; title: string; items: IconDemoItem[] }[]
}
