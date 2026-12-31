import { mdiChevronDown } from "@adaptive-ds/mdi/mdiChevronDown.js"
import { mdiClose } from "@adaptive-ds/mdi/mdiClose.js"
import { mdiDotsHorizontal } from "@adaptive-ds/mdi/mdiDotsHorizontal.js"
import { mdiMagnify } from "@adaptive-ds/mdi/mdiMagnify.js"
import { mdiPlus } from "@adaptive-ds/mdi/mdiPlus.js"
import Popover from "@corvu-next/popover"
import { type ComponentProps } from "@solidjs/web"
import {
  children,
  createEffect,
  createMemo,
  createSignal,
  For,
  type Element as JSXElement,
  omit,
  onSettled,
  Show,
  untrack,
  useContext,
} from "solid-js"
import { ttt } from "#ui/i18n/ttt.js"
import { AppAreaSwitcher } from "#ui/modules/app_sidebar/AppAreaSwitcher.jsx"
import { AppSidebarAccentBar } from "#ui/modules/app_sidebar/AppSidebarAccentBar.jsx"
import { AppSidebarAvatar } from "#ui/modules/app_sidebar/AppSidebarAvatar.jsx"
import type { AppSidebarNavGroup } from "#ui/modules/app_sidebar/AppSidebarNavGroup.js"
import type { AppSidebarNavItem } from "#ui/modules/app_sidebar/AppSidebarNavItem.js"
import { appFlyoutDockCreate } from "#ui/modules/app_sidebar/appFlyoutDockCreate.js"
import { appSidebarFilterGroups } from "#ui/modules/app_sidebar/appSidebarFilterGroups.js"
import { appSidebarIndicatorCreate } from "#ui/modules/app_sidebar/appSidebarIndicatorCreate.js"
import { appSidebarNavButtonClass } from "#ui/modules/app_sidebar/appSidebarNavButtonClass.js"
import { appSidebarPopoverContext } from "#ui/modules/app_sidebar/appSidebarPopoverContext.js"
import { appSidebarScrollFadeCreate } from "#ui/modules/app_sidebar/appSidebarScrollFadeCreate.js"
import { appSidebarScrollFallbackCreate } from "#ui/modules/app_sidebar/appSidebarScrollFallbackCreate.js"
import { createFlyoutState } from "#ui/modules/app_sidebar/createFlyoutState.js"
import { Icon } from "#ui/static/icon/Icon.jsx"
import { SvgIconSidebar } from "#ui/static/icon/IconSidebar.jsx"
import { classArr } from "#ui/utils/classArr.js"
import type { SignalObject } from "#ui/utils/createSignalObject.js"
import type { MayHaveClass } from "#ui/utils/MayHaveClass.js"
import "./AppSidebar.css"

export interface AppSidebarProps extends MayHaveClass {
  collapsed: SignalObject<boolean>
  logo: JSXElement
  brand: JSXElement
  groups: AppSidebarNavGroup[]
  areas?: { id: string; label: string; icon: string }[]
  activeArea?: string
  onAreaChange?: (id: string) => void
  mobile?: boolean
  userName?: string
  userInitials?: string
  userAvatar?: JSXElement
  userImageUrl?: string
  onUserClick?: () => void
  userMenu?: JSXElement
  accentColor?: string
  searchable?: boolean
  searchPlaceholder?: string
  addGroup?: { label?: string; onAdd: () => void }
  popoverClass?: string
}

const groupKey = (group: AppSidebarNavGroup) => group.id ?? group.label

const menuSurfaceClass =
  "app-sidebar-popover rounded-xl border border-neutral-200 dark:border-white/10 shadow-lg bg-white dark:bg-[#202124]"

const accentStyle = (accentColor: string | undefined) =>
  accentColor ? { "--app-sidebar-accent": accentColor } : undefined

const PopoverStyling = appSidebarPopoverContext

function popoverStyling() {
  const context = useContext(appSidebarPopoverContext)
  return { class: context.popoverClass, style: () => accentStyle(context.accentColor()) }
}

const motion = "duration-500 ease-in-out motion-reduce:transition-none"

