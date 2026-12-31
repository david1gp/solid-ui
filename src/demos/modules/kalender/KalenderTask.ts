export type KalenderTask = {
  id: string
  color: string
  name: string
  colorManual?: boolean
  title: string
  allDay: boolean
  start: string
  end: string
  meta: string
  people: string[]
}
