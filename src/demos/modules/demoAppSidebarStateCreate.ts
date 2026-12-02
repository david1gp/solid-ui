import { mdiAccount } from "@adaptive-ds/mdi/mdiAccount.js"
import { mdiAccountCogOutline } from "@adaptive-ds/mdi/mdiAccountCogOutline.js"
import { mdiAccountGroup } from "@adaptive-ds/mdi/mdiAccountGroup.js"
import { mdiBrightnessAuto } from "@adaptive-ds/mdi/mdiBrightnessAuto.js"
import { mdiCardAccountDetailsOutline } from "@adaptive-ds/mdi/mdiCardAccountDetailsOutline.js"
import { mdiCellphone } from "@adaptive-ds/mdi/mdiCellphone.js"
import { mdiClipboardTextOutline } from "@adaptive-ds/mdi/mdiClipboardTextOutline.js"
import { mdiCogOutline } from "@adaptive-ds/mdi/mdiCogOutline.js"
import { mdiFileDocumentOutline } from "@adaptive-ds/mdi/mdiFileDocumentOutline.js"
import { mdiFolderMultipleOutline } from "@adaptive-ds/mdi/mdiFolderMultipleOutline.js"
import { mdiFolderOutline } from "@adaptive-ds/mdi/mdiFolderOutline.js"
import { mdiFormatSize } from "@adaptive-ds/mdi/mdiFormatSize.js"
import { mdiLaptop } from "@adaptive-ds/mdi/mdiLaptop.js"
import { mdiPaletteOutline } from "@adaptive-ds/mdi/mdiPaletteOutline.js"
import { mdiPaletteSwatchOutline } from "@adaptive-ds/mdi/mdiPaletteSwatchOutline.js"
import { mdiShieldAccount } from "@adaptive-ds/mdi/mdiShieldAccount.js"
import { mdiTextBoxOutline } from "@adaptive-ds/mdi/mdiTextBoxOutline.js"
import { mdiWeatherNight } from "@adaptive-ds/mdi/mdiWeatherNight.js"
import { mdiWeb } from "@adaptive-ds/mdi/mdiWeb.js"
import { mdiWhiteBalanceSunny } from "@adaptive-ds/mdi/mdiWhiteBalanceSunny.js"
import { onSettled } from "solid-js"
import { themeInit, themeSet, themeSignal } from "#ui/interactive/theme/themeSignal.js"
import { themeVariant } from "#ui/interactive/theme/themeVariant.js"
import { toastAdd } from "#ui/interactive/toast/toastAdd.js"
import type { AppSidebarUserMenuSection } from "#ui/modules/app_sidebar/AppSidebarUserMenu.jsx"
import { createSignalObject } from "#ui/utils/createSignalObject.js"
import { DemoAppSidebarFontPreview } from "./DemoAppSidebarFontPreview.jsx"
import { demoAppSidebarAdminGroups } from "./demoAppSidebarAdminGroups.js"
import {
  type DemoAppSidebarCategory,
  type DemoAppSidebarProject,
  demoAppSidebarGroupsCreate,
} from "./demoAppSidebarGroupsCreate.js"
import { demoAppSidebarUndoToast } from "./demoAppSidebarUndoToast.jsx"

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

/**
 * State of the app sidebar demos (Sidebar Simple and Sidebar Modern): navigation, areas, projects and
 * categories with undo, and the settings pages (profile, account & security, appearance). Both demos render
 * the same state; they only differ in their look.
 */
