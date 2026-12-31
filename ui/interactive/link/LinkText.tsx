import { createLink } from "@tanstack/solid-router"
import { cn } from "cn"
import { omit } from "solid-js"
import { classesTextLink } from "#ui/classes/classesTextLink.js"
import type { LinkTextProps } from "#ui/interactive/link/LinkTextProps.jsx"

function TextAnchor(p: LinkTextProps) {
  const rest = omit(p, "class")
  return (
    // oxlint-disable-next-line jsx-a11y/anchor-has-content -- content arrives with `rest` (children or innerHTML)
    <a class={cn(classesTextLink, "no-underline hover:underline", "wrap-break-word", p.class)} {...rest} />
  )
}

export const LinkTextInternal = createLink(TextAnchor)

export function LinkTextExternal(p: LinkTextProps & { href: string }) {
  return <TextAnchor {...p} />
}
