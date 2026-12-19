import { For, Show } from "solid-js"
import { CorvuPopover } from "#ui/interactive/popover/CorvuPopover.jsx"
import type { kalenderStateCreate } from "./kalenderStateCreate.js"

type State = ReturnType<typeof kalenderStateCreate>
type Cell = ReturnType<State["days"]>[number]

export function KalenderMonthMobileDay(props: { cell: Cell; state: State }) {
  return (
    <div
      class={`min-w-0 border-r border-t border-neutral-300 p-1 dark:border-black/60 ${props.cell.isToday ? "bg-violet-500/5" : ""}`}
    >
      <Show when={props.cell.day !== undefined}>
        <CorvuPopover
          variant="none"
          class="flex min-h-16 w-full min-w-0 flex-col items-start gap-1 text-left"
          aria-label={`${props.state.dateLabel(props.cell.day!)}: ${props.cell.tasks.length} Termine`}
          open={props.state.openDay() === props.cell.day}
          onOpenChange={(open) => props.state.setOpenDay(open ? props.cell.day : undefined)}
          buttonChildren={
            <>
              <span
                class={`rounded-sm px-1 text-xs ${props.cell.isToday ? "bg-violet-600 font-bold text-white" : "bg-neutral-200 text-neutral-600 dark:bg-[#33363b] dark:text-neutral-300"}`}
              >
                {props.cell.displayDay}
              </span>
              <Show when={props.cell.tasks.length > 0}>
                <span class="flex max-w-full items-center gap-1 text-xs text-neutral-500">
                  <span class="size-2 shrink-0 rounded-full" style={{ background: props.cell.tasks[0]?.color }} />
                  {props.cell.tasks.length}
                </span>
              </Show>
            </>
          }
          innerClass="w-56 max-w-full rounded-[0.25rem] border border-neutral-300 bg-white p-4 shadow-xl dark:border-neutral-700 dark:bg-[#25282c]"
        >
          <div class="text-xs font-semibold">{props.state.dateLabel(props.cell.day!)}</div>
          <Show
            when={props.cell.tasks.length > 0}
            fallback={<p class="mt-3 text-xs text-neutral-500">Keine Termine</p>}
          >
            <div class="mt-3 space-y-1">
              <For each={props.cell.tasks}>
                {(event) => (
                  <button
                    type="button"
                    class="flex w-full gap-2 rounded-[0.25rem] px-1 py-1 text-left hover:bg-violet-500/10"
                    onClick={() => props.state.popoverEditOpen(props.cell.day!, event.id)}
                  >
                    <span class="mt-1 size-2.5 shrink-0 rounded-sm" style={{ background: event.color }} />
                    <span class="min-w-0">
                      <span class="block text-xs font-medium">{event.title}</span>
                      <span class="block text-xs text-neutral-500">{event.meta}</span>
                    </span>
                  </button>
                )}
              </For>
            </div>
          </Show>
          <button
            type="button"
            class="mt-3 text-xs text-violet-600 hover:underline dark:text-violet-300"
            onClick={() => {
              props.state.setOpenDay(undefined)
              props.state.createOpen(props.cell.day!)
            }}
          >
            Termin hinzufügen
          </button>
        </CorvuPopover>
      </Show>
    </div>
  )
}
