import { describe, expect, test } from "bun:test"
import { parallaxLayerStackCssCreate } from "#ui/media/parallaxLayerStackCssCreate.js"

describe("parallaxLayerStackCssCreate: at-rule breakpoints", () => {
  const box = (left: number) => ({ left, top: 10, width: 50, height: 40 })

  test("a breakpoint starting with @ is used as written (container queries)", () => {
    const css = parallaxLayerStackCssCreate({
      stackId: "s",
      breakpoints: { desktop: "", phone: "@container scene (max-aspect-ratio: 31 / 50)" },
      layers: [{ layout: { box: { desktop: box(1), phone: box(2) } } }],
    })
    expect(css).toContain('[data-pls="s"]>[data-pls-layer="0"]{left:1%;top:10%;width:50%;height:40%}')
    expect(css).toContain(
      '@container scene (max-aspect-ratio: 31 / 50){[data-pls="s"]>[data-pls-layer="0"]{left:2%;top:10%;width:50%;height:40%}}',
    )
    expect(css).not.toContain("@media @container")
  })

  test("an empty query is only the default of every screen", () => {
    const css = parallaxLayerStackCssCreate({
      stackId: "s",
      breakpoints: { desktop: "" },
      layers: [{ layout: { box: { desktop: box(1) } } }],
    })
    expect(css).not.toContain("@media")
  })
})

describe("parallaxLayerStackCssCreate: stack without breakpoints", () => {
  test("the first box is the box of every screen", () => {
    const css = parallaxLayerStackCssCreate({
      stackId: "s",
      breakpoints: {},
      layers: [
        {
          layout: {
            box: {
              desktop: { left: -4, top: -7, width: 108, height: 114 },
              phone: { left: 0, top: 0, width: 1, height: 1 },
            },
          },
        },
      ],
    })
    expect(css).toContain('[data-pls="s"]>[data-pls-layer="0"]{left:-4%;top:-7%;width:108%;height:114%}')
    expect(css).not.toContain("left:0%")
  })
})
