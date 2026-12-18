import { describe, expect, test } from "bun:test"
import { mediaScrubLagGet } from "#ui/media/mediaScrubLagGet.js"
import { mediaSmoothingStep } from "#ui/media/mediaSmoothingStep.js"

describe("mediaScrubLagGet (v6ScrubGet)", () => {
  test("fine pointers follow the scroll directly, touch gets a 0.35s catch-up", () => {
    expect(mediaScrubLagGet(true)).toBe(0)
    expect(mediaScrubLagGet(false)).toBe(0.35)
    expect(mediaScrubLagGet(false, 0.5)).toBe(0.5)
  })
})

describe("mediaSmoothingStep", () => {
  test("without lag it returns the target", () => {
    expect(mediaSmoothingStep(0, 1, 0.016, 0)).toBe(1)
  })

  test("it moves toward the target without overshooting", () => {
    const step = mediaSmoothingStep(0, 1, 0.016, 0.35)
    expect(step).toBeGreaterThan(0)
    expect(step).toBeLessThan(1)
  })

  test("after the lag time it has covered about 95% of the way", () => {
    expect(mediaSmoothingStep(0, 1, 0.35, 0.35)).toBeCloseTo(0.95, 2)
  })

  test("it snaps onto the target when the rest is negligible", () => {
    expect(mediaSmoothingStep(0.9999, 1, 0.016, 0.35)).toBe(1)
  })

  test("no elapsed time means no movement", () => {
    expect(mediaSmoothingStep(0.2, 1, 0, 0.35)).toBe(0.2)
  })
})
