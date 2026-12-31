import { createSignal, onSettled } from "solid-js"

const demoNoticeStorageKey = "demo-notice-dismissed"

export function demoNoticeStateCreate() {
  const [visible, setVisible] = createSignal(false)
  onSettled(() => {
    try {
      if (sessionStorage.getItem(demoNoticeStorageKey)) return
    } catch {}
    setVisible(true)
  })
  const dismiss = () => {
    setVisible(false)
    try {
      sessionStorage.setItem(demoNoticeStorageKey, "1")
    } catch {}
  }
  return { visible, dismiss }
}