export function AppSidebar(p: AppSidebarProps) {
  const isOpen = () => !p.collapsed.get()
  const menu = createFlyoutState()
  const indicator = appSidebarIndicatorCreate()
  const scrollFallback = appSidebarScrollFallbackCreate({ enabled: isOpen })
  const [accountTrigger, setAccountTrigger] = createSignal<HTMLElement>()
  const [drawerState, setDrawerState] = createSignal<Record<string, boolean>>({})
  const [searchQuery, setSearchQuery] = createSignal("")
  const activeQuery = () => (isOpen() && p.searchable !== false ? searchQuery().trim() : "")
  const isSearching = () => activeQuery() !== ""
  const groups = () => appSidebarFilterGroups(p.groups, activeQuery())
  let searchInput: HTMLInputElement | undefined
  const openSearch = () => {
    p.collapsed.set(false)
    queueMicrotask(() => searchInput?.focus())
  }
  onSettled(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (p.searchable === false || event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return
      event.preventDefault()
      openSearch()
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  })
  const userMenu = children(() => p.userMenu)
  const fade = () => classArr("transition-opacity", motion, isOpen() ? "opacity-100" : "opacity-0")
  return (
    <PopoverStyling value={{ popoverClass: () => p.popoverClass, accentColor: () => p.accentColor }}>
      <aside
        style={accentStyle(p.accentColor)}
        data-collapsed={isOpen() ? undefined : ""}
        class={classArr(
          "app-sidebar flex flex-col shrink-0 h-full overflow-hidden",
          "bg-neutral-50 dark:bg-[#202124]",
          "border-r border-neutral-200 dark:border-white/10",
          "transition-[width]",
          motion,
          isOpen() ? "w-56" : "w-12",
          p.class,
        )}
      >
        <div class={"flex items-center h-11 px-2"}>
          <div
            class={classArr("flex flex-1 min-w-0 items-center gap-2 overflow-hidden", fade())}
            aria-hidden={isOpen() ? "false" : "true"}
          >
            <span class={"shrink-0 pl-1"}>{p.logo}</span>
            <div class={"app-sidebar-brand min-w-0 truncate whitespace-nowrap text-base font-semibold"}>{p.brand}</div>
          </div>
          <button
            data-app-sidebar-toggle=""
            type={"button"}
            onClick={() => p.collapsed.set(!p.collapsed.get())}
            title={isOpen() ? ttt("Close sidebar") : ttt("Open sidebar")}
            aria-label={isOpen() ? ttt("Close sidebar") : ttt("Open sidebar")}
            aria-expanded={isOpen() ? "true" : "false"}
            class={classArr(
              "flex items-center justify-center shrink-0 size-8 rounded-md cursor-pointer",
              "text-neutral-950 dark:text-neutral-50",
              "hover:bg-black/5 dark:hover:bg-white/10",
            )}
          >
            <SvgIconSidebar
              class="size-5"
              chevronClass={classArr("transition-transform", motion, !isOpen() && "rotate-180")}
            />
          </button>
        </div>

        <AppAreaSwitcher
          areas={p.areas ?? []}
          activeArea={p.activeArea}
          onAreaChange={p.onAreaChange}
          collapsed={!isOpen()}
          mobile={p.mobile}
          accentColor={p.accentColor}
        />

        <Show when={p.searchable !== false}>
          <div data-app-sidebar-search="" class={"px-2 pt-1"}>
            <Collapsible open={isOpen()}>
              <SearchField
                ref={(el) => {
                  searchInput = el
                }}
                value={searchQuery()}
                onInput={setSearchQuery}
                placeholder={p.searchPlaceholder ?? ttt("Search")}
              />
            </Collapsible>
            <Collapsible open={!isOpen()}>
              <button
                type={"button"}
                onClick={openSearch}
                title={ttt("Search")}
                aria-label={ttt("Search")}
                class={classArr(appSidebarNavButtonClass, "w-full")}
              >
                <Icon path={mdiMagnify} class={"size-4"} />
              </button>
            </Collapsible>
          </div>
        </Show>

        <nav
          tabindex={-1}
          ref={(element) => {
            indicator.containerRef(element)
            scrollFallback.navRef(element)
          }}
          data-indicator-ready={indicator.ready() ? "" : undefined}
          class={classArr(
            "app-sidebar-entries relative flex flex-col flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-2 py-2",
            !isOpen() && "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          )}
        >
          <Show when={isSearching() && groups().length === 0}>
            <p class={"px-2 py-1 text-sm text-muted-foreground whitespace-nowrap"}>{ttt("No results")}</p>
          </Show>
          <div aria-hidden="true" class="app-sidebar-indicator" style={indicator.style()} />
          <For each={groups()} keyed={groupKey}>
            {(group) => {
              const drawerOpen = () =>
                isSearching() || (drawerState()[groupKey(group())] ?? group().defaultOpen ?? false)
              const setDrawerOpen = (open: boolean) => setDrawerState((s) => ({ ...s, [groupKey(group())]: open }))
              const itemsVisible = () => !group().collapsible || drawerOpen()
              const [itemsMounted, setItemsMounted] = createSignal(untrack(itemsVisible))
              createEffect(itemsVisible, (visible) => {
                if (visible) setItemsMounted(true)
              })
              const railGroupVisible = () => !isOpen() && !!group().collapsible && !drawerOpen()
              const labelClass =
                "app-sidebar-group-label px-2 pb-1 text-xs font-semibold text-muted-foreground whitespace-nowrap"
              const scrollableActive = () => isOpen() && !!group().scrollable
              const listFade = appSidebarScrollFadeCreate()
              return (
                <Collapsible
                  open={isOpen() || group().items.length > 0 || !!group().addItem}
                  class={
                    scrollableActive() && itemsVisible() && group().items.length > 0
                      ? "app-sidebar-scroll-group min-h-0 flex-1"
                      : "shrink-0"
                  }
                  contentClass={scrollableActive() ? "flex min-h-0 flex-1 flex-col" : undefined}
                >
                  <div
                    class={
                      scrollableActive()
                        ? "app-sidebar-group flex min-h-0 flex-1 flex-col gap-0.5 pb-4"
                        : "app-sidebar-group flex flex-col gap-0.5 pb-4"
                    }
                  >
                    <Show when={group().separator}>
                      <hr
                        class={
                          "app-sidebar-separator shrink-0 mx-2 mb-3.5 border-t border-neutral-950/25 dark:border-neutral-50/30"
                        }
                      />
                    </Show>
                    <Collapsible open={isOpen()}>
                      <GroupHeader
                        group={group()}
                        labelClass={labelClass}
                        fade={fade()}
                        drawerOpen={drawerOpen()}
                        setDrawerOpen={setDrawerOpen}
                      />
                    </Collapsible>
                    <Show when={group().collapsible}>
                      <Collapsible open={railGroupVisible()}>
                        <RailGroupButton group={group()} accentColor={p.accentColor} />
                      </Collapsible>
                    </Show>
                    <div
                      data-scroll-tile={scrollableActive() && group().scrollListClass ? "" : undefined}
                      class={
                        scrollableActive() && group().scrollListClass
                          ? classArr("flex min-h-0 flex-col", itemsVisible() && "flex-1", group().scrollListClass)
                          : "contents"
                      }
                    >
                      <Collapsible
                        open={itemsVisible()}
                        class={scrollableActive() && itemsVisible() ? "min-h-0 flex-1" : undefined}
                        contentClass={scrollableActive() ? "flex min-h-0 flex-1 flex-col" : undefined}
                      >
                        <Show when={itemsMounted() || itemsVisible()}>
                          <Show
                            when={scrollableActive()}
                            fallback={
                              <div
                                class={classArr("flex flex-col gap-0.5", group().scrollable && group().scrollListClass)}
                              >
                                <GroupItems
                                  group={group()}
                                  accentColor={p.accentColor}
                                  showLabels={isOpen()}
                                  labelClass={fade()}
                                />
                              </div>
                            }
                          >
                            <div
                              ref={listFade.scrollerRef}
                              onScroll={listFade.handleScroll}
                              data-scroll-list={""}
                              class={classArr(
                                "app-sidebar-scroll-list -ml-2 pl-2 flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto",
                              )}
                            >
                              <GroupItems
                                group={group()}
                                accentColor={p.accentColor}
                                showLabels={isOpen()}
                                showAddItem={false}
                                labelClass={fade()}
                              />
                            </div>
                          </Show>
                        </Show>
                      </Collapsible>
                      <Show when={scrollableActive()}>
                        <Collapsible open={itemsVisible()}>
                          <Show when={group().addItem}>
                            {(add) => (
                              <button
                                type={"button"}
                                onClick={() => add().onAdd()}
                                data-nav-add={""}
                                class={classArr(
                                  appSidebarNavButtonClass,
                                  "app-sidebar-add w-full shrink-0 text-neutral-500 dark:text-neutral-400",
                                )}
                              >
                                <Icon path={add().icon ?? mdiPlus} class={"size-4"} />
                                <span class={"truncate whitespace-nowrap"}>{add().label}</span>
                              </button>
                            )}
                          </Show>
                        </Collapsible>
                      </Show>
                    </div>
                  </div>
                </Collapsible>
              )
            }}
          </For>
          <Show when={!isSearching() && p.addGroup}>
            {(add) => (
              <>
                <Collapsible open={isOpen()} class={"shrink-0"}>
                  <button
                    type={"button"}
                    data-nav-add-group={""}
                    onClick={() => add().onAdd()}
                    class={classArr(
                      "flex items-center gap-1.5 w-full h-8 px-2 rounded-md cursor-pointer text-left",
                      "text-xs font-semibold whitespace-nowrap",
                      "border border-dashed border-neutral-950/20 text-muted-foreground dark:border-neutral-50/20",
                      "hover:border-neutral-950/40 hover:text-neutral-950 hover:bg-black/5 dark:hover:border-neutral-50/40 dark:hover:text-neutral-50 dark:hover:bg-white/10",
                      fade(),
                    )}
                  >
                    <Icon path={mdiPlus} class={"size-4 shrink-0"} />
                    <span class={"truncate"}>{add().label ?? ttt("New category")}</span>
                  </button>
                </Collapsible>
                <Collapsible open={!isOpen()} class={"shrink-0"}>
                  <button
                    type={"button"}
                    onClick={() => {
                      p.collapsed.set(false)
                      add().onAdd()
                    }}
                    title={add().label ?? ttt("New category")}
                    aria-label={add().label ?? ttt("New category")}
                    class={classArr(
                      appSidebarNavButtonClass,
                      "app-sidebar-add w-full text-neutral-500 dark:text-neutral-400",
                    )}
                  >
                    <Icon path={mdiPlus} class={"size-4 shrink-0"} />
                  </button>
                </Collapsible>
              </>
            )}
          </Show>
        </nav>

        <Show when={p.userName || p.userInitials || p.userAvatar || p.userImageUrl}>
          <div class={"app-sidebar-footer border-t border-neutral-200 dark:border-white/10 px-1 py-1.5"}>
            <Show
              when={userMenu()}
              fallback={
                <UserButton
                  userName={p.userName}
                  userInitials={p.userInitials}
                  userAvatar={p.userAvatar}
                  userImageUrl={p.userImageUrl}
                  onUserClick={p.onUserClick}
                  isOpen={isOpen()}
                  fade={fade()}
                />
              }
            >
              <Popover
                open={menu.open()}
                onOpenChange={menu.setOpen}
                finalFocusEl={accountTrigger()}
                placement={isOpen() ? "top-start" : "right-end"}
                floatingOptions={{ offset: 8, flip: true, shift: { padding: 8 } }}
              >
                <Popover.Trigger
                  as={UserButton}
                  ref={setAccountTrigger}
                  onClick={menu.onTriggerClick}
                  userName={p.userName}
                  userInitials={p.userInitials}
                  userAvatar={p.userAvatar}
                  userImageUrl={p.userImageUrl}
                  onUserClick={p.onUserClick}
                  isOpen={isOpen()}
                  fade={fade()}
                />
                <Popover.Portal>
                  <Popover.Content
                    style={accentStyle(p.accentColor)}
                    class={classArr(
                      "app-sidebar-popover z-50 p-3 rounded-xl border border-neutral-200 dark:border-white/10 shadow-lg",
                      "bg-white dark:bg-[#202124]",
                      p.popoverClass,
                      menu.contentClass(),
                    )}
                  >
                    {userMenu()}
                  </Popover.Content>
                </Popover.Portal>
              </Popover>
            </Show>
          </div>
        </Show>
      </aside>
    </PopoverStyling>
  )
}

function GroupHeader(p: {
  group: AppSidebarNavGroup
  labelClass: string
  fade: string
  accentColor?: string
  drawerOpen: boolean
  setDrawerOpen: (open: boolean) => void
}) {
  const styling = popoverStyling()
  const canRename = createMemo(() => !!p.group.onRename)
  const hasMenu = createMemo(() => !!(p.group.onRename || p.group.onDelete || p.group.onInsertAfter || p.group.addItem))
  let isNew = untrack(() => !!p.group.autoEdit && canRename())
  const [editing, setEditing] = createSignal(isNew)
  let toggle: HTMLButtonElement | undefined
  let trigger: HTMLButtonElement | undefined
  let menuContent: HTMLDivElement | undefined
  const menu = createFlyoutState()
  const menuToken = Symbol()
  const setMenuOpen = (open: boolean) => {
    if (open) setOpenItemMenu(menuToken)
    menu.setOpen(open)
  }
  createEffect(openItemMenu, (token) => {
    if (token !== menuToken && untrack(menu.open)) menu.setOpen(false)
  })
  createEffect(menu.open, (open) => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return
      event.preventDefault()
      menu.setOpen(false)
      trigger?.focus()
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  })
  const focusFirstMenuItem = () =>
    requestAnimationFrame(() =>
      menuContent?.querySelector<HTMLButtonElement>('[role="menuitem"]:not(:disabled)')?.focus(),
    )
  const runFromMenu = (action: () => void) => {
    menu.setOpen(false)
    action()
  }
  const finish = (value: string | undefined) => {
    if (!editing()) return
    setEditing(false)
    const label = value?.trim()
    const wasNew = isNew
    isNew = false
    if (!label) {
      if (wasNew) p.group.onDelete?.()
      return
    }
    if (label !== p.group.label) p.group.onRename?.(label)
    queueMicrotask(() => toggle?.focus())
  }
  const headerKeyDown = (event: KeyboardEvent) => {
    if (event.key === "F2" && canRename()) {
      event.preventDefault()
      setEditing(true)
    } else if ((event.key === "Delete" || event.key === "Backspace") && p.group.onDelete) {
      event.preventDefault()
      p.group.onDelete()
    }
  }
  const labelContent = () => (
    <>
      <span class={"truncate"}>{p.group.label}</span>
      <Show when={p.group.collapsible}>
        <Icon
          path={mdiChevronDown}
          class={classArr(
            "size-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none",
            !p.drawerOpen && "-rotate-90",
          )}
        />
      </Show>
    </>
  )
  return (
    <Show
      when={editing()}
      fallback={
        <h3
          class={classArr("relative group/header", p.fade)}
          onContextMenu={(event) => {
            if (!hasMenu()) return
            event.preventDefault()
            setMenuOpen(true)
            focusFirstMenuItem()
          }}
        >
          <Show
            when={p.group.collapsible || hasMenu()}
            fallback={<span class={classArr(p.labelClass, "block")}>{p.group.label}</span>}
          >
            <button
              ref={toggle}
              type={"button"}
              onClick={() => p.group.collapsible && p.setDrawerOpen(!p.drawerOpen)}
              onKeyDown={headerKeyDown}
              aria-expanded={p.group.collapsible ? (p.drawerOpen ? "true" : "false") : undefined}
              aria-keyshortcuts={
                [canRename() && "F2", p.group.onDelete && "Delete"].filter(Boolean).join(" ") || undefined
              }
              class={classArr(
                p.labelClass,
                "flex items-center gap-1 w-full rounded-md text-left",
                p.group.collapsible && "cursor-pointer hover:text-neutral-950 dark:hover:text-neutral-50",
                hasMenu() && "pr-7",
              )}
            >
              {labelContent()}
            </button>
          </Show>
          <Show when={hasMenu()}>
            <Popover
              open={menu.open()}
              onOpenChange={setMenuOpen}
              restoreFocus={false}
              placement={"bottom-end"}
              floatingOptions={{ offset: 4, flip: true, shift: { padding: 8 } }}
            >
              <Popover.Trigger
                ref={trigger}
                type={"button"}
                onClick={(event) => {
                  menu.onTriggerClick(event)
                  if (!menu.open()) focusFirstMenuItem()
                }}
                aria-label={`${ttt("Options for")} ${p.group.label}`}
                aria-haspopup={"menu"}
                class={classArr(
                  "absolute right-1 -top-0.5 size-5 flex items-center justify-center rounded-md cursor-pointer",
                  "text-muted-foreground hover:text-neutral-950 dark:hover:text-neutral-50 hover:bg-black/10 dark:hover:bg-white/15",
                  "focus-visible:opacity-100 group-hover/header:opacity-100 group-has-[:focus-visible]/header:opacity-100 [@media(hover:none)]:opacity-100",
                  menu.open() ? "opacity-100" : "opacity-0",
                )}
              >
                <Icon path={mdiDotsHorizontal} class={"size-4"} />
              </Popover.Trigger>
              <Popover.Portal>
                <Popover.Content
                  ref={menuContent}
                  role={"menu"}
                  data-sidebar-item-menu={""}
                  aria-label={`${ttt("Options for")} ${p.group.label}`}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      event.preventDefault()
                      event.stopPropagation()
                      menu.setOpen(false)
                      trigger?.focus()
                      return
                    }
                    menuArrowKeys(event)
                  }}
                  style={styling.style()}
                  class={classArr("z-60 min-w-52 p-1", menuSurfaceClass, styling.class(), menu.contentClass())}
                >
                  <Show when={p.group.addItem}>
                    {(add) => (
                      <MenuItem
                        label={add().label}
                        onClick={() =>
                          runFromMenu(() => {
                            p.setDrawerOpen(true)
                            add().onAdd()
                          })
                        }
                      />
                    )}
                  </Show>
                  <Show when={p.group.onInsertAfter}>
                    {(insert) => (
                      <MenuItem label={ttt("Insert category below")} onClick={() => runFromMenu(insert())} />
                    )}
                  </Show>
                  <Show when={canRename()}>
                    <MenuItem
                      label={ttt("Rename")}
                      shortcut={"F2"}
                      onClick={() => runFromMenu(() => setEditing(true))}
                    />
                  </Show>
                  <Show when={p.group.onDelete}>
                    {(remove) => (
                      <>
                        <Show when={p.group.addItem || p.group.onInsertAfter || canRename()}>
                          <hr class={"my-1 border-neutral-200 dark:border-white/10"} />
                        </Show>
                        <MenuItem
                          label={ttt("Delete")}
                          shortcut={ttt("Del")}
                          destructive
                          onClick={() => runFromMenu(remove())}
                        />
                      </>
                    )}
                  </Show>
                </Popover.Content>
              </Popover.Portal>
            </Popover>
          </Show>
        </h3>
      }
    >
      <div class={"px-1 pb-1"}>
        <input
          ref={(el) => {
            queueMicrotask(() => {
              el.focus()
              el.select()
            })
          }}
          value={p.group.label}
          aria-label={ttt("Rename")}
          onKeyDown={(event) => {
            event.stopPropagation()
            if (event.key === "Enter") {
              event.preventDefault()
              finish(event.currentTarget.value)
            } else if (event.key === "Escape") {
              event.preventDefault()
              finish(isNew ? undefined : p.group.label)
            }
          }}
          onBlur={(event) => finish(event.currentTarget.value)}
          class={classArr(
            "app-sidebar-rename w-full h-6 px-1 rounded-[0.25rem] bg-white dark:bg-black",
            "outline-none ring-1 ring-[var(--app-sidebar-accent,var(--color-blue-500))]",
            "text-xs font-semibold text-neutral-950 dark:text-neutral-50",
          )}
        />
      </div>
    </Show>
  )
}

