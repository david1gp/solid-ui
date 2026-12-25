import { For } from "solid-js"
import { Badge } from "#ui/static/badge/Badge.jsx"
import { type BadgeVariant, badgeVariant } from "#ui/static/badge/badgeCva.jsx"

export function DemoBadges() {
  const variants = Object.values(badgeVariant)
  return (
    <div class="mx-auto max-w-3xl p-4 py-6">
      <h2 class="text-2xl font-bold mb-4">Badge Variants</h2>
      <div class="flex flex-wrap gap-4">
        <For each={variants}>{(variant) => <Badge variant={variant as BadgeVariant}>{variant}</Badge>}</For>
      </div>
    </div>
  )
}
