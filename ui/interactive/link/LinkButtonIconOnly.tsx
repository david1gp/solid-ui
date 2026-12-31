import { createLink } from "@tanstack/solid-router"
import { children, omit } from "solid-js"
import { buttonCvaIconOnly } from "#ui/interactive/button/buttonCva.js"
import { buttonIconCva } from "#ui/interactive/button/buttonIconCva.js"
import { classesButtonClickAnimation } from "#ui/interactive/button/classesButtonClickAnimation.js"
import type { ButtonAnchorProps } from "#ui/interactive/link/LinkButtonProps.jsx"
import { Icon } from "#ui/static/icon/Icon.jsx"
import { isLoading } from "#ui/utils/MayHaveIsLoading.js"

function ButtonIconOnlyAnchor(p: ButtonAnchorProps) {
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
        buttonCvaIconOnly(
          p.variant,
          isLoading({ isLoading: p.isLoading }),
          false,
          classesButtonClickAnimation,
          "break-all",
          typeof p.class === "string" ? p.class : undefined,
        ),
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

export const LinkButtonIconOnlyInternal = createLink(ButtonIconOnlyAnchor)

export function LinkButtonIconOnlyExternal(p: ButtonAnchorProps & { href: string }) {
  return <ButtonIconOnlyAnchor {...p} />
}
