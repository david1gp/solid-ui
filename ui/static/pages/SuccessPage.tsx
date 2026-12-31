import { mdiCheckCircleOutline } from "@adaptive-ds/mdi/mdiCheckCircleOutline.js"
import { cn } from "cn"
import { Show } from "solid-js"
import { Icon } from "#ui/static/icon/Icon.jsx"
import { classesPageWrapper } from "#ui/static/page/classesPageWrapper.js"
import { classArr } from "#ui/utils/classArr.js"
import type { MayHaveChildren } from "#ui/utils/MayHaveChildren.js"
import type { MayHaveClass } from "#ui/utils/MayHaveClass.js"
import type { MayHaveInnerClass } from "#ui/utils/MayHaveInnerClass.js"

export interface SuccessPageProps extends MayHaveClass, MayHaveInnerClass, MayHaveChildren {
  title: string
  subtitle?: string
  icon?: string
  iconClass?: string
  titleClass?: string
  subtitleClass?: string
}

const classesPageWrapperInner = classArr(
  "max-w-md w-full",
  "bg-white dark:bg-neutral-800",
  "rounded-lg shadow-md",
  "p-8",
)

export function SuccessPage(p: SuccessPageProps) {
  return (
    <div class={cn(classesPageWrapper, p.class)}>
      <div class={cn(classesPageWrapperInner, p.innerClass)}>
        <Show when={p.icon}>
          <Icon
            path={p.icon ?? mdiCheckCircleOutline}
            class={cn("w-16 h-16", "mx-auto", "fill-green-500", p.iconClass)}
          />
        </Show>
        <h1 class={cn("text-2xl font-bold", "text-gray-800 dark:text-white", "mt-4", "text-center", p.titleClass)}>
          {p.title}
        </h1>
        <Show when={p.subtitle}>
          <p class={cn("text-gray-600 dark:text-neutral-300", "mt-2", "text-center", p.subtitleClass)}>{p.subtitle}</p>
        </Show>
        {p.children}
      </div>
    </div>
  )
}
