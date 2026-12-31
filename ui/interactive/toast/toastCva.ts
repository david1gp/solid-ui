import { cn } from "cn"
import { type ToastVariant, toastVariant } from "#ui/interactive/toast/toastVariant.js"
import { classArr } from "#ui/utils/classArr.js"

const baseClasses = classArr("rounded-lg shadow-lg", "p-4")

const variantClasses = {
  filled: classArr(
    "dark:text-neutral-100",
    "bg-white dark:bg-background",
    "hover:bg-slate-50 dark:hover:bg-neutral-900",
    "border border-slate-200 dark:border-neutral-700",
  ),
  subtle: classArr("text-slate-900 dark:text-neutral-100", "bg-slate-100 hover:bg-slate-200 dark:bg-neutral-700"),
  default: classArr(
    "text-white dark:text-neutral-100",
    "bg-slate-900 dark:bg-neutral-800",
    "hover:bg-slate-700 dark:hover:bg-neutral-700",
    "border border-transparent dark:border-neutral-700",
  ),
  primary: "bg-indigo-500 text-white hover:bg-indigo-700 dark:bg-neutral-800 dark:border-neutral-700",
  success: "bg-green-500 text-white border-green-500",
  error: "bg-red-600 text-white border-red-600 dark:border-red-600",
  info: "bg-sky-500 text-white border-sky-500",
  warning: "bg-yellow-500 text-white border-yellow-500",
} as const satisfies Record<ToastVariant, string>

const defaultVariant = toastVariant.default

export function toastCva(
  variant: ToastVariant | null = defaultVariant,
  ...customClasses: (string | boolean | undefined | null | 0)[]
) {
  return cn(baseClasses, variantClasses[variant ?? defaultVariant], customClasses)
}
