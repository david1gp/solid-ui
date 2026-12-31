import { cn } from "cn"

export const classesDialogContent = [
  "z-50",
  "fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
  "max-h-[95vh]",
  "overflow-auto",
  "p-6",
  "bg-white dark:bg-neutral-900",
  "border border-gray-200 dark:border-neutral-700",
  "rounded-lg shadow-lg",
  "data-open:animate-in data-open:fade-in-50% data-open:zoom-in-95% data-closed:animate-out data-closed:fade-out-50% data-closed:zoom-out-95%",
]

export const classesDialogOverlay = [
  "fixed inset-0",
  "z-40",
  "bg-black/50",
  "data-open:animate-in data-open:fade-in-50% data-closed:animate-out data-closed:fade-out-50%",
]

export function classesDialogContentMerge(innerClass?: string) {
  return cn(classesDialogContent, innerClass)
}

export function classesDialogOverlayMerge(innerClass?: string) {
  return cn(classesDialogOverlay, innerClass)
}
