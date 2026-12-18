import { afterEach, beforeEach, describe, expect, test } from "bun:test"
import { parallaxDriftStart } from "#ui/media/parallaxDriftStart.js"
import { scrollProgressStart } from "#ui/media/scrollProgressStart.js"

type Listener = () => void
const listeners = new Map<string, Set<Listener>>()
let frames: (() => void)[] = []
const globals = globalThis as unknown as Record<string, unknown>
const saved: Record<string, unknown> = {}

function flushFrames() {
  const run = frames
  frames = []
  for (const frame of run) frame()
}

function windowEmit(type: string) {
  for (const listener of listeners.get(type) ?? []) listener()
}

beforeEach(() => {
  frames = []
  listeners.clear()
  for (const key of ["window", "requestAnimationFrame", "cancelAnimationFrame", "MutationObserver", "performance"])
    saved[key] = globals[key]
  globals.window = {
    innerHeight: 800,
    addEventListener: (type: string, listener: Listener) => {
      const set = listeners.get(type) ?? new Set()
      set.add(listener)
      listeners.set(type, set)
    },
    removeEventListener: (type: string, listener: Listener) => listeners.get(type)?.delete(listener),
  }
  globals.requestAnimationFrame = (callback: () => void) => frames.push(callback)
  globals.cancelAnimationFrame = () => {
    frames = []
  }
  globals.MutationObserver = class {
    observe() {}
    disconnect() {}
  }
})

afterEach(() => {
  for (const [key, value] of Object.entries(saved)) globals[key] = value
})

function elementFake(
  rect: { top: number; height: number },
  layers: { depth: number; style: { transform: string } }[] = [],
) {
  const state = { rect }
  return {
    state,
    getBoundingClientRect: () => state.rect,
    querySelectorAll: () =>
      layers.map((layer) => ({
        getAttribute: () => String(layer.depth),
        style: layer.style,
      })),
  } as unknown as HTMLElement & { state: { rect: { top: number; height: number } } }
}

describe("scrollProgressStart", () => {
  test("reports the progress now and again after a scroll, once per frame", () => {
    const element = elementFake({ top: 800, height: 400 })
    const seen: number[] = []
    const stop = scrollProgressStart(element, (progress) => seen.push(progress))
    expect(seen).toEqual([0])

    element.state.rect = { top: 200, height: 400 }
    windowEmit("scroll")
    windowEmit("scroll")
    expect(frames.length).toBe(1)
    flushFrames()
    expect(seen[1]).toBeCloseTo(0.5, 10)

    stop()
    expect(listeners.get("scroll")?.size ?? 0).toBe(0)
  })

  test("does not report an unchanged progress", () => {
    const element = elementFake({ top: 800, height: 400 })
    const seen: number[] = []
    scrollProgressStart(element, (progress) => seen.push(progress))
    windowEmit("scroll")
    flushFrames()
    expect(seen).toEqual([0])
  })
})

describe("parallaxDriftStart", () => {
  test("moves depth layers by translate3d with the v6 math and rests them again on stop", () => {
    const near = { depth: 1, style: { transform: "" } }
    const far = { depth: -0.5, style: { transform: "" } }
    const section = elementFake({ top: 800, height: 400 }, [near, far])
    const stop = parallaxDriftStart(section)
    // progress 0: near +80px (0.1 * 800), far -40px
    expect(near.style.transform).toBe("translate3d(0, 80px, 0)")
    expect(far.style.transform).toBe("translate3d(0, -40px, 0)")

    section.state.rect = { top: -400, height: 400 }
    windowEmit("scroll")
    flushFrames()
    expect(near.style.transform).toBe("translate3d(0, -80px, 0)")
    expect(far.style.transform).toBe("translate3d(0, 40px, 0)")

    stop()
    expect(near.style.transform).toBe("")
    expect(far.style.transform).toBe("")
  })

  test("with a catch-up lag the layers approach the target over several frames", () => {
    const near = { depth: 1, style: { transform: "" } }
    const section = elementFake({ top: 800, height: 400 }, [near])
    globals.performance = { now: () => 0 }
    parallaxDriftStart(section, { lag: 0.35 })
    expect(near.style.transform).toBe("translate3d(0, 80px, 0)")

    section.state.rect = { top: -400, height: 400 }
    windowEmit("scroll")
    flushFrames()
    // progress frame reports 1, smoothing then needs its own frames: still not at the end
    expect(near.style.transform).not.toBe("translate3d(0, -80px, 0)")
  })
})
