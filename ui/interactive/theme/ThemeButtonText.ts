import { ttt, ttt1 } from "#ui/i18n/ttt.js"

export type ThemeButtonText = {
  light: string
  dark: string
  os: string
  currentTheme: (theme: string) => string
  setTheme: (theme: string) => string
}

export const themeButtonTextDefault = {
  // getters: translated when read, not when this module happens to load (before the app set its lookup)
  get light() {
    return ttt("Light")
  },
  get dark() {
    return ttt("Dark")
  },
  get os() {
    return ttt("Operation system")
  },
  currentTheme: (theme: string) => ttt1("Current theme: [X]", theme),
  setTheme: (theme: string) => ttt1("Theme set: [X]", theme),
} as const satisfies ThemeButtonText
