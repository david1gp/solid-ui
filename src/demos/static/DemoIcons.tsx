import { mdiChevronRight } from "@adaptive-ds/mdi/mdiChevronRight.js"
import { mdiContentCopy } from "@adaptive-ds/mdi/mdiContentCopy.js"
import { mdiMagnify } from "@adaptive-ds/mdi/mdiMagnify.js"
import { For, type Element as JSXElement, Show } from "solid-js"
import { demoIconsStateCreate } from "#src/demos/static/icons/demoIconsStateCreate.js"
import type { IconDemoItem } from "#src/demos/static/icons/IconDemoItem.js"
import type { IconDemoSection } from "#src/demos/static/icons/IconDemoSection.js"
import { iconDemoItemImportLine } from "#src/demos/static/icons/iconDemoItemImportLine.js"
import { Input } from "#ui/input/input/Input.jsx"
import { Icon } from "#ui/static/icon/Icon.jsx"

type DemoIconsState = ReturnType<typeof demoIconsStateCreate>

export function DemoIcons() {
  const state = demoIconsStateCreate()
  return (
    <div class="w-full p-4 max-w-6xl mx-auto">
      <header class="mb-4 space-y-2">
        <h1 class="text-3xl font-bold">Icons</h1>
        <p class="text-muted-foreground">
          Alle verfügbaren Icons. Gruppe aufklappen oder suchen; Klick auf ein Icon kopiert den passenden Import.
        </p>
      </header>
      <IconSearchBar state={state} />
      <Show
        when={state.sections().length > 0}
        fallback={
          <p class="py-12 text-center text-muted-foreground">Keine Icons für „{state.query.get().trim()}“ gefunden.</p>
        }
      >
        <For each={state.sections()}>{(section) => <CatalogSection section={section} state={state} />}</For>
      </Show>
    </div>
  )
}

function IconSearchBar(p: { state: DemoIconsState }) {
  return (
    <div
      class="sticky z-30 -mx-4 mb-6 bg-background/90 px-4 py-3 backdrop-blur"
      style={{ top: `${p.state.stickyTop()}px` }}
    >
      <div class="relative flex items-center gap-3">
        <div class="relative w-full max-w-md">
          <Icon
            path={mdiMagnify}
            class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            type="search"
            aria-label="Icons durchsuchen"
            placeholder="Icons durchsuchen, z. B. „pfeil“ oder „mdiCart“"
            class="pl-10"
            value={p.state.query.get()}
            onInput={(event) => p.state.setQuery(event.currentTarget.value)}
            onKeyDown={(event) => {
              if (event.key !== "Escape") return
              event.preventDefault()
              p.state.clearQuery()
            }}
          />
        </div>
        <Show
          when={p.state.isSearching()}
          fallback={
            <button
              type="button"
              class="ml-auto shrink-0 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground cursor-pointer"
              onClick={p.state.toggleAll}
            >
              {p.state.allOpen() ? "Alle zuklappen" : "Alle aufklappen"}
            </button>
          }
        >
          <span class="shrink-0 text-sm text-muted-foreground" aria-live="polite">
            {p.state.resultCount()} Treffer
          </span>
        </Show>
      </div>
    </div>
  )
}

function CatalogSection(p: { section: IconDemoSection; state: DemoIconsState }) {
  return (
    <section class="mb-10">
      <SectionHeading title={p.section.title} description={p.section.description} />
      <div class="space-y-2">
        <For each={p.section.groups}>
          {(group) => (
            <Panel
              id={`${p.section.id}-${group.id}`}
              title={group.title}
              count={group.items.length}
              preview={group.items.slice(0, 8)}
              state={p.state}
            >
              <div class="grid grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-3">
                <For each={group.items}>{(item) => <IconTile item={item} state={p.state} />}</For>
              </div>
            </Panel>
          )}
        </For>
      </div>
    </section>
  )
}

/** Collapsible panel; closed by default, opened by the user, "alle aufklappen" or an active search. */
function Panel(p: {
  id: string
  title: string
  count: number
  preview?: IconDemoItem[]
  state: DemoIconsState
  children: JSXElement
}) {
  return (
    <details
      id={p.id}
      class="group/panel rounded-lg border border-border bg-card"
      open={p.state.isOpen(p.id)}
      onToggle={(event) => p.state.panelToggled(p.id, event.currentTarget.open)}
    >
      <summary class="flex cursor-pointer list-none items-center gap-3 rounded-lg px-4 py-3 hover:bg-muted [&::-webkit-details-marker]:hidden">
        <Icon
          path={mdiChevronRight}
          class="size-5 text-muted-foreground transition-transform group-open/panel:rotate-90"
        />
        <h3 class="text-lg font-semibold">
          {p.title} <span class="text-sm font-normal text-muted-foreground">({p.count})</span>
        </h3>
        <Show when={p.preview}>
          <div aria-hidden="true" class="ml-auto hidden items-center gap-2 group-open/panel:hidden sm:flex">
            <For each={p.preview}>{(item) => <IconGlyph item={item} small />}</For>
          </div>
        </Show>
      </summary>
      <div class="px-4 pb-4 pt-1">{p.children}</div>
    </details>
  )
}

function SectionHeading(p: { title: string; description: string }) {
  return (
    <div class="mb-4 border-b border-border pb-2">
      <h2 class="text-2xl font-bold">{p.title}</h2>
      <p class="text-sm text-muted-foreground">{p.description}</p>
    </div>
  )
}

function IconTile(p: { item: IconDemoItem; state: DemoIconsState }) {
  return (
    <button
      type="button"
      title={`Import kopieren:\n${iconDemoItemImportLine(p.item)}`}
      aria-label={`${p.item.label} (${p.item.name}) – Import kopieren`}
      class="group relative flex flex-col items-center gap-2 rounded-lg border border-border bg-card px-2 py-4 text-center transition-colors hover:border-foreground/30 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring cursor-pointer"
      onClick={() => p.state.copyImport(p.item)}
    >
      <Icon
        path={mdiContentCopy}
        class="absolute right-1.5 top-1.5 size-4 text-muted-foreground opacity-40 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
      />
      <div class="flex h-12 items-center justify-center">
        <IconGlyph item={p.item} />
      </div>
      <span class="text-sm leading-tight">{p.item.label}</span>
      <code class="max-w-full truncate font-mono text-xs text-muted-foreground">{p.item.name}</code>
    </button>
  )
}

function IconGlyph(p: { item: IconDemoItem; small?: boolean }) {
  const item = p.item
  const size = p.small ? "size-5" : "size-8"
  if (item.kind === "mdi") return <Icon path={item.path} class={`${size} ${item.class ?? ""}`} />
  const Svg = item.component
  if (item.tile !== "payment") return <Svg class={`${size} mr-0`} />
  const box = p.small ? "h-6 w-9 rounded-sm" : "h-12 w-[72px] rounded-md"
  const pad = item.fullBleed ? "p-0" : p.small ? "p-0.5" : "p-1"
  return (
    <div
      class={`flex ${box} items-center justify-center overflow-hidden border border-neutral-300 bg-white dark:border-neutral-500 ${pad}`}
    >
      <Svg class="w-full h-full" />
    </div>
  )
}
