import { createRoot } from "solid-js"
import { toastAdd } from "#ui/interactive/toast/toastAdd.js"
import { toastDismiss } from "#ui/interactive/toast/toastDismiss.js"

/** Toast with a "Rückgängig" button that runs `undo` and closes the toast. */
export function demoAppSidebarUndoToast(title: string, undo: () => void) {
  // The toast content is created in an event handler, so give it an owner and dispose it with the toast.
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