type NavItemButtonProps = {
  item: AppSidebarNavItem
  accentColor?: string
  title?: string
  labelClass?: string
  onSelect?: () => void
  draggable?: boolean
  dragging?: boolean
  dropBefore?: boolean
  dropAfter?: boolean
  onDragStart?: (event: DragEvent) => void
  onDragOver?: (event: DragEvent) => void
  onDrop?: (event: DragEvent) => void
  onDragEnd?: () => void
  onKeyDown?: (event: KeyboardEvent) => void
  onDelete?: () => void
  onMove?: (direction: number) => void
  canMoveUp?: boolean
  canMoveDown?: boolean
  onEditStart?: () => void
}

const [openItemMenu, setOpenItemMenu] = createSignal<symbol>()

function NavItemButton(p: NavItemButtonProps) {
  const styling = popoverStyling()
  const canRename = createMemo(() => !!p.item.onRename && !p.title)
  const [editing, setEditing] = createSignal(untrack(() => !!p.item.autoEdit && canRename()))
  let button: HTMLButtonElement | undefined
  let trigger: HTMLButtonElement | undefined
  let menuContent: HTMLDivElement | undefined
  let pressOnTrigger = false
  const menu = createFlyoutState()
  const hasMenu = createMemo(() => !p.title && (!!p.item.onRename || !!p.item.onDelete || !!p.draggable))
  const progress = () => {
    const value = p.item.progress
    return value !== undefined && Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : undefined
  }
  const actionCount = () => (p.title ? 0 : (p.item.quickActions?.length ?? 0))
  const trailingWidth = () => (hasMenu() ? 32 : 0) + actionCount() * 28
  const focusFirstMenuItem = () =>
    requestAnimationFrame(() =>
      menuContent?.querySelector<HTMLButtonElement>('[role="menuitem"]:not(:disabled)')?.focus(),
    )
  const menuToken = Symbol()
  const setMenuOpen = (open: boolean) => {
    if (open) setOpenItemMenu(menuToken)
    menu.setOpen(open)
  }
  createEffect(openItemMenu, (token) => {
    if (token !== menuToken && untrack(menu.open)) menu.setOpen(false)
  })
  createEffect(menu.open, (open) => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return
      event.preventDefault()
      menu.setOpen(false)
      trigger?.focus()
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  })
  const openMenu = () => {
    setMenuOpen(true)
    focusFirstMenuItem()
  }
  const startEditing = () => {
    if (!canRename()) return
    p.onEditStart?.()
    setEditing(true)
  }
  const finish = (value: string | undefined) => {
    if (!editing()) return
    setEditing(false)
    const label = value?.trim()
    if (label && label !== p.item.label) p.item.onRename?.(label)
    queueMicrotask(() => button?.focus())
  }
  return (
    <Show
      when={editing()}
      fallback={
        <div
          class={classArr(
            "relative group",
            p.dragging && "opacity-40",
            p.dropBefore &&
              "before:absolute before:z-10 before:inset-x-1 before:top-0 before:h-0.5 before:bg-[var(--app-sidebar-accent,var(--color-blue-500))]",
            p.dropAfter &&
              "after:absolute after:z-10 after:inset-x-1 after:bottom-0 after:h-0.5 after:bg-[var(--app-sidebar-accent,var(--color-blue-500))]",
          )}
          draggable={p.draggable ? "true" : undefined}
          onDragStart={(event) => {
            if (pressOnTrigger) {
              event.preventDefault()
              return
            }
            p.onDragStart?.(event)
          }}
          onPointerDown={() => {
            pressOnTrigger = false
          }}
          onDragOver={p.onDragOver}
          onDrop={p.onDrop}
          onDragEnd={p.onDragEnd}
          onContextMenu={(event) => {
            if (!hasMenu()) return
            event.preventDefault()
            openMenu()
          }}
        >
          <button
            ref={button}
            type={"button"}
            onClick={() => {
              p.item.onClick?.()
              p.onSelect?.()
            }}
            onDblClick={startEditing}
            title={
              p.title && p.item.badge != null
                ? `${p.title}, ${p.item.badge} ${ttt("new")}`
                : (p.title ?? (progress() !== undefined ? `${p.item.label} · ${progress()} %` : undefined))
            }
            data-progress={!p.title && progress() !== undefined ? "" : undefined}
            onKeyDown={(event) => {
              if ((event.key === "Delete" || event.key === "Backspace") && p.item.onDelete) {
                event.preventDefault()
                p.onDelete?.()
                return
              }
              if (event.key === "F2" && canRename()) {
                event.preventDefault()
                startEditing()
                return
              }
              p.onKeyDown?.(event)
              if (event.altKey && (event.key === "ArrowUp" || event.key === "ArrowDown"))
                queueMicrotask(() => button?.focus())
            }}
            aria-label={p.item.badge != null ? `${p.item.label}, ${p.item.badge} ${ttt("new")}` : p.item.label}
            data-nav-entry={""}
            aria-current={p.item.isActive ? "page" : undefined}
            aria-keyshortcuts={
              [p.draggable && "Alt+ArrowUp Alt+ArrowDown", canRename() && "F2", p.item.onDelete && "Delete"]
                .filter(Boolean)
                .join(" ") || undefined
            }
            class={classArr(
              appSidebarNavButtonClass,
              "w-full min-w-0 aria-[current=page]:bg-black/5 dark:aria-[current=page]:bg-white/15",
            )}
            style={trailingWidth() ? { "padding-right": `${trailingWidth() + 4}px` } : undefined}
          >
            <AppSidebarAccentBar active={!!p.item.isActive} accentColor={p.accentColor} />
            <Icon path={p.item.icon} class={classArr("app-sidebar-entry-icon size-4 shrink-0", p.item.iconClass)} />
            <span class={"min-w-0 flex-1 flex flex-col gap-[3px]"}>
              <span class={classArr("truncate whitespace-nowrap", p.labelClass)}>{p.item.label}</span>
              <Show when={!p.title && progress() !== undefined}>
                <span
                  role="progressbar"
                  aria-label={`${p.item.label} ${ttt("Progress")}`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress()}
                  class="app-sidebar-progress-track h-[3px] w-full shrink-0 overflow-hidden rounded-full"
                >
                  <span class="app-sidebar-progress block h-full rounded-full" style={{ width: `${progress()}%` }} />
                </span>
              </Show>
            </span>
            <Show when={p.item.badge != null}>
              <span
                aria-hidden="true"
                class={classArr(
                  p.title
                    ? "app-sidebar-badge-dot absolute top-1 right-1 size-2 rounded-full"
                    : classArr(
                        "app-sidebar-badge shrink-0 rounded-full px-1.5 text-xs font-semibold",
                        progress() === undefined ? "ml-auto" : "ml-1",
                      ),
                  p.item.badgeTone === "alert"
                    ? p.title
                      ? "bg-orange-500"
                      : "bg-orange-500/15 text-orange-800 dark:bg-orange-500/25 dark:text-orange-300"
                    : p.title
                      ? "bg-[var(--app-sidebar-accent,var(--color-blue-600))]"
                      : "app-sidebar-badge-accent",
                )}
              >
                {p.title ? undefined : p.item.badge}
              </span>
            </Show>
          </button>
          <Show when={!p.title && actionCount() > 0}>
            <div
              class="absolute top-1 flex items-center gap-1 opacity-0 group-hover:opacity-100 group-has-[:focus-visible]:opacity-100 focus-within:opacity-100 [@media(hover:none)]:opacity-100"
              style={{ right: hasMenu() ? "32px" : "4px" }}
            >
              <For each={p.item.quickActions}>
                {(action) => (
                  <button
                    type="button"
                    draggable="false"
                    aria-label={`${action.label} ${p.item.label}`}
                    title={action.label}
                    disabled={action.disabled}
                    onPointerDown={(event) => {
                      event.stopPropagation()
                      pressOnTrigger = true
                    }}
                    onDragStart={(event) => {
                      event.preventDefault()
                      event.stopPropagation()
                    }}
                    onClick={() => action.onClick()}
                    class="flex size-6 items-center justify-center rounded-[0.25rem] hover:bg-black/10 dark:hover:bg-white/15 disabled:opacity-40"
                  >
                    <Icon path={action.icon} class="size-4" />
                  </button>
                )}
              </For>
            </div>
          </Show>
          <Show when={hasMenu()}>
            <Popover
              open={menu.open()}
              onOpenChange={setMenuOpen}
              restoreFocus={false}
              placement={"bottom-end"}
              floatingOptions={{ offset: 4, flip: true, shift: { padding: 8 } }}
            >
              <Popover.Trigger
                ref={trigger}
                type={"button"}
                draggable="false"
                onPointerDown={(event) => {
                  event.stopPropagation()
                  pressOnTrigger = true
                }}
                onDragStart={(event) => {
                  event.preventDefault()
                  event.stopPropagation()
                }}
                onClick={(event) => {
                  menu.onTriggerClick(event)
                  if (!menu.open()) focusFirstMenuItem()
                }}
                aria-label={`${ttt("Options for")} ${p.item.label}`}
                aria-haspopup={"menu"}
                class={classArr(
                  "absolute right-1 top-1 size-6 flex items-center justify-center rounded-[0.25rem] cursor-pointer hover:bg-black/10 dark:hover:bg-white/15 focus-visible:opacity-100 group-hover:opacity-100 group-focus-within:opacity-100 group-has-[:focus-visible]:opacity-100 [@media(hover:none)]:opacity-100",
                  menu.open() ? "opacity-100" : "opacity-0",
                )}
              >
                <Icon path={mdiDotsHorizontal} class={"size-4"} />
              </Popover.Trigger>
              <Popover.Portal>
                <Popover.Content
                  ref={menuContent}
                  role={"menu"}
                  data-sidebar-item-menu={""}
                  aria-label={`${ttt("Options for")} ${p.item.label}`}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      event.preventDefault()
                      event.stopPropagation()
                      menu.setOpen(false)
                      trigger?.focus()
                      return
                    }
                    menuArrowKeys(event)
                  }}
                  style={styling.style()}
                  class={classArr("z-60 min-w-44 p-1", menuSurfaceClass, styling.class(), menu.contentClass())}
                >
                  <Show when={canRename()}>
                    <MenuItem
                      label={ttt("Rename")}
                      shortcut={"F2"}
                      onClick={() => {
                        menu.setOpen(false)
                        startEditing()
                      }}
                    />
                  </Show>
                  <Show when={p.draggable}>
                    <MenuItem
                      label={ttt("Move up")}
                      shortcut={"Alt+↑"}
                      disabled={!p.canMoveUp}
                      onClick={() => {
                        p.onMove?.(-1)
                        menu.setOpen(false)
                        trigger?.focus()
                      }}
                    />
                    <MenuItem
                      label={ttt("Move down")}
                      shortcut={"Alt+↓"}
                      disabled={!p.canMoveDown}
                      onClick={() => {
                        p.onMove?.(1)
                        menu.setOpen(false)
                        trigger?.focus()
                      }}
                    />
                  </Show>
                  <Show when={p.item.onDelete}>
                    <Show when={canRename() || p.draggable}>
                      <div role={"separator"} class={"my-1 border-t border-neutral-200 dark:border-white/10"} />
                    </Show>
                    <MenuItem
                      label={ttt("Delete")}
                      shortcut={ttt("Del")}
                      destructive
                      onClick={() => {
                        menu.setOpen(false)
                        p.onDelete?.()
                      }}
                    />
                  </Show>
                </Popover.Content>
              </Popover.Portal>
            </Popover>
          </Show>
        </div>
      }
    >
      <div
        data-active={p.item.isActive ? "" : undefined}
        class={classArr(appSidebarNavButtonClass, "app-sidebar-editing cursor-text bg-black/5 dark:bg-white/15")}
      >
        <AppSidebarAccentBar active={!!p.item.isActive} accentColor={p.accentColor} />
        <Icon path={p.item.icon} class={classArr("app-sidebar-entry-icon size-4 shrink-0", p.item.iconClass)} />
        <input
          ref={(el) => {
            queueMicrotask(() => {
              el.focus()
              el.select()
            })
          }}
          value={p.item.label}
          aria-label={ttt("Rename")}
          onKeyDown={(event) => {
            event.stopPropagation()
            if (event.key === "Enter") {
              event.preventDefault()
              finish(event.currentTarget.value)
            } else if (event.key === "Escape") {
              event.preventDefault()
              finish(undefined)
            }
          }}
          onBlur={(event) => finish(event.currentTarget.value)}
          class={classArr(
            "app-sidebar-rename min-w-0 flex-1 -mx-1 px-1 h-6 rounded-[0.25rem] bg-white dark:bg-black",
            "outline-none ring-1 ring-[var(--app-sidebar-accent,var(--color-blue-500))] text-sm font-medium",
          )}
        />
      </div>
    </Show>
  )
}

