import { describe, expect, test } from "bun:test"
import { parallaxLayerOffsetCompute } from "#ui/media/parallaxLayerOffsetCompute.js"
import { parallaxTravelDefault } from "#ui/media/parallaxTravelDefault.js"

describe("parallaxLayerOffsetCompute (defaults equal the v6 depth timeline)", () => {
  test("the travel constant of depth 1 is 0.1 of the viewport height", () => {
    expect(parallaxTravelDefault).toBe(0.1)
  })

  test("a near layer starts below its rest position, rests in the middle and ends above", () => {
    expect(parallaxLayerOffsetCompute(1, 0, 900)).toBeCloseTo(90, 10)
    expect(parallaxLayerOffsetCompute(1, 0.5, 900)).toBeCloseTo(0, 10)
    expect(parallaxLayerOffsetCompute(1, 1, 900)).toBeCloseTo(-90, 10)
  })

  test("a far layer (negative depth) moves the other way and scales with depth", () => {
    expect(parallaxLayerOffsetCompute(-0.45, 0, 900)).toBeCloseTo(-40.5, 10)
    expect(parallaxLayerOffsetCompute(-0.45, 1, 900)).toBeCloseTo(40.5, 10)
  })

  test("progress outside 0..1 holds the end positions", () => {
    expect(parallaxLayerOffsetCompute(1, -3, 900)).toBeCloseTo(90, 10)
    expect(parallaxLayerOffsetCompute(1, 7, 900)).toBeCloseTo(-90, 10)
  })

  test("the travel is configurable", () => {
    expect(parallaxLayerOffsetCompute(1, 0, 1000, 0.2)).toBeCloseTo(200, 10)
  })

  test("depth 0 never moves", () => {
    expect(parallaxLayerOffsetCompute(0, 0.3, 900)).toBe(0)
  })
})
