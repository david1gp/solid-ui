import { onSettled } from "solid-js"
import { themeInit, themeSet, themeSignal } from "#ui/interactive/theme/themeSignal.js"
import { themeVariant } from "#ui/interactive/theme/themeVariant.js"
import { createSignalObject } from "#ui/utils/createSignalObject.js"

export function navbarHeaderModernThemeSwitchStateCreate() {
  const osDark = createSignalObject(false)
  const ready = createSignalObject(false)
  onSettled(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)")
    const update = () => osDark.set(media.matches)
    update()
    media.addEventListener("change", update)
    themeInit()
    ready.set(true)
    return () => media.removeEventListener("change", update)
  })
  const isDark = () =>
    themeSignal.get() === themeVariant.dark || (themeSignal.get() === themeVariant.os && osDark.get())
  return {
    ready: ready.get,
    isDark,
    toggle: () => themeSet(isDark() ? themeVariant.light : themeVariant.dark, true),
  }
}
