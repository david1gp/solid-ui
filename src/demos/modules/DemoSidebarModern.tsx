import { mdiAccountCogOutline } from "@adaptive-ds/mdi/mdiAccountCogOutline.js"
import { mdiAccountGroup } from "@adaptive-ds/mdi/mdiAccountGroup.js"
import { mdiBrightnessAuto } from "@adaptive-ds/mdi/mdiBrightnessAuto.js"
import { mdiCameraOutline } from "@adaptive-ds/mdi/mdiCameraOutline.js"
import { mdiClose } from "@adaptive-ds/mdi/mdiClose.js"
import { mdiDotsHorizontal } from "@adaptive-ds/mdi/mdiDotsHorizontal.js"
import { mdiMagnify } from "@adaptive-ds/mdi/mdiMagnify.js"
import { mdiMenu } from "@adaptive-ds/mdi/mdiMenu.js"
import { mdiCardAccountDetailsOutline } from "@adaptive-ds/mdi/mdiCardAccountDetailsOutline.js"
import { mdiCellphone } from "@adaptive-ds/mdi/mdiCellphone.js"
import { mdiClipboardTextOutline } from "@adaptive-ds/mdi/mdiClipboardTextOutline.js"
import { mdiCogOutline } from "@adaptive-ds/mdi/mdiCogOutline.js"
import { mdiFileDocumentOutline } from "@adaptive-ds/mdi/mdiFileDocumentOutline.js"
import { mdiFolderMultipleOutline } from "@adaptive-ds/mdi/mdiFolderMultipleOutline.js"
import { mdiFolderOutline } from "@adaptive-ds/mdi/mdiFolderOutline.js"
import { mdiFormatSize } from "@adaptive-ds/mdi/mdiFormatSize.js"
import { mdiLaptop } from "@adaptive-ds/mdi/mdiLaptop.js"
import { mdiLockReset } from "@adaptive-ds/mdi/mdiLockReset.js"
import { mdiPaletteOutline } from "@adaptive-ds/mdi/mdiPaletteOutline.js"
import { mdiPaletteSwatchOutline } from "@adaptive-ds/mdi/mdiPaletteSwatchOutline.js"
import { mdiShieldAccountOutline } from "@adaptive-ds/mdi/mdiShieldAccountOutline.js"
import { mdiTextBoxOutline } from "@adaptive-ds/mdi/mdiTextBoxOutline.js"
import { mdiWeatherNight } from "@adaptive-ds/mdi/mdiWeatherNight.js"
import { mdiWeb } from "@adaptive-ds/mdi/mdiWeb.js"
import { mdiWhiteBalanceSunny } from "@adaptive-ds/mdi/mdiWhiteBalanceSunny.js"
import { createRoot, For, type Element as JSXElement, Match, onSettled, Show, Switch } from "solid-js"
import { ModernSettingsNav } from "#src/demos/modules/modern/ModernSettingsNav.jsx"
import { ModernSettingsPanel } from "#src/demos/modules/modern/ModernSettingsPanel.jsx"
import { ModernSettingsSidebar } from "#src/demos/modules/modern/ModernSettingsSidebar.jsx"
import { ModernSidebar } from "#src/demos/modules/modern/ModernSidebar.jsx"
import { ModernSidebarCssAvatar } from "#src/demos/modules/modern/ModernSidebarCssAvatar.jsx"
import { ModernSidebarCssBanner } from "#src/demos/modules/modern/ModernSidebarCssBanner.jsx"
import type { ModernSidebarUserMenuSection } from "#src/demos/modules/modern/ModernSidebarUserMenu.jsx"
import { Input } from "#ui/input/input/Input.jsx"
import { Button } from "#ui/interactive/button/Button.jsx"
import { themeInit, themeSet, themeSignal } from "#ui/interactive/theme/themeSignal.js"
import { themeVariant } from "#ui/interactive/theme/themeVariant.js"
import { toastAdd } from "#ui/interactive/toast/toastAdd.js"
import { toastDismiss } from "#ui/interactive/toast/toastDismiss.js"
import { appFontScaleStyle } from "#ui/modules/app_sidebar/appFontScaleStyle.js"
import { Icon } from "#ui/static/icon/Icon.jsx"
import { createSignalObject } from "#ui/utils/createSignalObject.js"
import {
  type DemoSidebarModernCategory,
  type DemoSidebarModernProject,
  demoSidebarModernGroupsCreate,
} from "./modern/demoSidebarModernGroupsCreate.js"
import { demoSidebarModernMobileCollapseCreate } from "./modern/demoSidebarModernMobileCollapseCreate.js"
import { demoSidebarModernDrawerCreate } from "./modern/demoSidebarModernDrawerCreate.js"
import { demoSidebarModernNavigationCreate } from "./modern/demoSidebarModernNavigationCreate.js"
import "./modern/DemoSidebarModern.css"
import "./modern/DemoSidebarModernMobile.css"

