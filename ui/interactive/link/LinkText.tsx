import { createLink } from "@tanstack/solid-router"
import { cn } from "cn"
import { omit } from "solid-js"
import { classesTextLink } from "#ui/classes/classesTextLink.js"
import type { LinkTextProps } from "#ui/interactive/link/LinkTextProps.jsx"

/** Shared styled inline text-link anchor. */
function TextAnchor(p: LinkTextProps) {
  const rest = omit(p, "class", "children")
  return (
    <a
      class={cn(
        classesTextLink,
        "no-underline hover:underline", // underline
        "wrap-break-word", // wrap at word boundaries; break long tokens (URLs) only when they would overflow
        p.class,
      )}
      {...rest}
    >
      {p.children}
    </a>
  )
}

/** Internal text link — typed `to`, client-side nav + preload. Needs a RouterProvider. */
export const LinkTextInternal = createLink(TextAnchor)

/** External text link — plain `<a>` for external/runtime/`mailto:`/`#hash` URLs. */
export function LinkTextExternal(p: LinkTextProps & { href: string }) {
  return <TextAnchor {...p} />
}
