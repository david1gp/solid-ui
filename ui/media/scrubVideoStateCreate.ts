import { createEffect, onSettled } from "solid-js"
import { mediaFinePointerGet } from "#ui/media/mediaFinePointerGet.js"
import { mediaMotionOkGet } from "#ui/media/mediaMotionOkGet.js"
import { mediaSaveDataGet } from "#ui/media/mediaSaveDataGet.js"
import { scrollProgressCreate } from "#ui/media/scrollProgressCreate.js"
import { scrubVideoEnabledGet } from "#ui/media/scrubVideoEnabledGet.js"
import { scrubVideoTimeCompute } from "#ui/media/scrubVideoTimeCompute.js"
import { createSignalObject } from "#ui/utils/createSignalObject.js"

const seekThreshold = 0.01

export type ScrubVideoStateInput = {
  readonly src: () => string
  readonly progress: () => (() => number) | undefined
  readonly start: () => number | undefined
  readonly end: () => number | undefined
  readonly endMargin: () => number | undefined
  readonly visibleAt: () => ((progress: number) => boolean) | undefined
  readonly enabled: () => boolean | undefined
  readonly loadMargin: () => string | undefined
}

export function scrubVideoStateCreate(input: ScrubVideoStateInput) {
  const ready = createSignalObject(false)
  const enabledDetected = createSignalObject(false)
  const element = createSignalObject<HTMLVideoElement | undefined>(undefined)
  const own = scrollProgressCreate(() => (input.progress() === undefined ? element.get() : undefined))
  const progress = () => input.progress()?.() ?? own()
  let frame = 0
  let onScreen = true

  const seek = () => {
    frame = 0
    const el = element.get()
    if (el === undefined || !onScreen) return
    const time = scrubVideoTimeCompute({
      progress: progress(),
      duration: el.duration,
      start: input.start(),
      end: input.end(),
      endMargin: input.endMargin(),
    })
    if (time === undefined) return
    if (Math.abs(el.currentTime - time) > seekThreshold) el.currentTime = time
  }

  onSettled(() => {
    const forced = input.enabled()
    if (forced !== undefined) {
      enabledDetected.set(forced)
      return
    }
    enabledDetected.set(
      scrubVideoEnabledGet({
        finePointer: mediaFinePointerGet(),
        motionOk: mediaMotionOkGet(),
        saveData: mediaSaveDataGet(),
      }),
    )
  })

  createEffect(element.get, (el) => {
    if (el === undefined) return
    const onFrame = () => {
      ready.set(true)
      seek()
    }
    el.addEventListener("loadeddata", onFrame, { once: true })
    const loader = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        loader.disconnect()
        el.src = input.src()
        el.load()
      },
      { rootMargin: input.loadMargin() ?? "150% 0px" },
    )
    loader.observe(el)
    const screen = new IntersectionObserver((entries) => {
      onScreen = entries.some((entry) => entry.isIntersecting)
      if (!onScreen) {
        el.pause()
        return
      }
      if (ready.get() && frame === 0) frame = requestAnimationFrame(seek)
    })
    screen.observe(el)
    return () => {
      loader.disconnect()
      screen.disconnect()
      el.removeEventListener("loadeddata", onFrame)
      cancelAnimationFrame(frame)
      frame = 0
    }
  })

  createEffect(
    () => progress(),
    () => {
      if (!ready.get() || frame !== 0) return
      frame = requestAnimationFrame(seek)
    },
  )

  return {
    enabled: enabledDetected.get,
    ready: ready.get,
    visible: () => ready.get() && (input.visibleAt()?.(progress()) ?? true),
    videoRef(node: HTMLVideoElement) {
      element.set(node)
    },
  }
}
