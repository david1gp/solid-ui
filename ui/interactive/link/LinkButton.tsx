import { createLink } from "@tanstack/solid-router"
import { children, omit } from "solid-js"
import { buttonCva2 } from "#ui/interactive/button/buttonCva.js"
import { buttonIconCva } from "#ui/interactive/button/buttonIconCva.js"
import type { ButtonAnchorProps } from "#ui/interactive/link/LinkButtonProps.jsx"
import { Icon } from "#ui/static/icon/Icon.jsx"

function ButtonAnchor(p: ButtonAnchorProps) {
  const rest = omit(
    p,
    "class",
    "variant",
    "newTab",
    "isLoading",
    "icon",
    "iconRight",
    "iconClass",
    "children",
    "target",
    "rel",
  )
  const resolved = children(() => p.children)
  return (
    <a
      class={[
        buttonCva2(p.variant, "break-all", typeof p.class === "string" ? p.class : undefined),
        typeof p.class === "string" ? undefined : p.class,
      ]}
      target={p.newTab ? "_blank" : p.target}
      rel={p.newTab ? "noopener noreferrer" : p.rel}
      {...rest}
    >
      {p.icon && <Icon path={p.icon} class={buttonIconCva(p.variant, resolved() && "mr-2", p.iconClass)} />}
      {resolved()}
      {p.iconRight && <Icon path={p.iconRight} class={buttonIconCva(p.variant, resolved() && "ml-2", p.iconClass)} />}
    </a>
  )
}

export const LinkButtonInternal = createLink(ButtonAnchor)

export function LinkButtonExternal(p: ButtonAnchorProps & { href: string }) {
  return <ButtonAnchor {...p} />
}