export function demoAppSidebarStateCreate(p: { accentColor: string }) {
  // Fullscreen demo has no nav ThemeButton, so load the stored theme here for the tiles' selection.
  onSettled(themeInit)
  const settingsOpen = createSignalObject(false)
  const accentColor = createSignalObject(p.accentColor)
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
  const toggleTwoFactor = () => {
    // Signal writes apply on the next flush; compute the new value instead of reading it back.
    const enabled = !twoFactor.get()
    twoFactor.set(enabled)
    toastAdd({ title: enabled ? "2FA aktiviert" : "2FA deaktiviert", duration: 3000 })
  }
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
  const projects = createSignalObject<DemoAppSidebarProject[]>(
    [1, 2, 3, 4, 5].map((n) => ({ id: `project-${n}`, label: `Projekt ${n}`, categoryId: "projects" })),
  )
  const categories = createSignalObject<DemoAppSidebarCategory[]>([{ id: "projects", label: "Projekte" }])
  const newCategoryId = createSignalObject<string | undefined>(undefined)
  let nextCategory = 1
  const newProjectId = createSignalObject<string | undefined>(undefined)
  const projectById = (id: string) => projects.get().find((project) => project.id === id)
  const renameProject = (id: string, label: string) =>
    projects.set(projects.get().map((project) => (project.id === id ? { ...project, label } : project)))
  const sections: AppSidebarUserMenuSection[] = [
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
          return DemoAppSidebarFontPreview({ size: f.preview })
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
  const activeArea = createSignalObject("kunde")
  const areas = [
    { id: "kunde", label: "Kunde", icon: mdiAccount },
    { id: "admin", label: "Admin", icon: mdiShieldAccount },
  ]
  const activeSignal = createSignalObject(entries[0]!.label)
  const active = activeSignal.get
  const setActive = activeSignal.set
  const adminLabel = (id: string) => demoAppSidebarAdminGroups[0]?.items.find((item) => item.id === id)?.label
  const undoToast = demoAppSidebarUndoToast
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
  const groups = demoAppSidebarGroupsCreate({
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
  const adminArea = () => activeArea.get() === "admin"
  const changeArea = (area: string) => {
    if (area === activeArea.get()) return
    activeArea.set(area)
    settingsOpen.set(false)
    setActive(area === "admin" ? "users" : entries[0]!.label)
  }
  const navigationGroups = () =>
    adminArea()
      ? demoAppSidebarAdminGroups.map((group) => ({
          ...group,
          items: group.items.map((item) => ({
            ...item,
            onClick: () => {
              settingsOpen.set(false)
              setActive(item.id ?? item.label)
            },
          })),
        }))
      : groups()
  const bottomNav = () =>
    adminArea() ? ["users", "roles", "audit-log", "system-settings"] : entries.slice(0, 4).map((entry) => entry.label)
  const pageTitle = () => projectById(active())?.label ?? adminLabel(active()) ?? active()
  const placeholderText = () =>
    projectById(active())
      ? `Platzhalter für ${projectById(active())?.label}. Doppelklick oder F2 in der Sidebar zum Umbenennen.`
      : `Noch keine ${adminLabel(active()) ?? active()} vorhanden.`
  const settingsNavItems = settingsPages.map((page) => ({
    icon: page.icon,
    label: page.label,
    get isActive() {
      return settingsPage.get() === page.id
    },
    onClick: () => settingsPage.set(page.id),
  }))
  return {
    settingsLabel,
    settingsPageKey,
    settingsOpen,
    accentColor: accentColor.get,
    fontScale: fontScale.get,
    sections,
    areas,
    activeArea: activeArea.get,
    changeArea,
    adminArea,
    active,
    setActive,
    navigationGroups,
    bottomNav,
    addCategory,
    fullName,
    initials,
    email: email.get,
    pageTitle,
    placeholderText,
    settingsPage: settingsPage.get,
    settingsPageLabel,
    settingsNavItems,
    profile: {
      firstNameDraft,
      lastNameDraft,
      phoneDraft,
      dirty: profileDirty,
      discard: discardProfile,
      save: saveProfile,
    },
    account: {
      usernameDraft,
      emailDraft,
      pendingEmail,
      dirty: accountDirty,
      discard: discardAccount,
      save: saveAccount,
      confirmEmail,
    },
    password: {
      formOpen: passwordFormOpen,
      current: passwordCurrent,
      next: passwordNew,
      confirm: passwordConfirm,
      error: passwordError.get,
      changedAt: passwordChangedAt.get,
      close: closePasswordForm,
      change: changePassword,
    },
    twoFactor: twoFactor.get,
    toggleTwoFactor,
    sessions: sessions.get,
    endSession,
  }
}
