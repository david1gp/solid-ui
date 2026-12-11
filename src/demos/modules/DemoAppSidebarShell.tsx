import { type Element as JSXElement, Show } from "solid-js"
import { AppSettingsNav } from "#ui/modules/app_sidebar/AppSettingsNav.jsx"
import { AppSettingsPanel } from "#ui/modules/app_sidebar/AppSettingsPanel.jsx"
import { AppSettingsSidebar } from "#ui/modules/app_sidebar/AppSettingsSidebar.jsx"
import { AppShell } from "#ui/modules/app_sidebar/AppShell.jsx"
import { AppSidebarCssAvatar } from "#ui/modules/app_sidebar/AppSidebarCssAvatar.jsx"
import { AppSidebarCssBanner } from "#ui/modules/app_sidebar/AppSidebarCssBanner.jsx"
import { appFontScaleStyle } from "#ui/modules/app_sidebar/appFontScaleStyle.js"
import { DemoAppSidebarContent } from "./DemoAppSidebarContent.jsx"
import type { demoAppSidebarStateCreate } from "./demoAppSidebarStateCreate.js"
import "./DemoAppSidebarTokens.css"

/**
 * Full app sidebar demo on AppShell: sidebar, settings overlay, settings nav and page content.
 * Sidebar Simple and Sidebar Modern share it and only pass their look (classes, logo, backdrop).
 * Spacing and radii come from the design tokens in DemoAppSidebarTokens.css (`.app-sidebar-tokens`).
 */
export function DemoAppSidebarShell(p: {
  state: ReturnType<typeof demoAppSidebarStateCreate>
  class: string
  persistKey: string
  logo: JSXElement
  brand: JSXElement
  backdrop: JSXElement
  /** Class for the menus and flyouts the sidebar portals out of the shell. */
  popoverClass?: string
  cardClass: string
  saveBarClass?: string
  placeholderClass?: string
}) {
  const state = p.state
  return (
    <AppShell
      class={`app-sidebar-tokens ${p.class}`}
      style={appFontScaleStyle(state.fontScale())}
      settingsOpen={state.settingsOpen}
      persistKey={p.persistKey}
      routing={"hash"}
      active={state.active()}
      onChange={state.setActive}
      areas={state.areas}
      activeArea={state.activeArea()}
      onAreaChange={state.changeArea}
      groups={state.navigationGroups()}
      bottomNav={state.bottomNav()}
      labels={{
        search: "Suche öffnen",
        menu: "Menü öffnen",
        close: "Menü schließen",
        navigation: "Hauptnavigation",
        more: "Mehr",
      }}
      logo={p.logo}
      brand={p.brand}
      backdrop={p.backdrop}
      sidebarProps={{
        addGroup: state.adminArea() ? undefined : { label: "Neue Kategorie", onAdd: () => state.addCategory() },
        accentColor: state.accentColor(),
        // Portaled menus and flyouts need the tokens too.
        popoverClass: p.popoverClass ? `app-sidebar-tokens ${p.popoverClass}` : "app-sidebar-tokens",
        userName: state.fullName(),
        userInitials: state.initials(),
        userAvatar: <AppSidebarCssAvatar />,
        onUserClick: () => state.settingsOpen.set(!state.settingsOpen.get()),
      }}
      sidebarExtra={
        <AppSettingsSidebar open={state.settingsOpen} title={state.settingsLabel} class={"app-shell-settings"}>
          <AppSettingsPanel
            name={state.fullName()}
            email={state.email()}
            userAvatar={<AppSidebarCssAvatar />}
            banner={<AppSidebarCssBanner accentColor={state.accentColor()} />}
            sections={state.sections}
            logoutLabel={"Abmelden"}
            logoutPlacement={"bottom"}
          />
        </AppSettingsSidebar>
      }
      navigationExtra={
        <Show when={state.active() === state.settingsPageKey}>
          <AppSettingsNav
            class={"app-shell-settings-nav"}
            title={state.settingsLabel}
            name={state.fullName()}
            email={state.email()}
            userAvatar={<AppSidebarCssAvatar />}
            accentColor={state.accentColor()}
            items={state.settingsNavItems}
            logoutLabel={"Abmelden"}
          />
        </Show>
      }
    >
      <DemoAppSidebarContent
        state={state}
        cardClass={p.cardClass}
        saveBarClass={p.saveBarClass}
        placeholderClass={p.placeholderClass}
      />
    </AppShell>
  )
}