const entries = [
  { icon: mdiFolderMultipleOutline, label: "Projekte" },
  { icon: mdiFileDocumentOutline, label: "ISO 27001" },
  { icon: mdiClipboardTextOutline, label: "Ablauf" },
  { icon: mdiTextBoxOutline, label: "Protokolle" },
  { icon: mdiAccountGroup, label: "Kunden" },
]

const settingsLabel = "Einstellungen"
const settingsPageKey = "settings-page"

const settingsPages = [
  { id: "profile", icon: mdiCardAccountDetailsOutline, label: "Profil" },
  { id: "account", icon: mdiAccountCogOutline, label: "Konto & Sicherheit" },
  { id: "appearance", icon: mdiPaletteOutline, label: "Erscheinungsbild" },
] as const
type SettingsPageId = (typeof settingsPages)[number]["id"]

const accentColors = [
  { label: "Blau", color: "#2563eb" },
  { label: "Pink", color: "#ec4899" },
  { label: "Gelb", color: "#eab308" },
  { label: "Grün", color: "#22c55e" },
  { label: "Lila", color: "#8b5cf6" },
]

/** Font scale choices; `preview` is a fixed px size so the tile glyph does not scale itself. */
const fontScales = [
  { label: "Klein", scale: 0.875, preview: 12 },
  { label: "Normal", scale: 1, preview: 15 },
  { label: "Groß", scale: 1.125, preview: 19 },
]