function menuArrowKeys(event: KeyboardEvent & { currentTarget: HTMLElement }) {
  if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return
  event.preventDefault()
  const buttons = Array.from(
    event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="menuitem"]:not(:disabled)'),
  )
  const index = buttons.indexOf(document.activeElement as HTMLButtonElement)
  const next =
    event.key === "Home"
      ? 0
      : event.key === "End"
        ? buttons.length - 1
        : (index + (event.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length
  buttons[next]?.focus()
}

function MenuItem(p: {
  label: string
  shortcut?: string
  disabled?: boolean
  destructive?: boolean
  onClick: () => void
}) {
  return (
    <button
      type={"button"}
      role={"menuitem"}
      disabled={p.disabled}
      onClick={p.onClick}
      class={classArr(
        "app-sidebar-menu-item flex w-full items-center justify-between gap-6 rounded-md px-2 py-1.5 text-sm text-left hover:bg-black/5 dark:hover:bg-white/10 focus:bg-black/5 dark:focus:bg-white/10 outline-none disabled:opacity-40",
        p.destructive && "text-red-600 dark:text-red-400",
      )}
    >
      <span>{p.label}</span>
      <Show when={p.shortcut}>
        <span class={"text-xs text-muted-foreground"}>{p.shortcut}</span>
      </Show>
    </button>
  )
}

const itemKey = (item: AppSidebarNavItem) => item.id ?? item.label

function GroupItems(p: {
  group: AppSidebarNavGroup
  accentColor?: string
  showLabels: boolean
  showAddItem?: boolean
  labelClass?: string
  onSelect?: () => void
  onEditStart?: () => void
  onEmptyFocus?: () => void
}) {
  let groupElement: HTMLDivElement | undefined
  const [dragged, setDragged] = createSignal<string>()
  const [target, setTarget] = createSignal<string>()
  const items = () => p.group.items
  const move = (from: string, to: string) => {
    const current = items()
    const fromIndex = current.findIndex((item) => itemKey(item) === from)
    const toIndex = current.findIndex((item) => itemKey(item) === to)
    if (fromIndex >= 0 && toIndex >= 0 && fromIndex !== toIndex) p.group.onReorder?.(fromIndex, toIndex)
  }
  const clear = () => {
    setDragged(undefined)
    setTarget(undefined)
  }
  return (
    <div ref={groupElement} class={"flex flex-col gap-0.5"} tabindex={-1}>
      <For each={items()} keyed={itemKey}>
        {(item, index) => (
          <NavItemButton
            item={item()}
            accentColor={p.accentColor}
            title={p.showLabels ? undefined : item().label}
            labelClass={p.labelClass}
            onSelect={p.onSelect}
            onEditStart={p.onEditStart}
            onDelete={() => {
              const buttons = Array.from(groupElement?.querySelectorAll<HTMLButtonElement>("[data-nav-entry]") ?? [])
              const next =
                buttons[index() + 1] ??
                buttons[index() - 1] ??
                groupElement?.querySelector<HTMLButtonElement>("[data-nav-add]")
              const nav = groupElement?.closest<HTMLElement>("nav")
              item().onDelete?.()
              queueMicrotask(() => {
                if (next?.isConnected) next.focus()
                else if (groupElement?.isConnected) groupElement.focus()
                else if (p.onEmptyFocus) p.onEmptyFocus()
                else nav?.focus()
              })
            }}
            onMove={(direction) => {
              const next = items()[index() + direction]
              if (next) move(itemKey(item()), itemKey(next))
            }}
            canMoveUp={index() > 0}
            canMoveDown={index() < items().length - 1}
            draggable={!!p.group.onReorder}
            dragging={dragged() === itemKey(item())}
            dropBefore={target() === itemKey(item()) && index() < items().findIndex((i) => itemKey(i) === dragged())}
            dropAfter={target() === itemKey(item()) && index() > items().findIndex((i) => itemKey(i) === dragged())}
            onDragStart={(event) => {
              if (!p.group.onReorder) return
              setDragged(itemKey(item()))
              event.dataTransfer?.setData("text/plain", itemKey(item()))
              if (event.dataTransfer) event.dataTransfer.effectAllowed = "move"
            }}
            onDragOver={(event) => {
              if (!dragged()) return
              event.preventDefault()
              setTarget(itemKey(item()))
            }}
            onDrop={(event) => {
              if (!dragged()) return
              event.preventDefault()
              move(dragged()!, itemKey(item()))
              clear()
            }}
            onDragEnd={clear}
            onKeyDown={(event) => {
              if (!p.group.onReorder || !event.altKey || (event.key !== "ArrowUp" && event.key !== "ArrowDown")) return
              event.preventDefault()
              const next = items()[index() + (event.key === "ArrowUp" ? -1 : 1)]
              if (next) move(itemKey(item()), itemKey(next))
            }}
          />
        )}
      </For>
      <Show when={p.showAddItem !== false && p.showLabels && p.group.addItem}>
        {(add) => (
          <button
            type={"button"}
            onClick={() => add().onAdd()}
            data-nav-add={""}
            class={classArr(appSidebarNavButtonClass, "app-sidebar-add text-neutral-500 dark:text-neutral-400")}
          >
            <Icon path={add().icon ?? mdiPlus} class={"size-4"} />
            <span class={"truncate whitespace-nowrap"}>{add().label}</span>
          </button>
        )}
      </Show>
    </div>
  )
}

function RailGroupButton(p: { group: AppSidebarNavGroup; accentColor?: string }) {
  const flyout = createFlyoutState()
  const [trigger, setTrigger] = createSignal<HTMLElement>()
  const dock = appFlyoutDockCreate(trigger)
  const styling = popoverStyling()
  const hasActive = () => p.group.items.some((i) => i.isActive)
  const icon = () => p.group.icon ?? p.group.items[0]?.icon ?? (p.group.addItem ? mdiPlus : undefined)
  return (
    <Popover
      open={flyout.open()}
      onOpenChange={flyout.setOpen}
      finalFocusEl={trigger()}
      onOutsidePointer={(event) => {
        if (event.target instanceof Element && event.target.closest("[data-sidebar-item-menu]")) event.preventDefault()
      }}
      placement={"right-start"}
      floatingOptions={{ offset: 0, flip: true, shift: { padding: 8 } }}
    >
      <Popover.Trigger
        ref={setTrigger}
        onClick={flyout.onTriggerClick}
        title={p.group.label}
        aria-label={p.group.label}
        data-nav-entry={""}
        data-active={hasActive() ? "" : undefined}
        data-flyout-open={flyout.open() && !flyout.closing() ? "" : undefined}
        class={classArr(
          appSidebarNavButtonClass,
          "app-sidebar-rail-tile w-full px-[7px] border border-transparent",
          "transition-[background-color,border-color,border-radius] duration-200 motion-reduce:transition-none",
          hasActive() && "bg-black/5 dark:bg-white/15",
          "data-flyout-open:rounded-r-none data-flyout-open:border-neutral-200 data-flyout-open:border-r-transparent dark:data-flyout-open:border-white/10 dark:data-flyout-open:border-r-transparent",
          "data-flyout-open:bg-white data-flyout-open:hover:bg-white dark:data-flyout-open:bg-[#202124] dark:data-flyout-open:hover:bg-[#202124]",
        )}
      >
        <AppSidebarAccentBar active={hasActive()} accentColor={p.accentColor} />
        <Show when={icon()}>{(path) => <Icon path={path()} class={"app-sidebar-entry-icon size-4 shrink-0"} />}</Show>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          ref={dock.attach}
          style={styling.style()}
          class={classArr(
            "app-sidebar-flyout z-50 relative min-w-44 max-w-64",
            menuSurfaceClass,
            styling.class(),
            flyout.contentClass(),
            "data-[dock~=top]:rounded-tl-none data-[dock~=top]:origin-top-left data-[dock~=bottom]:rounded-bl-none data-[dock~=bottom]:origin-bottom-left",
            "[&:not([data-dock])>[data-flyout-seam]]:hidden",
          )}
        >
          <span
            aria-hidden="true"
            data-flyout-seam=""
            class={"absolute -left-px w-px h-[30px] pointer-events-none bg-white dark:bg-[#202124]"}
          />
          <div class={"flex flex-col gap-0.5 max-h-[70vh] overflow-y-auto px-2.5 py-1.5"}>
            <Popover.Label
              class={
                "app-sidebar-group-label px-2 pt-1 pb-1 text-xs font-semibold text-muted-foreground whitespace-nowrap"
              }
            >
              {p.group.label}
            </Popover.Label>
            <GroupItems
              group={p.group}
              accentColor={p.accentColor}
              showLabels={true}
              onSelect={() => flyout.setOpen(false)}
              onEditStart={() => flyout.setOpen(true)}
              onEmptyFocus={() => trigger()?.closest<HTMLElement>("nav")?.focus()}
            />
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover>
  )
}

const shortcutLabel = () =>
  typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘K" : "Ctrl K"

function SearchField(p: {
  ref: (el: HTMLInputElement) => void
  value: string
  onInput: (value: string) => void
  placeholder: string
}) {
  return (
    <div
      class={classArr(
        "app-sidebar-search-field flex items-center gap-2 h-8 px-2 rounded-md",
        "bg-black/5 dark:bg-white/10 focus-within:ring-1 focus-within:ring-[var(--app-sidebar-accent,var(--color-blue-500))]",
      )}
    >
      <Icon path={mdiMagnify} class={"size-4 shrink-0 text-muted-foreground"} />
      <input
        ref={p.ref}
        type={"search"}
        value={p.value}
        onInput={(event) => p.onInput(event.currentTarget.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape" && p.value) {
            event.preventDefault()
            p.onInput("")
          }
        }}
        placeholder={p.placeholder}
        aria-label={p.placeholder}
        class={classArr(
          "min-w-0 flex-1 bg-transparent outline-none text-sm",
          "placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden",
        )}
      />
      <Show
        when={p.value}
        fallback={
          <kbd
            class={classArr(
              "app-sidebar-kbd shrink-0 px-1.5 rounded-[0.25rem] font-sans text-xs leading-4 font-semibold",
              "border border-neutral-200 bg-white text-neutral-500 dark:border-white/10 dark:bg-white/10 dark:text-neutral-400",
            )}
          >
            {shortcutLabel()}
          </kbd>
        }
      >
        <button
          type={"button"}
          onClick={() => p.onInput("")}
          title={ttt("Clear search")}
          aria-label={ttt("Clear search")}
          class={
            "flex items-center justify-center shrink-0 size-5 rounded-[0.25rem] cursor-pointer hover:bg-black/10 dark:hover:bg-white/10"
          }
        >
          <Icon path={mdiClose} class={"size-3.5"} />
        </button>
      </Show>
    </div>
  )
}

