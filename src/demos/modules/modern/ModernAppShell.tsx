import { mdiClose } from "@adaptive-ds/mdi/mdiClose.js"
import { mdiDotsHorizontal } from "@adaptive-ds/mdi/mdiDotsHorizontal.js"
import { mdiMagnify } from "@adaptive-ds/mdi/mdiMagnify.js"
import { mdiMenu } from "@adaptive-ds/mdi/mdiMenu.js"
import { For, Show, type Element as JSXElement } from "solid-js"
import type { JSX } from "@solidjs/web"
import { ModernSidebar, type ModernSidebarProps } from "./ModernSidebar.jsx"
import "./ModernAppShell.css"
import { Icon } from "#ui/static/icon/Icon.jsx"
import { appFontScaleStyle } from "#ui/modules/app_sidebar/appFontScaleStyle.js"
import type { SignalObject } from "#ui/utils/createSignalObject.js"
import { modernAppShellStateCreate } from "./modernAppShellStateCreate.js"

/**
 * Glass application shell. Example:
 * `<ModernAppShell logo={<Logo />} brand="Atlas" groups={groups()} active={active()}
 *   onChange={setActive} bottomNav={["projects"]} settingsOpen={settingsOpen}
 *   sidebarProps={{ accentColor: "#8b5cf6" }} routing="hash" persistKey="sidebar">
 *   <Page />
 * </ModernAppShell>`
 */
export function ModernAppShell(p: {
  settingsOpen?: SignalObject<boolean>
  persistKey?: string
  routing?: "hash" | "none"
  active: string
  onChange: (id: string) => void
  areas?: { id: string; label: string; icon: string }[]
  activeArea?: string
  onAreaChange?: (id: string) => void
  bottomNav: readonly string[]
  class?: string
  style?: JSX.CSSProperties
  fontScale?: number
  backdrop?: JSXElement
  sidebarExtra?: JSXElement
  navigationExtra?: JSXElement
  sidebarProps?: Omit<ModernSidebarProps, "collapsed" | "groups" | "logo" | "brand">
  groups: ModernSidebarProps["groups"]
  logo: JSXElement
  brand: JSXElement
  labels?: { search?: string; menu?: string; close?: string; navigation?: string; more?: string }
  children: JSXElement
}) {
  const state = modernAppShellStateCreate(p)
  return (
    <div
      class={`modern-shell relative isolate flex h-dvh w-full shrink-0 overflow-clip text-neutral-950 dark:text-slate-100 ${p.class ?? ""}`}
      style={{
        "--modern-sidebar-accent": p.sidebarProps?.accentColor ?? "#8b5cf6",
        ...appFontScaleStyle(p.fontScale ?? 1),
        ...p.style,
      }}
      data-viewport-shell
    >
      {p.backdrop}
      <header class="modern-shell-mobile-header">
        <span class="flex items-center gap-2 text-lg font-bold">
          {p.logo}
          <span class={p.areas && p.areas.length >= 2 ? "flex flex-col leading-tight" : undefined}>
            <span>{p.brand}</span>
            <Show when={p.areas && p.areas.length >= 2}>
              <span class="text-xs font-medium">
                {(p.areas?.find((area) => area.id === p.activeArea) ?? p.areas?.[0])?.label}
              </span>
            </Show>
          </span>
        </span>
        <div class="flex items-center gap-2">
          <button type="button" aria-label={p.labels?.search ?? "Open search"} onClick={() => state.drawer.show(true)}>
            <Icon path={mdiMagnify} class="size-5" />
          </button>
          <button
            type="button"
            aria-label={p.labels?.menu ?? "Open menu"}
            aria-expanded={state.drawer.open() ? "true" : "false"}
            onClick={() => state.drawer.show()}
          >
            <Icon path={mdiMenu} class="size-5" />
          </button>
        </div>
      </header>
      <Show when={state.drawer.mobile() && state.drawer.open()}>
        <div class="modern-shell-drawer-backdrop" onClick={state.drawer.close} aria-hidden="true" />
      </Show>
      <div
        ref={state.drawer.attach}
        class={`modern-shell-dock relative flex shrink-0 ${state.drawer.open() ? "modern-shell-drawer-open" : ""}`}
        role={state.drawer.mobile() && state.drawer.open() ? "dialog" : undefined}
        aria-modal={state.drawer.mobile() && state.drawer.open() ? "true" : undefined}
        aria-label={state.drawer.mobile() && state.drawer.open() ? (p.labels?.navigation ?? "Navigation") : undefined}
        inert={state.drawer.mobile() && !state.drawer.open()}
        onClick={state.navClick}
      >
        <button
          type="button"
          data-drawer-close
          class="modern-shell-drawer-close"
          aria-label={p.labels?.close ?? "Close menu"}
          onClick={state.drawer.close}
        >
          <Icon path={mdiClose} class="size-5" />
        </button>
        <ModernSidebar
          {...p.sidebarProps}
          class={state.automaticMotion() ? "modern-shell-rail modern-shell-rail-auto" : "modern-shell-rail"}
          collapsed={state.collapsed}
          logo={p.logo}
          brand={p.brand}
          areas={p.areas}
          activeArea={p.activeArea}
          onAreaChange={p.onAreaChange}
          mobile={state.drawer.mobile()}
          groups={p.groups.map((group) => ({
            ...group,
            items: group.items.map((item) => ({
              ...item,
              get isActive() {
                return item.isActive ?? (item.id ?? item.label) === p.active
              },
              onClick: () => {
                if (item.onClick) item.onClick()
                else state.select(item.id ?? item.label)
              },
            })),
          }))}
        />
        {p.sidebarExtra}
      </div>
      {p.navigationExtra}
      <nav
        class={
          p.areas && p.areas.length >= 2
            ? "modern-shell-mobile-tabs modern-shell-area-tabs"
            : "modern-shell-mobile-tabs"
        }
        aria-label={p.labels?.navigation ?? "Navigation"}
      >
        <For each={p.bottomNav.slice(0, 4)}>
          {(id) => (
            <For each={p.groups.flatMap((group) => group.items).filter((item) => (item.id ?? item.label) === id)}>
              {(item) => (
                <button
                  type="button"
                  aria-label={item.badge != null ? `${item.label}, ${item.badge} neu` : item.label}
                  aria-current={p.active === id && !state.settingsOpen.get() ? "page" : undefined}
                  onClick={() => {
                    state.select(id)
                    state.settingsOpen.set(false)
                  }}
                >
                  <span class="relative">
                    <Icon path={item.icon} class="size-5" />
                    <Show when={item.badge != null}>
                      <span
                        aria-hidden="true"
                        class={`modern-shell-tab-badge text-xs ${item.badgeTone === "alert" ? "modern-shell-tab-badge-alert" : ""}`}
                      >
                        {item.badge}
                      </span>
                    </Show>
                  </span>
                  <span class="text-xs">{item.shortLabel ?? item.label}</span>
                </button>
              )}
            </For>
          )}
        </For>
        <button type="button" aria-label={p.labels?.more ?? "More"} onClick={() => state.drawer.show()}>
          <Icon path={mdiDotsHorizontal} class="size-5" />
          <span class="text-xs">{p.labels?.more ?? "More"}</span>
        </button>
      </nav>
      <main class="modern-shell-main flex-1 min-w-0 p-8 overflow-y-auto">
        <div ref={state.contentRef}>{p.children}</div>
      </main>
    </div>
  )
}
