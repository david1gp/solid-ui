import { classArr } from "#ui/utils/classArr.js"

export function AppSidebarAccentBar(p: { active: boolean; accentColor?: string }) {
  return (
    <span
      aria-hidden="true"
      style={p.accentColor ? { "background-color": p.accentColor } : undefined}
      class={classArr(
        "app-sidebar-accent-bar absolute -left-1.5 top-1/2 -translate-y-1/2 h-5 w-1 rounded-full",
        !p.accentColor && "bg-blue-600 dark:bg-blue-500",
        "transition-[transform,opacity,background-color] duration-200 ease-out motion-reduce:transition-none",
        p.active ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0",
      )}
    />
  )
}
