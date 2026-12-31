import { cn } from "cn"
import { classesButtonClickAnimation } from "#ui/interactive/button/classesButtonClickAnimation.js"
import { classesButtonDisabled } from "#ui/interactive/button/classesButtonDisabled.js"
import { classArr } from "#ui/utils/classArr.js"

export type ButtonVariant = keyof typeof buttonVariant
export const buttonVariant = {
  none: "none",
  outline: "outline",
  ghost: "ghost",
  link: "link",
  filled: "filled",
  subtle: "subtle",
  contrast: "contrast",
  filledYellow: "filledYellow",
  filledAmber: "filledAmber",
  filledOrange: "filledOrange",
  filledRed: "filledRed",
  filledGreen: "filledGreen",
  filledSky: "filledSky",
  filledBlue: "filledBlue",
  filledIndigo: "filledIndigo",
  filledGreenGradient: "filledGreenGradient",
  filledYellowGradient: "filledYellowGradient",
  filledAmberGradient: "filledAmberGradient",
  filledOrangeGradient: "filledOrangeGradient",
  filledRedGradient: "filledRedGradient",
  filledSkyGradient: "filledSkyGradient",
  filledBlueGradient: "filledBlueGradient",
  filledBlueGreenGradient: "filledBlueGreenGradient",
  filledIndigoGradient: "filledIndigoGradient",
  outlineRed: "outlineRed",
} as const

export type ButtonCvaProps = {
  variant?: ButtonVariant
}

const baseClasses = classArr(
  "inline-flex",
  "py-2 px-3",
  "font-medium",
  "items-center justify-center",
  "rounded-md ring-offset-background",
  "focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
  "dark:ring-offset-neutral-900 dark:focus-visible:ring-white/60",
  "transition-colors",
  "group",
  "cursor-pointer",
)

