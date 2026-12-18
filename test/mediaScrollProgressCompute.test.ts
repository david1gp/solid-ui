import { describe, expect, test } from "bun:test"
import { scrollProgressCompute } from "#ui/media/scrollProgressCompute.js"

describe("scrollProgressCompute", () => {
  const viewportHeight = 800

  test("is 0 while the element top is at the bottom edge or below it", () => {
    expect(scrollProgressCompute({ top: 800, height: 400, viewportHeight })).toBe(0)
    expect(scrollProgressCompute({ top: 2000, height: 400, viewportHeight })).toBe(0)
  })

  test("is 1 once the element bottom has left at the top edge", () => {
    expect(scrollProgressCompute({ top: -400, height: 400, viewportHeight })).toBe(1)
    expect(scrollProgressCompute({ top: -3000, height: 400, viewportHeight })).toBe(1)
  })

  test("is 0.5 when the element is centred on the same line of the crossing (ScrollTrigger top bottom → bottom top)", () => {
    // distance = 800 + 400 = 1200, half = 600 → top = 800 - 600 = 200
    expect(scrollProgressCompute({ top: 200, height: 400, viewportHeight })).toBeCloseTo(0.5, 10)
  })

  test("pinned scenes use top top → bottom bottom (from 0, to 1)", () => {
    const options = { height: 2400, viewportHeight, from: 0, to: 1 }
    expect(scrollProgressCompute({ ...options, top: 0 })).toBe(0)
    expect(scrollProgressCompute({ ...options, top: -800 })).toBeCloseTo(0.5, 10)
    expect(scrollProgressCompute({ ...options, top: -1600 })).toBe(1)
  })

  test("a degenerate range steps instead of dividing by zero", () => {
    expect(scrollProgressCompute({ top: 0, height: 0, viewportHeight, from: 0, to: 0 })).toBe(1)
    expect(scrollProgressCompute({ top: 10, height: 0, viewportHeight, from: 0, to: 0 })).toBe(0)
  })
})
