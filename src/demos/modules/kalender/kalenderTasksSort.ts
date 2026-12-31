import type { KalenderTask } from "./KalenderTask.js"

export function kalenderTasksSort(tasks: KalenderTask[]) {
  return [...tasks].sort(
    (a, b) => Number(b.allDay) - Number(a.allDay) || a.start.localeCompare(b.start) || a.end.localeCompare(b.end),
  )
}
