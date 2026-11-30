import type { IconDemoSection } from "#src/demos/static/icons/IconDemoSection.js"

/** Keeps only icons whose label, name, keywords or group title match every word of the query; drops empty groups and sections. */
export function iconDemoSectionsFilter(sections: IconDemoSection[], query: string): IconDemoSection[] {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  if (words.length === 0) return sections
  return sections
    .map((section) => ({
      ...section,
      groups: section.groups
        .map((group) => ({
          ...group,
          items: group.items.filter((item) => {
            const haystack = [item.label, item.name, item.keywords ?? "", group.title, section.title]
              .join(" ")
              .toLowerCase()
            return words.every((word) => haystack.includes(word))
          }),
        }))
        .filter((group) => group.items.length > 0),
    }))
    .filter((section) => section.groups.length > 0)
}
