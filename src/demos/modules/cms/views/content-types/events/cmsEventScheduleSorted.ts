import type { CmsEventScheduleEntry } from "./CmsEventScheduleEntry.js"

export function cmsEventScheduleSorted<T extends Pick<CmsEventScheduleEntry, "date" | "time">>(schedule: readonly T[]) {
  return [...schedule].sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
}
