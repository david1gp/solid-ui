import { describe, expect, test } from "bun:test"
import { scrubVideoEnabledGet } from "#ui/media/scrubVideoEnabledGet.js"
import { scrubVideoTimeCompute } from "#ui/media/scrubVideoTimeCompute.js"

describe("scrubVideoTimeCompute (v6 finale film)", () => {
  const range = { start: 0.06, end: 0.64 }

  test("shows the first frame before the range and holds just before the end after it", () => {
    expect(scrubVideoTimeCompute({ progress: 0, duration: 10, ...range })).toBe(0)
    expect(scrubVideoTimeCompute({ progress: 0.06, duration: 10, ...range })).toBe(0)
    expect(scrubVideoTimeCompute({ progress: 0.64, duration: 10, ...range })).toBeCloseTo(9.95, 10)
    expect(scrubVideoTimeCompute({ progress: 1, duration: 10, ...range })).toBeCloseTo(9.95, 10)
  })

  test("maps the range linearly onto the duration", () => {
    expect(scrubVideoTimeCompute({ progress: 0.35, duration: 10, ...range })).toBeCloseTo(5, 10)
  })

  test("the range defaults to the whole progress and the end margin is configurable", () => {
    expect(scrubVideoTimeCompute({ progress: 0.25, duration: 8 })).toBeCloseTo(2, 10)
    expect(scrubVideoTimeCompute({ progress: 1, duration: 8, endMargin: 0.2 })).toBeCloseTo(7.8, 10)
  })

  test("a video shorter than the margin never seeks below 0", () => {
    expect(scrubVideoTimeCompute({ progress: 1, duration: 0.01 })).toBe(0)
  })

  test("there is no time before the duration is known", () => {
    expect(scrubVideoTimeCompute({ progress: 0.5, duration: Number.NaN })).toBeUndefined()
    expect(scrubVideoTimeCompute({ progress: 0.5, duration: Number.POSITIVE_INFINITY })).toBeUndefined()
  })
})

describe("scrubVideoEnabledGet", () => {
  test("runs only for fine pointers with motion allowed and no data saver", () => {
    expect(scrubVideoEnabledGet({ finePointer: true, motionOk: true, saveData: false })).toBe(true)
    expect(scrubVideoEnabledGet({ finePointer: false, motionOk: true, saveData: false })).toBe(false)
    expect(scrubVideoEnabledGet({ finePointer: true, motionOk: false, saveData: false })).toBe(false)
    expect(scrubVideoEnabledGet({ finePointer: true, motionOk: true, saveData: true })).toBe(false)
  })
})
