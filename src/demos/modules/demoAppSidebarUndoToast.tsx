import { createRoot } from "solid-js"
import { toastAdd } from "#ui/interactive/toast/toastAdd.js"
import { toastDismiss } from "#ui/interactive/toast/toastDismiss.js"

export function demoAppSidebarUndoToast(title: string, undo: () => void) {
  let disposeToast = () => {}
  const undoButton = createRoot((dispose) => {
    disposeToast = dispose
    return (
      <button
        type={"button"}
        class={"underline font-medium cursor-pointer"}
        onClick={() => {
          undo()
          toastDismiss(toastId)
        }}
      >
        Rückgängig
      </button>
    )
  })
  const toastId = toastAdd({ title, duration: 6000, children: undoButton })
  setTimeout(disposeToast, 7000)
}
