import { describe, expect, test } from "bun:test"
import { parallaxLayerAttrsGet } from "#ui/media/parallaxLayerAttrsGet.js"
import { parallaxLayerStackCssCreate } from "#ui/media/parallaxLayerStackCssCreate.js"
import { parallaxLayersSort } from "#ui/media/parallaxLayersSort.js"

describe("parallaxLayersSort", () => {
  test("orders by ascending z and keeps the input order for ties and missing z", () => {
    const layers = [{ id: "a" }, { id: "b", layout: { z: 2 } }, { id: "c", layout: { z: -1 } }, { id: "d" }]
    expect(parallaxLayersSort(layers).map((layer) => layer.id)).toEqual(["c", "a", "d", "b"])
  })

  test("does not mutate the input", () => {
    const layers = [{ id: "a", layout: { z: 3 } }, { id: "b" }]
    parallaxLayersSort(layers)
    expect(layers.map((layer) => layer.id)).toEqual(["a", "b"])
  })
})

describe("parallaxLayerAttrsGet", () => {
  test("carries the depth under the configured attribute", () => {
    expect(parallaxLayerAttrsGet({ depth: -0.45 }, "data-v6-depth")).toEqual({ "data-v6-depth": -0.45 })
  })

  test("a layer without depth stays at rest", () => {
    expect(parallaxLayerAttrsGet({ z: 1 }, "data-depth")).toEqual({})
    expect(parallaxLayerAttrsGet(undefined, "data-depth")).toEqual({})
  })
})

describe("parallaxLayerStackCssCreate", () => {
  const breakpoints = { phone: "(max-width: 899px)", desktop: "(min-width: 900px)" }
  const box = (left: number) => ({ left, top: 10, width: 50, height: 40 })

  test("places a layer in percent: the first breakpoint is the default, every breakpoint has its media query", () => {
    const css = parallaxLayerStackCssCreate({
      stackId: "s",
      breakpoints,
      layers: [{ layout: { box: { phone: box(1), desktop: box(2) } } }],
    })
    expect(css).toContain('[data-pls="s"]>[data-pls-layer="0"]{left:1%;top:10%;width:50%;height:40%}')
    expect(css).toContain(
      '@media (max-width: 899px){[data-pls="s"]>[data-pls-layer="0"]{left:1%;top:10%;width:50%;height:40%}}',
    )
    expect(css).toContain(
      '@media (min-width: 900px){[data-pls="s"]>[data-pls-layer="0"]{left:2%;top:10%;width:50%;height:40%}}',
    )
  })

  test("the default rule comes before the overriding media rules", () => {
    const css = parallaxLayerStackCssCreate({
      stackId: "s",
      breakpoints,
      layers: [{ layout: { box: { phone: box(1), desktop: box(2) } } }],
    })
    expect(css.indexOf("left:1%")).toBeLessThan(css.indexOf("@media (min-width: 900px)"))
  })

  test("layers are indexed by position and layers without a box get no rule", () => {
    const css = parallaxLayerStackCssCreate({
      stackId: "s",
      breakpoints,
      layers: [{}, { layout: { box: { desktop: box(5) } } }],
    })
    expect(css).not.toContain('data-pls-layer="0"]{')
    expect(css).toContain('[data-pls="s"]>[data-pls-layer="1"]{left:5%')
  })

  test("a layer that only has a box for one breakpoint keeps it as its default everywhere", () => {
    const css = parallaxLayerStackCssCreate({
      stackId: "s",
      breakpoints,
      layers: [{ layout: { box: { desktop: box(5) } } }],
    })
    expect(css).toContain('[data-pls="s"]>[data-pls-layer="0"]{left:5%')
  })

  test("base positioning has zero specificity so a consumer class wins, and the aspect ratio reserves space", () => {
    const css = parallaxLayerStackCssCreate({ stackId: "s", breakpoints, layers: [], aspectRatio: "16 / 9" })
    expect(css).toContain(':where([data-pls="s"]){position:relative}')
    expect(css).toContain(
      ':where([data-pls="s"]>[data-pls-layer]){position:absolute;pointer-events:none;user-select:none}',
    )
    expect(css).toContain(':where([data-pls="s"]){aspect-ratio:16 / 9}')
  })

  test("the aspect ratio can differ per breakpoint", () => {
    const css = parallaxLayerStackCssCreate({
      stackId: "s",
      breakpoints,
      layers: [],
      aspectRatio: { phone: "9 / 16", desktop: "16 / 9" },
    })
    expect(css).toContain(':where([data-pls="s"]){aspect-ratio:9 / 16}')
    expect(css).toContain('@media (min-width: 900px){:where([data-pls="s"]){aspect-ratio:16 / 9}}')
  })

  test("a media query that could break out of the rule is not emitted", () => {
    const css = parallaxLayerStackCssCreate({
      stackId: "s",
      breakpoints: { bad: "(min-width: 1px){}</style>" },
      layers: [{ layout: { box: { bad: box(1) } } }],
    })
    expect(css).not.toContain("@media")
    expect(css).not.toContain("</style>")
  })

  test("non-finite numbers become 0%", () => {
    const css = parallaxLayerStackCssCreate({
      stackId: "s",
      breakpoints,
      layers: [{ layout: { box: { phone: { left: Number.NaN, top: 0, width: 1, height: 1 } } } }],
    })
    expect(css).toContain("left:0%")
  })
})
