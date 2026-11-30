import { createMemo, onCleanup, onSettled } from "solid-js"
import * as v from "valibot"
import { iconDemoItemImportLine } from "#src/demos/static/icons/iconDemoItemImportLine.js"
import type { IconDemoItem } from "#src/demos/static/icons/IconDemoItem.js"
import { iconDemoSections } from "#src/demos/static/icons/iconDemoSections.js"
import { iconDemoSectionsFilter } from "#src/demos/static/icons/iconDemoSectionsFilter.js"
import { toastAdd } from "#ui/interactive/toast/toastAdd.js"
import { toastVariant } from "#ui/interactive/toast/toastVariant.js"
import { createSignalObject } from "#ui/utils/createSignalObject.js"

const queryParam = "q"

/** View state for the icons demo: URL-persisted search, filtered catalog and copy-import handler. */
export function demoIconsStateCreate() {
  const initial =
    typeof window === "undefined" ? "" : (new URL(window.location.href).searchParams.get(queryParam) ?? "")
  const parsed = v.safeParse(v.pipe(v.string(), v.maxLength(100)), initial)
  const query = createSignalObject(parsed.success ? parsed.output : "")

  let timer: ReturnType<typeof setTimeout> | undefined
  let idle: number | undefined
  const cancelPending = () => {
    clearTimeout(timer)
    if (idle !== undefined && typeof cancelIdleCallback !== "undefined") cancelIdleCallback(idle)
  }
  const setQuery = (value: string) => {
    query.set(value)
    cancelPending()
    timer = setTimeout(() => {
      const persist = () => {
        const url = new URL(window.location.href)
        if (value) url.searchParams.set(queryParam, value)
        else url.searchParams.delete(queryParam)
        window.history.replaceState(window.history.state, "", url)
      }
      if (typeof requestIdleCallback === "undefined") persist()
      else idle = requestIdleCallback(persist)
    }, 200)
  }
  onCleanup(cancelPending)

  // The sticky search bar sits below the (also sticky) site header; track its height.
  const stickyTop = createSignalObject(0)
  onSettled(() => {
    const header = document.querySelector("header.sticky")
    if (!header) return
    const observer = new ResizeObserver(() => stickyTop.set(header.getBoundingClientRect().height))
    observer.observe(header)
    return () => observer.disconnect()
  })

  const sections = createMemo(() => iconDemoSectionsFilter(iconDemoSections, query.get()))
  const resultCount = createMemo(() =>
    sections().reduce((sum, section) => sum + section.groups.reduce((s, group) => s + group.items.length, 0), 0),
  )
  const isSearching = createMemo(() => query.get().trim().length > 0)

  const copyImport = (item: IconDemoItem) => {
    const line = iconDemoItemImportLine(item)
    if (typeof navigator === "undefined" || !navigator.clipboard) {
      toastAdd({ title: "Kopieren nicht möglich", description: line, variant: toastVariant.error })
      return
    }
    navigator.clipboard.writeText(line).then(
      () =>
        toastAdd({ id: "icon-copy", title: `${item.name} kopiert`, description: line, variant: toastVariant.success }),
      () => toastAdd({ title: "Kopieren nicht möglich", description: line, variant: toastVariant.error }),
    )
  }

  // Collapsible panels start closed; a search opens every panel that has matches.
  const allPanelIds = ["usage", ...iconDemoSections.flatMap((s) => s.groups.map((g) => `${s.id}-${g.id}`))]
  const openIds = createSignalObject<string[]>([])
  const isOpen = (id: string) => isSearching() || openIds.get().includes(id)
  const panelToggled = (id: string, open: boolean) => {
    if (isSearching() || open === openIds.get().includes(id)) return
    openIds.set(open ? [...openIds.get(), id] : openIds.get().filter((x) => x !== id))
  }
  const allOpen = () => allPanelIds.every((id) => openIds.get().includes(id))
  const toggleAll = () => openIds.set(allOpen() ? [] : allPanelIds)

  return {
    query,
    stickyTop: stickyTop.get,
    isOpen,
    panelToggled,
    allOpen,
    toggleAll,
    setQuery,
    clearQuery: () => setQuery(""),
    sections,
    allSections: iconDemoSections,
    resultCount,
    isSearching,
    copyImport,
  }
}
