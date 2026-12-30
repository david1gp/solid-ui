import { renderToString } from "@solidjs/web"
import { ButtonIcon } from "#ui/interactive/button/ButtonIcon.jsx"
import { ButtonIconOnly } from "#ui/interactive/button/ButtonIconOnly.jsx"
import { LinkButtonExternal } from "#ui/interactive/link/LinkButton.jsx"
import { LinkButtonIconOnlyExternal } from "#ui/interactive/link/LinkButtonIconOnly.jsx"
import { SidebarToggle } from "#ui/interactive/sidebar/SidebarToggle.jsx"

const closed = { get: () => false, set: () => {} }

/** Server renders every component with icons and a nested component and counts how often that one is created. */
export function childrenReadOnceRender(): Record<string, number> {
  const counts: Record<string, number> = {}
  const nested = (name: string) => {
    const Nested = () => {
      counts[name] = (counts[name] ?? 0) + 1
      return <b>nested</b>
    }
    return <Nested />
  }
  renderToString(() => (
    <>
      <LinkButtonExternal href="/x" icon="M0" iconRight="M0">
        {nested("LinkButton")}
      </LinkButtonExternal>
      <LinkButtonIconOnlyExternal href="/x" icon="M0" iconRight="M0">
        {nested("LinkButtonIconOnly")}
      </LinkButtonIconOnlyExternal>
      <ButtonIcon icon="M0" iconRight="M0">
        {nested("ButtonIcon")}
      </ButtonIcon>
      <ButtonIconOnly title="t" icon="M0">
        {nested("ButtonIconOnly")}
      </ButtonIconOnly>
      <SidebarToggle isMobile={closed} openMobile={closed} openDesktop={closed}>
        {nested("SidebarToggle")}
      </SidebarToggle>
    </>
  ))
  return counts
}