function Collapsible(p: { open: boolean; class?: string; contentClass?: string; children: JSXElement }) {
  return (
    <div
      class={classArr(
        "grid grid-cols-[minmax(0,1fr)] grid-rows-[1fr] opacity-100 aria-hidden:grid-rows-[0fr] aria-hidden:opacity-0",
        "transition-[grid-template-rows,opacity]",
        motion,
        p.class,
      )}
      aria-hidden={p.open ? "false" : "true"}
      inert={!p.open}
    >
      <div class={classArr("app-sidebar-clip min-w-0 min-h-0 overflow-clip -mx-2 px-2", p.contentClass)}>
        {p.children}
      </div>
    </div>
  )
}

type UserButtonProps = Pick<
  AppSidebarProps,
  "userName" | "userInitials" | "userAvatar" | "userImageUrl" | "onUserClick"
> &
  ComponentProps<"button"> & { isOpen: boolean; fade: string }

function UserButton(p: UserButtonProps) {
  const rest = omit(
    p,
    "userName",
    "userInitials",
    "userAvatar",
    "userImageUrl",
    "onUserClick",
    "isOpen",
    "fade",
    "class",
  )
  return (
    <button
      type={"button"}
      title={p.userName}
      {...rest}
      onClick={(e) => {
        p.onUserClick?.()
        if (typeof rest.onClick === "function") rest.onClick(e)
      }}
      class={classArr(
        "app-sidebar-user flex items-center gap-2 w-full rounded-md p-1 cursor-pointer text-sm text-left",
        "font-medium text-neutral-950 dark:text-neutral-50",
        "hover:bg-black/5 dark:hover:bg-white/10 data-expanded:bg-black/5 dark:data-expanded:bg-white/10",
      )}
    >
      <AppSidebarAvatar userAvatar={p.userAvatar} userImageUrl={p.userImageUrl} userInitials={p.userInitials} />
      <Show when={p.userName}>
        <span class={classArr("min-w-0 truncate whitespace-nowrap", p.fade)}>{p.userName}</span>
      </Show>
    </button>
  )
}
