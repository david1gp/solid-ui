import { classesDisabledModifier } from "#ui/classes/classesDisabledModifier.js"
import { classesInputSurface } from "#ui/input/input/classesInputSurface.js"
import { classArr } from "#ui/utils/classArr.js"

export const classesInput = classArr(
  "inline-flex",
  "w-full",
  classesInputSurface,
  "border",
  "rounded-md",
  "px-3 py-2",
  "placeholder:text-muted-foreground",
  "file:border-0 file:bg-transparent file:font-medium",
  "focus-visible:ring-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
  "dark:focus-visible:ring-offset-0",
  classesDisabledModifier,
)
