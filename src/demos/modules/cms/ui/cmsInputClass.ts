import { classesInputSurface } from "#ui/input/input/classesInputSurface.js"
import { classArr } from "#ui/utils/classArr.js"

export const cmsInputClass = classArr(
  "cms-control rounded-lg border px-2 py-1.5 text-sm",
  classesInputSurface,
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dashboard-accent)]",
  "dark:text-neutral-100",
  "disabled:opacity-50",
)
