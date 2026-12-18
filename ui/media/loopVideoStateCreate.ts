import { onSettled } from "solid-js"
import { mediaMotionOkGet } from "#ui/media/mediaMotionOkGet.js"
import { createSignalObject } from "#ui/utils/createSignalObject.js"

/** Viewport-driven background video: loads on first view, plays only while visible and the tab is shown. */
export function loopVideoStateCreate(src: () => string) {
  const loaded = createSignalObject(false)
  const playing = createSignalObject(false)
  let host: HTMLElement | undefined
  let video: HTMLVideoElement | undefined

  onSettled(() => {
    if (host === undefined || video === undefined) return
    if (!mediaMotionOkGet()) return
    const el = video
    let visible = false
    const sync = () => {
      if (visible && !document.hidden) {
        el.play().catch(() => {})
        return
      }
      el.pause()
    }
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting)
        if (visible && !loaded.get()) {
          loaded.set(true)
          el.src = src()
          el.load()
        }
        sync()
      },
      { threshold: 0.05 },
    )
    observer.observe(host)
    document.addEventListener("visibilitychange", sync)
    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", sync)
    }
  })

  return {
    playing: playing.get,
    hostRef(node: HTMLElement) {
      host = node
    },
    videoRef(node: HTMLVideoElement) {
      video = node
    },
    markPlaying() {
      playing.set(true)
    },
    markPaused() {
      playing.set(false)
    },
  }
}
