import { createMemo } from "solid-js"
import type { ModernSidebarNavGroup } from "#src/demos/modules/modern/ModernSidebarNavGroup.js"
import type { ModernSidebarNavItem } from "#src/demos/modules/modern/ModernSidebarNavItem.js"
import type { SignalObject } from "#ui/utils/createSignalObject.js"

export type DemoSidebarModernProject = { id: string; label: string; categoryId: string }
export type DemoSidebarModernCategory = { id: string; label: string }

/** Selection updates the affected rows without rebuilding the navigation groups. */
export function demoSidebarModernGroupsCreate(p: {
  entries: readonly { icon: string; label: string }[]
  settingsIcon: string
  projectIcon: string
  settingsLabel: string
  settingsPageKey: string
  settingsOpen: SignalObject<boolean>
  active: () => string
  setActive: (id: string) => void
  projects: SignalObject<DemoSidebarModernProject[]>
  newProjectId: SignalObject<string | undefined>
  renameProject: (id: string, label: string) => void
  deleteProject: (id: string) => void
  categories: SignalObject<DemoSidebarModernCategory[]>
  newCategoryId: SignalObject<string | undefined>
  addCategory: (afterId?: string) => void
  renameCategory: (id: string, label: string) => void
  deleteCategory: (id: string) => void
}): () => ModernSidebarNavGroup[] {
  let nextProject = 6
  const select = (id: string) => {
    p.setActive(id)
    p.settingsOpen.set(false)
  }
  const isSelected = (id: string) => !p.settingsOpen.get() && p.active() === id
  // Built from projects only, so selection changes and category renames keep the item objects.
  const itemsByCategory = createMemo(() => {
    const map = new Map<string, ModernSidebarNavItem[]>()
    for (const { id, label, categoryId } of p.projects.get()) {
      const item: ModernSidebarNavItem = {
        id,
        icon: p.projectIcon,
        label,
        badge: id === "project-1" ? "Aktiv" : undefined,
        progress: id === "project-1" ? 65 : undefined,
        get isActive() {
          return isSelected(id)
        },
        get autoEdit() {
          return p.newProjectId.get() === id
        },
        onRename: (name: string) => p.renameProject(id, name),
        onDelete: () => p.deleteProject(id),
        onClick: () => select(id),
      }
      map.set(categoryId, [...(map.get(categoryId) ?? []), item])
    }
    return map
  })
  // Indices from the sidebar refer to the category's items; map them onto the flat project list.
  const reorder = (categoryId: string, from: number, to: number) => {
    const all = p.projects.get()
    const inCategory = all.filter((project) => project.categoryId === categoryId)
    const moving = inCategory[from]
    const target = inCategory[to]
    if (!moving || !target) return
    const reordered = all.filter((project) => project !== moving)
    const targetIndex = reordered.indexOf(target)
    reordered.splice(from < to ? targetIndex + 1 : targetIndex, 0, moving)
    p.projects.set(reordered)
  }
  const addProject = (categoryId: string) => {
    const n = nextProject++
    const project = { id: `project-${n}`, label: `Projekt ${n}`, categoryId }
    p.newProjectId.set(project.id)
    p.projects.set([...p.projects.get(), project])
    select(project.id)
    // autoEdit is only read when mounting a row; reopening the drawer must not restart it.
    queueMicrotask(() => p.newProjectId.set(undefined))
  }

  const navigation: ModernSidebarNavGroup = {
    label: "Navigation",
    items: [
      ...p.entries.map((entry) => ({
        ...entry,
        badge: entry.label === "Protokolle" ? 3 : entry.label === "Projekte" ? 5 : undefined,
        badgeTone: entry.label === "Protokolle" ? ("alert" as const) : ("accent" as const),
        progress: entry.label === "ISO 27001" ? 68 : undefined,
        get isActive() {
          return isSelected(entry.label)
        },
        onClick: () => select(entry.label),
      })),
      {
        icon: p.settingsIcon,
        label: `${p.settingsLabel} 1-3 (Mobil)`,
        get isActive() {
          return p.settingsOpen.get()
        },
        onClick: () => p.settingsOpen.set(!p.settingsOpen.get()),
      },
      {
        id: p.settingsPageKey,
        icon: p.settingsIcon,
        label: `${p.settingsLabel} 4+`,
        get isActive() {
          return isSelected(p.settingsPageKey)
        },
        onClick: () => select(p.settingsPageKey),
      },
    ],
  }

  return createMemo(() => [
    navigation,
    ...p.categories.get().map(
      (category): ModernSidebarNavGroup => ({
        id: category.id,
        label: category.label,
        separator: true,
        collapsible: true,
        // New categories start open so the first entry can be added right away.
        defaultOpen: category.id !== "projects",
        get autoEdit() {
          return p.newCategoryId.get() === category.id
        },
        get items() {
          return itemsByCategory().get(category.id) ?? []
        },
        onReorder: (from, to) => reorder(category.id, from, to),
        addItem: { label: "Neues Projekt", onAdd: () => addProject(category.id) },
        onRename: (label) => p.renameCategory(category.id, label),
        onDelete: () => p.deleteCategory(category.id),
        onInsertAfter: () => p.addCategory(category.id),
      }),
    ),
  ])
}
