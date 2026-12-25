import { describe, expect, test } from "bun:test"
import { responsiveImageAttrsGet } from "#ui/media/responsiveImageAttrsGet.js"

describe("responsiveImageAttrsGet", () => {
  test("a default image is lazy with intrinsic size, srcset and sizes", () => {
    const attrs = responsiveImageAttrsGet({
      src: "/a.avif",
      srcset: "/a-640.avif 640w, /a-1280.avif 1280w",
      sizes: "100vw",
      width: 1280,
      height: 720,
      alt: "Skyline",
    })
    expect(attrs).toMatchObject({
      src: "/a.avif",
      srcset: "/a-640.avif 640w, /a-1280.avif 1280w",
      sizes: "100vw",
      width: 1280,
      height: 720,
      alt: "Skyline",
      loading: "lazy",
      decoding: "async",
      fetchpriority: undefined,
      draggable: "false",
      class: "object-cover",
    })
  })

  test("priority loads eagerly with high fetch priority", () => {
    const attrs = responsiveImageAttrsGet({ src: "/a.avif", priority: true })
    expect(attrs).toMatchObject({ loading: "eager", decoding: "sync", fetchpriority: "high" })
  })

  test("a decorative image has an empty alt and is hidden from assistive tech", () => {
    const attrs = responsiveImageAttrsGet({ src: "/a.avif", alt: "ignored", decorative: true })
    expect(attrs.alt).toBe("")
    expect(attrs["aria-hidden"]).toBe("true")
  })

  test("a content image has no aria-hidden", () => {
    expect(responsiveImageAttrsGet({ src: "/a.avif", alt: "x" })["aria-hidden"]).toBeUndefined()
  })

  test("fit contain, extra classes and an anchor become classes and object-position", () => {
    const attrs = responsiveImageAttrsGet({ src: "/a.avif", fit: "contain", class: "extra", anchor: [30, 80] })
    expect(attrs.class).toBe("object-contain extra")
    expect(attrs.style).toEqual({ "object-position": "30% 80%" })
  })
})
