import { Show } from "solid-js"

export function FieldError(p: { id: string; message?: string }) {
  return (
    <Show when={p.message}>
      <p class="field-error" id={p.id} role="alert">
        {p.message}
      </p>
    </Show>
  )
}
