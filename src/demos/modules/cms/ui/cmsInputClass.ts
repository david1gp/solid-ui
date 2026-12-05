import { classesInputSurface } from "#ui/input/input/classesInputSurface.js"
import { classArr } from "#ui/utils/classArr.js"

export const cmsInputClass = classArr(
  "cms-control rounded-lg border px-2 py-1.5 text-sm", // layout
  classesInputSurface, // opaque input surface
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dashboard-accent)]", // focus
  "dark:text-neutral-100", // text
  "disabled:opacity-50", // disabled
)
