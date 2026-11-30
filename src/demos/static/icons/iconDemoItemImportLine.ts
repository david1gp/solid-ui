import type { IconDemoItem } from "#src/demos/static/icons/IconDemoItem.js"

/** Import statement a consumer copies to use the given icon. */
export function iconDemoItemImportLine(item: IconDemoItem): string {
  if (item.kind === "mdi") return `import { ${item.name} } from "@adaptive-ds/mdi/${item.name}.js"`
  return `import { ${item.name} } from "@adaptive-ds/solid-ui/static/icon/${item.file}"`
}
