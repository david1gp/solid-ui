import { useLocation } from "@tanstack/solid-router"
import { createEffect, Show } from "solid-js"
import { pathDemosGet } from "#ui/demo_pages/pathDemos.js"
import { Toaster } from "#ui/interactive/toast/Toaster.jsx"
import { TailwindIndicator } from "#ui/static/dev/TailwindIndicator.jsx"
import { layoutWrapperDemoIndicatorHidden } from "#ui/static/layout/layoutWrapperDemoIndicatorHidden.js"
import type { MayHaveChildren } from "#ui/utils/MayHaveChildren.js"
import type { MayHaveTitle } from "#ui/utils/MayHaveTitle.js"

export interface LayoutWrapperDemoProps extends MayHaveChildren, MayHaveTitle {}

/** Demo layout wrapper with toaster and Tailwind indicator (hidden on the demo base path and `?shot` screenshot runs). */
export function LayoutWrapperDemo(p: LayoutWrapperDemoProps) {
  createEffect(
    () => p.title,
    (title) => {
      if (title) document.title = title
    },
  )
  const location = useLocation()
  const indicatorHidden = () =>
    layoutWrapperDemoIndicatorHidden(location().pathname, location().search as Record<string, unknown>, pathDemosGet())
  return (
    <>
      {p.children}
      <Show when={!indicatorHidden()}>
        <TailwindIndicator />
      </Show>
      <Toaster />
    </>
  )
}
