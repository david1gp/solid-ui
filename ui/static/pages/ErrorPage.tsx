import { mdiAlertBoxOutline } from "@adaptive-ds/mdi/mdiAlertBoxOutline.js"
import { cn } from "cn"
import { Icon } from "#ui/static/icon/Icon.jsx"
import type { HasTitle } from "#ui/utils/HasTitle.js"
import type { MayHaveChildren } from "#ui/utils/MayHaveChildren.js"
import type { MayHaveClass } from "#ui/utils/MayHaveClass.js"
import type { MayHaveIcon } from "#ui/utils/MayHaveIcon.js"
import type { MayHaveSubtitle } from "#ui/utils/MayHaveSubtitle.js"

export interface ErrorPageProps extends HasTitle, MayHaveSubtitle, MayHaveIcon, MayHaveClass, MayHaveChildren {}

export function ErrorPage(p: ErrorPageProps) {
  return (
    <div class={cn("flex flex-row items-center justify-center", "my-25", p.class)}>
      <div class={cn("max-w-md w-full", "bg-white dark:bg-neutral-800", "rounded-lg shadow-md", "p-8 text-center")}>
        <Icon path={p.icon ?? mdiAlertBoxOutline} class={cn("w-16 h-16 mx-auto", "fill-red-500", p.iconClass)} />
        <h1 class={cn("text-2xl font-bold", "text-gray-800 dark:text-white", "mt-4", p.titleClass)}>{p.title}</h1>
        {p.subtitle && <p class={cn("text-gray-600 dark:text-neutral-300", "mt-2", p.subtitleClass)}>{p.subtitle}</p>}
        {p.children}
      </div>
    </div>
  )
}