const variantClasses = {
  none: "",
  outline: classArr(
    "bg-transparent dark:bg-transparent",
    "dark:text-neutral-100",
    "hover:bg-slate-100 dark:hover:bg-white/5",
    "border border-slate-200 dark:border-white/15",
  ),
  ghost: classArr(
    "dark:text-neutral-100 dark:hover:text-neutral-100",
    "bg-transparent dark:bg-transparent",
    "data-[state=open]:bg-transparent dark:data-[state=open]:bg-transparent",
    "hover:bg-slate-100 dark:hover:bg-white/10",
  ),
  link: classArr(
    "text-slate-900 dark:text-neutral-100",
    "underline-offset-4 hover:underline ",
    "bg-transparent dark:bg-transparent",
    "hover:bg-transparent dark:hover:bg-transparent",
  ),
  filled: classArr("dark:text-neutral-100", "bg-white dark:bg-white/10", "hover:bg-slate-50 dark:hover:bg-white/15"),
  subtle: classArr(
    "text-slate-900 dark:text-neutral-100",
    "bg-slate-100 dark:bg-neutral-700",
    "hover:bg-slate-200 dark:hover:bg-neutral-600",
  ),
  contrast: classArr(
    "text-white dark:text-neutral-900 dark:hover:text-neutral-900",
    "bg-slate-900 dark:bg-neutral-50",
    "hover:bg-slate-700 dark:hover:bg-neutral-300",
  ),
  filledYellow: classArr(
    "text-white",
    "bg-yellow-700 dark:bg-yellow-800 ",
    "hover:bg-yellow-800 dark:hover:bg-yellow-700",
    "focus:ring-yellow-400 dark:focus:ring-yellow-400",
  ),
  filledAmber: classArr(
    "text-white",
    "bg-amber-700 dark:bg-amber-800 ",
    "hover:bg-amber-800 dark:hover:bg-amber-700",
    "focus:ring-amber-400 dark:focus:ring-amber-400",
  ),
  filledOrange: classArr(
    "text-white",
    "bg-orange-700 dark:bg-orange-800 ",
    "hover:bg-orange-800 dark:hover:bg-orange-700",
    "focus:ring-orange-400 dark:focus:ring-orange-400",
  ),
  filledRed: classArr(
    "text-white",
    "bg-red-600 dark:bg-red-700",
    "hover:bg-red-700 dark:hover:bg-red-600",
    "focus:ring-red-400 dark:focus:ring-red-400",
  ),
  filledGreen: classArr(
    "text-white",
    "bg-green-700 hover:bg-green-800 dark:hover:bg-green-800",
    "focus:ring-green-400 dark:focus:ring-green-400",
  ),
  filledSky: classArr(
    "text-white",
    "bg-sky-700 hover:bg-sky-800 dark:hover:bg-sky-800",
    "focus:ring-sky-400 dark:focus:ring-sky-400",
  ),
  filledIndigo: classArr(
    "text-white",
    "bg-indigo-500 dark:bg-indigo-800 ",
    "hover:bg-indigo-700 dark:hover:bg-indigo-600",
    "focus:ring-indigo-400 dark:focus:ring-indigo-400",
  ),
  filledBlue: classArr(
    "text-white",
    "bg-blue-600 dark:bg-blue-800 ",
    "hover:bg-blue-700 dark:hover:bg-blue-600",
    "focus:ring-blue-400 dark:focus:ring-blue-400",
  ),
  filledGreenGradient: classArr(
    "text-white",
    "bg-gradient-to-r from-green-700 to-emerald-800",
    "hover:from-green-800 hover:to-emerald-900",
    "shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all",
    "focus:ring-emerald-400 dark:focus:ring-emerald-400",
  ),
  filledYellowGradient: classArr(
    "text-white",
    "bg-gradient-to-r from-yellow-700 to-yellow-800",
    "hover:from-yellow-800 hover:to-yellow-900",
    "shadow-lg shadow-yellow-500/25 hover:shadow-yellow-500/40 transition-all",
    "focus:ring-yellow-400 dark:focus:ring-yellow-400",
  ),
  filledAmberGradient: classArr(
    "text-white",
    "bg-gradient-to-r from-amber-700 to-amber-800",
    "hover:from-amber-800 hover:to-amber-900",
    "shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all",
    "focus:ring-amber-400 dark:focus:ring-amber-400",
  ),
  filledOrangeGradient: classArr(
    "text-white",
    "bg-gradient-to-r from-orange-700 to-orange-800",
    "hover:from-orange-800 hover:to-orange-900",
    "shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all",
    "focus:ring-orange-400 dark:focus:ring-orange-400",
  ),
  filledRedGradient: classArr(
    "text-white",
    "bg-gradient-to-r from-red-600 to-red-700",
    "hover:from-red-700 hover:to-red-800",
    "shadow-lg shadow-red-500/25 hover:shadow-red-500/40 transition-all",
    "focus:ring-red-400 dark:focus:ring-red-400",
  ),
  filledSkyGradient: classArr(
    "text-white",
    "bg-gradient-to-r from-sky-700 to-sky-800",
    "hover:from-sky-800 hover:to-sky-900",
    "shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 transition-all",
    "focus:ring-sky-400 dark:focus:ring-sky-400",
  ),
  filledBlueGradient: classArr(
    "text-white",
    "bg-gradient-to-r from-blue-600 to-blue-700",
    "hover:from-blue-700 hover:to-blue-800",
    "shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all",
    "focus:ring-blue-400 dark:focus:ring-blue-400",
  ),
  filledBlueGreenGradient: classArr(
    "text-white",
    "bg-gradient-to-r from-blue-600 to-emerald-700",
    "hover:from-blue-700 hover:to-emerald-800",
    "shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all",
    "focus:ring-blue-400 dark:focus:ring-blue-400",
  ),
  filledIndigoGradient: classArr(
    "text-white",
    "bg-gradient-to-r from-indigo-500 to-indigo-700",
    "hover:from-indigo-600 hover:to-indigo-800",
    "shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all",
    "focus:ring-indigo-400 dark:focus:ring-indigo-400",
  ),
  outlineRed: classArr(
    "text-red-700 dark:text-red-300",
    "border border-red-200 dark:border-red-400/40",
    "bg-transparent",
    "hover:bg-red-100 dark:hover:bg-red-500/10",
    "focus:ring-red-400 dark:focus:ring-red-400",
  ),
} as const satisfies Record<ButtonVariant, string>

export function buttonCva2(
  variant: ButtonVariant = buttonVariant.ghost,
  ...customClasses: (string | boolean | undefined | null | 0)[]
) {
  return cn(baseClasses, variantClasses[variant], customClasses)
}

export function buttonCvaIconOnly(
  // eslint-disable-next-line @typescript-eslint/default-param-last -- variant stays first for ergonomics; undefined falls through to buttonCva2's ghost default.
  variant: ButtonVariant = buttonVariant.ghost,
  isLoading: boolean | undefined,
  isDisabled: boolean | undefined,
  ...customClasses: (string | boolean | undefined | null | 0)[]
) {
  const classes = buttonCva2(
    variant,
    classesButtonClickAnimation,
    "rounded-full p-2.5",
    (isDisabled || isLoading) && classesButtonDisabled,
    ...customClasses,
  )
  return classes
}