export function DemoSidebarModern() {
  // Fullscreen demo has no nav ThemeButton, so load the stored theme here for the tiles' selection.
  onSettled(themeInit)
  const settingsOpen = createSignalObject(false)
  const { automaticMotion, collapsed } = demoSidebarModernMobileCollapseCreate(settingsOpen)
  const drawer = demoSidebarModernDrawerCreate()
  const sidebarCollapsed = {
    get: () => (drawer.mobile() ? false : collapsed.get()),
    set: (value: boolean) => {
      if (!drawer.mobile()) collapsed.set(value)
    },
  }
  // The modern look is designed around violet; all accent colors stay selectable.
  const accentColor = createSignalObject(accentColors.find((c) => c.label === "Lila")!.color)
  const language = createSignalObject("DE")
  const fontScale = createSignalObject(1)
  const initial = {
    firstName: "Max",
    lastName: "Mustermann",
    username: "maxmustermann",
    phone: "+49 170 1234567",
    email: "max.mustermann@example.com",
  }
  const firstName = createSignalObject(initial.firstName)
  const lastName = createSignalObject(initial.lastName)
  const username = createSignalObject(initial.username)
  const phone = createSignalObject(initial.phone)
  const email = createSignalObject(initial.email)
  // Settings forms edit drafts; nothing is applied until "Speichern".
  const firstNameDraft = createSignalObject(initial.firstName)
  const lastNameDraft = createSignalObject(initial.lastName)
  const phoneDraft = createSignalObject(initial.phone)
  const profileDirty = () =>
    firstNameDraft.get() !== firstName.get() ||
    lastNameDraft.get() !== lastName.get() ||
    phoneDraft.get() !== phone.get()
  const discardProfile = () => {
    firstNameDraft.set(firstName.get())
    lastNameDraft.set(lastName.get())
    phoneDraft.set(phone.get())
  }
  const saveProfile = () => {
    if (!profileDirty()) return
    const nextFirstName = firstNameDraft.get().trim()
    const nextLastName = lastNameDraft.get().trim()
    const nextPhone = phoneDraft.get().trim()
    firstName.set(nextFirstName)
    lastName.set(nextLastName)
    phone.set(nextPhone)
    firstNameDraft.set(nextFirstName)
    lastNameDraft.set(nextLastName)
    phoneDraft.set(nextPhone)
    toastAdd({ title: "Profil gespeichert", duration: 3000 })
  }
  const usernameDraft = createSignalObject(initial.username)
  const emailDraft = createSignalObject(initial.email)
  const pendingEmail = createSignalObject<string | undefined>(undefined)
  const accountDirty = () => usernameDraft.get() !== username.get() || emailDraft.get() !== email.get()
  const discardAccount = () => {
    usernameDraft.set(username.get())
    emailDraft.set(email.get())
  }
  const saveAccount = () => {
    if (!accountDirty()) return
    const nextEmail = emailDraft.get().trim()
    if (nextEmail !== email.get() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextEmail)) {
      toastAdd({ title: "Bitte eine gültige E-Mail-Adresse eingeben", duration: 4000 })
      return
    }
    const nextUsername = usernameDraft.get().trim()
    username.set(nextUsername)
    usernameDraft.set(nextUsername)
    // A new e-mail only takes effect once confirmed via the link sent to it.
    if (nextEmail !== email.get()) {
      pendingEmail.set(nextEmail)
      toastAdd({ title: `Bestätigungslink an ${nextEmail} gesendet`, duration: 4000 })
    } else {
      toastAdd({ title: "Konto gespeichert", duration: 3000 })
    }
    emailDraft.set(email.get())
  }
  const confirmEmail = () => {
    const pending = pendingEmail.get()
    if (!pending) return
    email.set(pending)
    emailDraft.set(pending)
    pendingEmail.set(undefined)
    toastAdd({ title: "E-Mail-Adresse bestätigt", duration: 3000 })
  }
  const passwordFormOpen = createSignalObject(false)
  const passwordCurrent = createSignalObject("")
  const passwordNew = createSignalObject("")
  const passwordConfirm = createSignalObject("")
  const passwordError = createSignalObject<string | undefined>(undefined)
  const passwordChangedAt = createSignalObject("vor 3 Monaten")
  const closePasswordForm = () => {
    passwordFormOpen.set(false)
    passwordCurrent.set("")
    passwordNew.set("")
    passwordConfirm.set("")
    passwordError.set(undefined)
  }
  const changePassword = () => {
    if (!passwordCurrent.get()) return passwordError.set("Bitte das aktuelle Passwort eingeben.")
    if (passwordNew.get().length < 8) return passwordError.set("Das neue Passwort muss mindestens 8 Zeichen haben.")
    if (passwordNew.get() !== passwordConfirm.get()) return passwordError.set("Die Passwörter stimmen nicht überein.")
    closePasswordForm()
    passwordChangedAt.set("gerade eben")
    toastAdd({ title: "Passwort geändert", duration: 3000 })
  }
  const twoFactor = createSignalObject(false)
  const sessions = createSignalObject([
    { id: "s1", icon: mdiLaptop, device: "Chrome auf Linux", location: "Berlin · Jetzt aktiv", current: true },
    { id: "s2", icon: mdiCellphone, device: "Safari auf iPhone", location: "Hamburg · vor 2 Tagen", current: false },
  ])
  const endSession = (id: string) => {
    sessions.set(sessions.get().filter((session) => session.id !== id))
    toastAdd({ title: "Sitzung abgemeldet", duration: 3000 })
  }
  const fullName = () => [firstName.get(), lastName.get()].filter(Boolean).join(" ")
  const initials = () => `${firstName.get().charAt(0)}${lastName.get().charAt(0)}`.toUpperCase()
  const settingsPage = createSignalObject<SettingsPageId>("profile")
  const settingsPageLabel = () => settingsPages.find((page) => page.id === settingsPage.get())?.label
  const projects = createSignalObject<DemoSidebarModernProject[]>(
    [1, 2, 3, 4, 5].map((n) => ({ id: `project-${n}`, label: `Projekt ${n}`, categoryId: "projects" })),
  )
  const categories = createSignalObject<DemoSidebarModernCategory[]>([{ id: "projects", label: "Projekte" }])
  const newCategoryId = createSignalObject<string | undefined>(undefined)
  let nextCategory = 1
  const newProjectId = createSignalObject<string | undefined>(undefined)
  const projectById = (id: string) => projects.get().find((project) => project.id === id)
  const renameProject = (id: string, label: string) =>
    projects.set(projects.get().map((project) => (project.id === id ? { ...project, label } : project)))
  const sections: ModernSidebarUserMenuSection[] = [
    {
      label: "Darstellung",
      icon: mdiPaletteOutline,
      options: (
        [
          { icon: mdiWhiteBalanceSunny, label: "Hell", preview: "light", theme: themeVariant.light },
          { icon: mdiWeatherNight, label: "Dunkel", preview: "dark", theme: themeVariant.dark },
          { icon: mdiBrightnessAuto, label: "System", preview: "system", theme: themeVariant.os },
        ] as const
      ).map(({ theme, ...option }) => ({
        ...option,
        get selected() {
          return themeSignal.get() === theme
        },
        onClick: () => themeSet(theme, true),
      })),
    },
    {
      label: "Akzentfarbe",
      icon: mdiPaletteSwatchOutline,
      options: accentColors.map((c) => ({
        ...c,
        get selected() {
          return accentColor.get() === c.color
        },
        onClick: () => accentColor.set(c.color),
      })),
    },
    {
      label: "Schriftgröße",
      icon: mdiFormatSize,
      options: fontScales.map((f) => ({
        label: f.label,
        get leading() {
          return (
            <span aria-hidden="true" class={"font-semibold leading-none"} style={{ "font-size": `${f.preview}px` }}>
              Aa
            </span>
          )
        },
        get selected() {
          return fontScale.get() === f.scale
        },
        onClick: () => fontScale.set(f.scale),
      })),
    },
    {
      label: "Sprache",
      icon: mdiWeb,
      hint: "Muss manuell aktiviert werden",
      drawer: true,
      options: [
        { code: "DE", label: "Deutsch" },
        { code: "EN", label: "English" },
      ].map(({ code, label }) => ({
        label,
        get selected() {
          return language.get() === code
        },
        onClick: () => language.set(code),
      })),
    },
  ]
  const { active, setActive } = demoSidebarModernNavigationCreate(
    entries.map((entry) => entry.label),
    settingsPageKey,
  )
  const undoToast = (title: string, undo: () => void) => {
    // The toast content is created in an event handler, so give it an owner and dispose it with the toast.
    let disposeToast = () => {}
    const undoButton = createRoot((dispose) => {
      disposeToast = dispose
      return (
        <button
          type={"button"}
          class={"underline font-medium cursor-pointer"}
          onClick={() => {
            undo()
            toastDismiss(toastId)
          }}
        >
          Rückgängig
        </button>
      )
    })
    const toastId = toastAdd({ title, duration: 6000, children: undoButton })
    setTimeout(disposeToast, 7000)
  }
  const deleteProject = (id: string) => {
    const current = projects.get()
    const index = current.findIndex((project) => project.id === id)
    const project = current[index]
    if (!project) return
    const wasActive = !settingsOpen.get() && active() === id
    projects.set(current.filter((item) => item.id !== id))
    if (wasActive) setActive((current[index + 1] ?? current[index - 1])?.id ?? entries[0]!.label)
    undoToast(`Projekt „${project.label}“ gelöscht`, () => {
      const restored = [...projects.get()]
      restored.splice(Math.min(index, restored.length), 0, project)
      projects.set(restored)
      if (wasActive) {
        setActive(id)
        settingsOpen.set(false)
      }
    })
  }
  const addCategory = (afterId?: string) => {
    const category = { id: `category-${nextCategory++}`, label: "Neue Kategorie" }
    const current = categories.get()
    const index = afterId ? current.findIndex((c) => c.id === afterId) + 1 : current.length
    newCategoryId.set(category.id)
    categories.set([...current.slice(0, index), category, ...current.slice(index)])
    // autoEdit is only read when mounting the header.
    queueMicrotask(() => newCategoryId.set(undefined))
  }
  const renameCategory = (id: string, label: string) =>
    categories.set(categories.get().map((category) => (category.id === id ? { ...category, label } : category)))
  const deleteCategory = (id: string) => {
    const currentCategories = categories.get()
    const categoryIndex = currentCategories.findIndex((category) => category.id === id)
    const category = currentCategories[categoryIndex]
    if (!category) return
    const currentProjects = projects.get()
    const removed = currentProjects.filter((project) => project.categoryId === id)
    const wasActive = !settingsOpen.get() && removed.some((project) => project.id === active())
    const previousActive = active()
    categories.set(currentCategories.filter((c) => c.id !== id))
    projects.set(currentProjects.filter((project) => project.categoryId !== id))
    if (wasActive) setActive(entries[0]!.label)
    // A just-created, still unnamed category disappears silently; anything else can be restored.
    if (newCategoryId.get() === id || (removed.length === 0 && category.label === "Neue Kategorie")) return
    undoToast(`Kategorie „${category.label}“ gelöscht`, () => {
      const restoredCategories = [...categories.get()]
      restoredCategories.splice(Math.min(categoryIndex, restoredCategories.length), 0, category)
      categories.set(restoredCategories)
      projects.set([...projects.get(), ...removed])
      if (wasActive) {
        setActive(previousActive)
        settingsOpen.set(false)
      }
    })
  }
  const groups = demoSidebarModernGroupsCreate({
    entries,
    settingsIcon: mdiCogOutline,
    projectIcon: mdiFolderOutline,
    settingsLabel,
    settingsPageKey,
    settingsOpen,
    active,
    setActive,
    projects,
    newProjectId,
    renameProject,
    deleteProject,
    categories,
    newCategoryId,
    addCategory,
    renameCategory,
    deleteCategory,
  })
  return (
    <div
      style={{ "--modern-sidebar-accent": accentColor.get(), ...appFontScaleStyle(fontScale.get()) }}
      class={
        "demo-sidebar-modern-page relative isolate flex h-dvh w-full shrink-0 overflow-clip text-neutral-950 dark:text-slate-100"
      }
      data-viewport-shell
    >
      {/* Placeholder backdrop: abstract shapes with crisp edges so the sidebar glass visibly blurs them. */}
      <div aria-hidden="true" class={"demo-sidebar-modern-shapes"}>
        <span class={"demo-sidebar-modern-shape-violet"} />
        <span class={"demo-sidebar-modern-shape-amber"} />
        <span class={"demo-sidebar-modern-shape-teal"} />
        <span class={"demo-sidebar-modern-shape-magenta"} />
        <span class={"demo-sidebar-modern-shape-cyan"} />
      </div>
      <header class={"demo-modern-mobile-header"}>
        <span class={"flex items-center gap-2 text-lg font-bold"}>
          <span
            aria-hidden={"true"}
            class={
              "flex items-center justify-center size-6 rounded-md text-white text-sm font-bold bg-[var(--modern-sidebar-accent)] shadow-[0_0_12px_-2px_var(--modern-sidebar-accent)]"
            }
          >
            C
          </span>
          <span>
            Atlas<span class={"text-[var(--modern-sidebar-accent)]"}>.</span>
          </span>
        </span>
        <div class={"flex items-center gap-2"}>
          <button type={"button"} aria-label={"Suche öffnen"} onClick={() => drawer.show(true)}>
            <Icon path={mdiMagnify} class={"size-5"} />
          </button>
          <button
            type={"button"}
            aria-label={"Menü öffnen"}
            aria-expanded={drawer.open() ? "true" : "false"}
            onClick={() => drawer.show()}
          >
            <Icon path={mdiMenu} class={"size-5"} />
          </button>
        </div>
      </header>
      <Show when={drawer.mobile() && drawer.open()}>
        <div class={"demo-modern-drawer-backdrop"} onClick={drawer.close} aria-hidden={"true"} />
      </Show>
      <div
        ref={drawer.attach}
        class={`demo-sidebar-modern-dock relative flex shrink-0 ${drawer.open() ? "demo-modern-drawer-open" : ""}`}
        role={drawer.mobile() && drawer.open() ? "dialog" : undefined}
        aria-modal={drawer.mobile() && drawer.open() ? "true" : undefined}
        aria-label={drawer.mobile() && drawer.open() ? "Navigation" : undefined}
        inert={drawer.mobile() && !drawer.open()}
        onClick={(event) => {
          const entry = (event.target as Element).closest<HTMLElement>("[data-nav-entry]")
          if (drawer.mobile() && entry && !entry.getAttribute("aria-label")?.includes("1-3")) drawer.close()
        }}
      >
        <button
          type={"button"}
          data-drawer-close
          class={"demo-modern-drawer-close"}
          aria-label={"Menü schließen"}
          onClick={drawer.close}
        >
          <Icon path={mdiClose} class={"size-5"} />
        </button>
        <ModernSidebar
          class={
            automaticMotion() ? "demo-sidebar-modern-rail demo-sidebar-modern-rail-auto" : "demo-sidebar-modern-rail"
          }
          collapsed={sidebarCollapsed}
          logo={
            <span
              class={
                "flex items-center justify-center size-6 rounded-md text-white text-sm font-bold bg-[var(--modern-sidebar-accent)] shadow-[0_0_12px_-2px_var(--modern-sidebar-accent)]"
              }
            >
              C
            </span>
          }
          brand={
            <>
              Atlas<span class={"text-[var(--modern-sidebar-accent)]"}>.</span>
            </>
          }
          groups={groups()}
          addGroup={{ label: "Neue Kategorie", onAdd: () => addCategory() }}
          accentColor={accentColor.get()}
          userName={fullName()}
          userInitials={initials()}
          userAvatar={<ModernSidebarCssAvatar />}
          onUserClick={() => settingsOpen.set(!settingsOpen.get())}
        />
        <ModernSettingsSidebar open={settingsOpen} title={settingsLabel} class={"demo-sidebar-modern-settings"}>
          <ModernSettingsPanel
            name={fullName()}
            email={email.get()}
            userAvatar={<ModernSidebarCssAvatar />}
            banner={<ModernSidebarCssBanner accentColor={accentColor.get()} />}
            sections={sections}
            logoutLabel={"Abmelden"}
            logoutPlacement={"bottom"}
          />
        </ModernSettingsSidebar>
      </div>
      <Show when={active() === settingsPageKey}>
        <ModernSettingsNav
          class={"demo-modern-settings-nav"}
          title={settingsLabel}
          name={fullName()}
          email={email.get()}
          userAvatar={<ModernSidebarCssAvatar />}
          accentColor={accentColor.get()}
          items={settingsPages.map((page) => ({
            icon: page.icon,
            label: page.label,
            get isActive() {
              return settingsPage.get() === page.id
            },
            onClick: () => settingsPage.set(page.id),
          }))}
          logoutLabel={"Abmelden"}
        />
      </Show>
      <nav class={"demo-modern-mobile-tabs"} aria-label={"Hauptnavigation"}>
        <For each={entries.slice(0, 4)}>
          {(entry) => (
            <button
              type={"button"}
              aria-current={active() === entry.label && !settingsOpen.get() ? "page" : undefined}
              onClick={() => {
                setActive(entry.label)
                settingsOpen.set(false)
              }}
            >
              <Icon path={entry.icon} class={"size-5"} />
              <span class={"text-xs"}>{entry.label === "Protokolle" ? "Protokoll" : entry.label}</span>
            </button>
          )}
        </For>
        <button type={"button"} aria-label={"Mehr"} onClick={() => drawer.show()}>
          <Icon path={mdiDotsHorizontal} class={"size-5"} />
          <span class={"text-xs"}>Mehr</span>
        </button>
      </nav>
      <main class={"demo-modern-main flex-1 min-w-0 p-8 overflow-y-auto"}>
        <Show
          when={active() === settingsPageKey}
          fallback={
            <>
              <h1 class={"text-2xl font-semibold mb-6"}>{projectById(active())?.label ?? active()}</h1>
              <p class={"demo-modern-placeholder text-muted-foreground"}>
                {projectById(active())
                  ? `Platzhalter für ${projectById(active())?.label}. Doppelklick oder F2 in der Sidebar zum Umbenennen.`
                  : `Noch keine ${active()} vorhanden.`}
              </p>
            </>
          }
        >
          <h1 class={"text-2xl font-semibold mb-6"}>{settingsPageLabel()}</h1>
          <Switch>
            <Match when={settingsPage.get() === "profile"}>
              <form
                class={"flex flex-col gap-3 max-w-2xl"}
                onSubmit={(e) => {
                  e.preventDefault()
                  saveProfile()
                }}
              >
                <SettingsCard>
                  <div class={"flex items-center gap-4 pb-4 mb-4 border-b border-neutral-200 dark:border-white/10"}>
                    <div class={"size-16 shrink-0 rounded-full overflow-hidden"}>
                      <ModernSidebarCssAvatar />
                    </div>
                    <div class={"flex flex-col gap-1 min-w-0"}>
                      <span class={"text-sm font-medium"}>Profilbild</span>
                      <span class={"text-xs text-neutral-500 dark:text-neutral-400"}>JPG oder PNG, max. 2 MB</span>
                    </div>
                    <Button
                      variant={"outline"}
                      class={"ml-auto gap-2 text-sm"}
                      onClick={() => toastAdd({ title: "Bild-Upload ist in der Demo nicht verfügbar", duration: 3000 })}
                    >
                      <Icon path={mdiCameraOutline} class={"size-4"} />
                      Bild ändern
                    </Button>
                  </div>
                  <div class={"grid gap-4 sm:grid-cols-2"}>
                    <Field label={"Vorname"} for={"settings-first-name"}>
                      <Input
                        id={"settings-first-name"}
                        autocomplete={"given-name"}
                        value={firstNameDraft.get()}
                        onInput={(e) => firstNameDraft.set(e.currentTarget.value)}
                      />
                    </Field>
                    <Field label={"Nachname"} for={"settings-last-name"}>
                      <Input
                        id={"settings-last-name"}
                        autocomplete={"family-name"}
                        value={lastNameDraft.get()}
                        onInput={(e) => lastNameDraft.set(e.currentTarget.value)}
                      />
                    </Field>
                    <Field label={"Telefonnummer"} for={"settings-phone"} class={"sm:col-span-2"}>
                      <Input
                        id={"settings-phone"}
                        type={"tel"}
                        autocomplete={"tel"}
                        value={phoneDraft.get()}
                        onInput={(e) => phoneDraft.set(e.currentTarget.value)}
                      />
                    </Field>
                  </div>
                </SettingsCard>
                <SaveBar dirty={profileDirty()} onDiscard={discardProfile} />
              </form>
            </Match>
            <Match when={settingsPage.get() === "account"}>
              <div class={"flex flex-col gap-6 max-w-2xl"}>
                <form
                  class={"flex flex-col gap-3"}
                  // Own German validation message instead of the browser's (English) native popup.
                  novalidate
                  onSubmit={(e) => {
                    e.preventDefault()
                    saveAccount()
                  }}
                >
                  <SectionTitle>Konto</SectionTitle>
                  <SettingsCard>
                    <div class={"grid gap-4"}>
                      <Field label={"Benutzername"} for={"settings-username"}>
                        <Input
                          id={"settings-username"}
                          autocomplete={"username"}
                          value={usernameDraft.get()}
                          onInput={(e) => usernameDraft.set(e.currentTarget.value)}
                        />
                      </Field>
                      <Field label={"E-Mail-Adresse"} for={"settings-email"}>
                        <Input
                          id={"settings-email"}
                          type={"email"}
                          autocomplete={"email"}
                          value={emailDraft.get()}
                          onInput={(e) => emailDraft.set(e.currentTarget.value)}
                        />
                        <Show
                          when={pendingEmail.get()}
                          fallback={
                            <span class={"text-xs font-normal text-neutral-500 dark:text-neutral-400"}>
                              Änderungen werden erst nach Bestätigung per E-Mail wirksam.
                            </span>
                          }
                        >
                          {(pending) => (
                            <div
                              class={
                                "flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-normal text-amber-700 dark:text-amber-400"
                              }
                            >
                              <span>
                                Bestätigung ausstehend: Wir haben einen Link an <strong>{pending()}</strong> gesendet.
                              </span>
                              <button
                                type={"button"}
                                class={"underline cursor-pointer"}
                                onClick={() =>
                                  toastAdd({ title: `Link erneut an ${pending()} gesendet`, duration: 3000 })
                                }
                              >
                                Erneut senden
                              </button>
                              <button type={"button"} class={"underline cursor-pointer"} onClick={confirmEmail}>
                                Bestätigen (Demo)
                              </button>
                              <button
                                type={"button"}
                                class={"underline cursor-pointer"}
                                onClick={() => pendingEmail.set(undefined)}
                              >
                                Abbrechen
                              </button>
                            </div>
                          )}
                        </Show>
                      </Field>
                    </div>
                  </SettingsCard>
                  <SaveBar dirty={accountDirty()} onDiscard={discardAccount} />
                </form>
                <div class={"flex flex-col gap-3"}>
                  <SectionTitle>Sicherheit</SectionTitle>
                  <SettingsCard>
                    <SettingsRow
                      icon={mdiLockReset}
                      title={"Passwort"}
                      description={`Zuletzt geändert: ${passwordChangedAt.get()}`}
                      action={
                        <Show when={!passwordFormOpen.get()}>
                          <Button variant={"outline"} class={"text-sm"} onClick={() => passwordFormOpen.set(true)}>
                            Passwort ändern
                          </Button>
                        </Show>
                      }
                    />
                    <Show when={passwordFormOpen.get()}>
                      <form
                        class={"grid gap-4 pt-2 pb-4 border-b border-neutral-200 dark:border-white/10"}
                        onSubmit={(e) => {
                          e.preventDefault()
                          changePassword()
                        }}
                      >
                        <Field label={"Aktuelles Passwort"} for={"settings-password-current"}>
                          <Input
                            id={"settings-password-current"}
                            type={"password"}
                            autocomplete={"current-password"}
                            value={passwordCurrent.get()}
                            onInput={(e) => passwordCurrent.set(e.currentTarget.value)}
                          />
                        </Field>
                        <div class={"grid gap-4 sm:grid-cols-2"}>
                          <Field label={"Neues Passwort"} for={"settings-password-new"}>
                            <Input
                              id={"settings-password-new"}
                              type={"password"}
                              autocomplete={"new-password"}
                              value={passwordNew.get()}
                              onInput={(e) => passwordNew.set(e.currentTarget.value)}
                            />
                          </Field>
                          <Field label={"Neues Passwort bestätigen"} for={"settings-password-confirm"}>
                            <Input
                              id={"settings-password-confirm"}
                              type={"password"}
                              autocomplete={"new-password"}
                              value={passwordConfirm.get()}
                              onInput={(e) => passwordConfirm.set(e.currentTarget.value)}
                            />
                          </Field>
                        </div>
                        <Show
                          when={passwordError.get()}
                          fallback={
                            <span class={"text-xs text-neutral-500 dark:text-neutral-400"}>Mindestens 8 Zeichen.</span>
                          }
                        >
                          <span role={"alert"} class={"text-xs text-red-600 dark:text-red-400"}>
                            {passwordError.get()}
                          </span>
                        </Show>
                        <div class={"flex justify-end gap-2"}>
                          <Button variant={"ghost"} class={"text-sm"} onClick={closePasswordForm}>
                            Abbrechen
                          </Button>
                          <Button type={"submit"} variant={"contrast"} class={"text-sm"}>
                            Passwort aktualisieren
                          </Button>
                        </div>
                      </form>
                    </Show>
                    <SettingsRow
                      icon={mdiShieldAccountOutline}
                      title={"Zwei-Faktor-Authentifizierung"}
                      description={
                        twoFactor.get()
                          ? "Aktiv – Code per Authenticator-App"
                          : "Nicht aktiv – empfohlen für mehr Sicherheit"
                      }
                      action={
                        <Button
                          variant={"outline"}
                          class={"text-sm"}
                          onClick={() => {
                            twoFactor.set(!twoFactor.get())
                            toastAdd({
                              title: twoFactor.get() ? "2FA aktiviert" : "2FA deaktiviert",
                              duration: 3000,
                            })
                          }}
                        >
                          {twoFactor.get() ? "Deaktivieren" : "Aktivieren"}
                        </Button>
                      }
                    />
                  </SettingsCard>
                </div>
                <div class={"flex flex-col gap-3"}>
                  <SectionTitle>Aktive Sitzungen</SectionTitle>
                  <SettingsCard>
                    <For each={sessions.get()}>
                      {(session) => (
                        <SettingsRow
                          icon={session.icon}
                          title={session.device}
                          description={session.current ? `${session.location} · Dieses Gerät` : session.location}
                          action={
                            <Show when={!session.current}>
                              <Button variant={"outlineRed"} class={"text-sm"} onClick={() => endSession(session.id)}>
                                Abmelden
                              </Button>
                            </Show>
                          }
                        />
                      )}
                    </For>
                  </SettingsCard>
                  <p class={"text-xs text-neutral-500 dark:text-neutral-400"}>Mitglied seit März 2024</p>
                </div>
              </div>
            </Match>
            <Match when={settingsPage.get() === "appearance"}>
              <ModernSettingsPanel class={"max-w-2xl"} sections={sections} />
            </Match>
          </Switch>
        </Show>
      </main>
    </div>
  )
}

