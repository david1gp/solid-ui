import { expect, test } from "bun:test"
import { createRoot, flush } from "solid-js"
import { createSignalObject } from "#ui/utils/createSignalObject.js"
import {
  type DemoSidebarModernCategory,
  type DemoSidebarModernProject,
  demoSidebarModernGroupsCreate,
} from "../src/demos/modules/modern/demoSidebarModernGroupsCreate.js"

function setup(p: { projects: DemoSidebarModernProject[]; categories: DemoSidebarModernCategory[] }) {
  return createRoot((dispose) => {
    const settingsOpen = createSignalObject(false)
    const active = createSignalObject("project-1")
    const projects = createSignalObject(p.projects)
    const categories = createSignalObject(p.categories)
    const calls: string[] = []
    const groups = demoSidebarModernGroupsCreate({
      entries: [{ label: "Projekte", icon: "" }],
      settingsIcon: "",
      projectIcon: "",
      settingsLabel: "Einstellungen",
      settingsPageKey: "settings-page",
      settingsOpen,
      active: active.get,
      setActive: active.set,
      projects,
      newProjectId: createSignalObject<string | undefined>(undefined),
      renameProject: () => {},
      deleteProject: () => {},
      categories,
      newCategoryId: createSignalObject<string | undefined>(undefined),
      addCategory: (afterId) => calls.push(`add:${afterId}`),
      renameCategory: (id, label) => calls.push(`rename:${id}:${label}`),
      deleteCategory: (id) => calls.push(`delete:${id}`),
    })
    return { groups, projects, categories, calls, dispose }
  })
}

test("settings selection updates existing navigation rows without rebuilding the project drawer", () => {
  const { groups, dispose } = setup({
    projects: [{ id: "project-1", label: "Projekt 1", categoryId: "projects" }],
    categories: [{ id: "projects", label: "Projekte" }],
  })
  try {
    const [navigation, drawer] = groups()
    const projects = drawer!.items
    const [project] = projects
    const [projectsButton, settingsButton] = navigation!.items
    expect(project?.isActive).toBe(true)
    settingsButton?.onClick?.()
    flush()
    expect(settingsButton?.isActive).toBe(true)
    expect(project?.isActive).toBe(false)
    expect(drawer!.items).toBe(projects)
    projectsButton?.onClick?.()
    flush()
    expect(settingsButton?.isActive).toBe(false)
    expect(projectsButton?.isActive).toBe(true)
  } finally {
    dispose()
  }
})

test("each category becomes a group with its own items and header actions", () => {
  const { groups, calls, dispose } = setup({
    projects: [
      { id: "a", label: "A", categoryId: "projects" },
      { id: "x", label: "X", categoryId: "archive" },
      { id: "b", label: "B", categoryId: "projects" },
    ],
    categories: [
      { id: "projects", label: "Projekte" },
      { id: "archive", label: "Archiv" },
    ],
  })
  try {
    const [, projectsGroup, archiveGroup] = groups()
    expect(projectsGroup?.id).toBe("projects")
    expect(projectsGroup?.items.map((item) => item.id)).toEqual(["a", "b"])
    expect(archiveGroup?.label).toBe("Archiv")
    expect(archiveGroup?.items.map((item) => item.id)).toEqual(["x"])
    archiveGroup?.onInsertAfter?.()
    archiveGroup?.onRename?.("Alt")
    archiveGroup?.onDelete?.()
    expect(calls).toEqual(["add:archive", "rename:archive:Alt", "delete:archive"])
  } finally {
    dispose()
  }
})

test("reordering inside a category maps its indices onto the flat project list", () => {
  const { groups, projects, dispose } = setup({
    projects: [
      { id: "a", label: "A", categoryId: "projects" },
      { id: "x", label: "X", categoryId: "archive" },
      { id: "b", label: "B", categoryId: "projects" },
      { id: "c", label: "C", categoryId: "projects" },
    ],
    categories: [
      { id: "projects", label: "Projekte" },
      { id: "archive", label: "Archiv" },
    ],
  })
  try {
    groups()[1]?.onReorder?.(0, 2)
    flush()
    expect(projects.get().map((project) => project.id)).toEqual(["x", "b", "c", "a"])
    expect(groups()[1]?.items.map((item) => item.id)).toEqual(["b", "c", "a"])
    groups()[1]?.onReorder?.(2, 0)
    flush()
    expect(groups()[1]?.items.map((item) => item.id)).toEqual(["a", "b", "c"])
  } finally {
    dispose()
  }
})
