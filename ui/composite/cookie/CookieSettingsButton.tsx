import { cn } from "cn"
import { type ConsentConfig, resolveConsentConfig } from "./consent/consentConfig.js"
import { openCookiePreferences } from "./consent/openCookiePreferences.js"
import { defaultCookieBannerLabels } from "./cookieBannerLabels.js"

export interface CookieSettingsButtonProps {
  class?: string
  children?: string
  consentConfig?: Partial<ConsentConfig>
}

export function CookieSettingsButton(p: CookieSettingsButtonProps) {
  return (
    <button
      type="button"
      onClick={() => openCookiePreferences(resolveConsentConfig(p.consentConfig))}
      class={cn(
        "cursor-pointer text-sm text-slate-500 transition-colors hover:text-slate-900 dark:text-neutral-400 dark:hover:text-neutral-100",
        p.class,
      )}
    >
      {p.children ?? defaultCookieBannerLabels.settingsButton}
    </button>
  )
}