function SettingsCard(p: { children: JSXElement }) {
  return (
    <div
      class={
        "p-4 rounded-2xl border border-neutral-200/80 bg-white/70 backdrop-blur-xl dark:border-white/[0.08] dark:bg-white/[0.04]"
      }
    >
      {p.children}
    </div>
  )
}

/** Save/discard actions for a settings form; sticky so they stay reachable on long forms. */
function SaveBar(p: { dirty: boolean; onDiscard: () => void }) {
  return (
    <div
      class={
        "sticky bottom-0 -mx-1 px-1 py-3 flex items-center justify-end gap-3 backdrop-blur-xl border-t border-transparent"
      }
    >
      <span class={"mr-auto text-xs text-neutral-500 dark:text-neutral-400"} aria-live={"polite"}>
        {p.dirty ? "Ungespeicherte Änderungen" : "Alle Änderungen gespeichert"}
      </span>
      <Button variant={"ghost"} class={"text-sm"} disabled={!p.dirty} onClick={() => p.onDiscard()}>
        Verwerfen
      </Button>
      <Button type={"submit"} variant={"contrast"} class={"text-sm"} disabled={!p.dirty}>
        Speichern
      </Button>
    </div>
  )
}

function SectionTitle(p: { children: JSXElement }) {
  return <h2 class={"text-sm font-semibold text-neutral-500 dark:text-neutral-400"}>{p.children}</h2>
}

function SettingsRow(p: { icon: string; title: string; description: string; action?: JSXElement }) {
  return (
    <div class={"flex items-center gap-3 py-3 border-b border-neutral-200 dark:border-white/10 last:border-b-0"}>
      <Icon path={p.icon} class={"size-5 text-neutral-500 dark:text-neutral-400"} />
      <div class={"flex flex-col min-w-0"}>
        <span class={"text-sm font-medium"}>{p.title}</span>
        <span class={"text-xs text-neutral-500 dark:text-neutral-400"}>{p.description}</span>
      </div>
      <div class={"ml-auto shrink-0"}>{p.action}</div>
    </div>
  )
}

function Field(p: { label: string; for: string; class?: string; children: JSXElement }) {
  return (
    <div class={`flex flex-col gap-1.5 text-sm font-medium ${p.class ?? ""}`}>
      <label for={p.for}>{p.label}</label>
      {p.children}
    </div>
  )
}
