import type { JSX } from "@solidjs/web"
import type { ResponsiveImageProps } from "#ui/media/ResponsiveImageProps.js"
import { classArr } from "#ui/utils/classArr.js"

/** The `<img>` attributes of a responsive image: intrinsic size, srcset/sizes, loading priority, decorative alt. */
export function responsiveImageAttrsGet(p: ResponsiveImageProps): JSX.ImgHTMLAttributes<HTMLImageElement> {
  const anchor = p.anchor
  return {
    src: p.src,
    srcset: p.srcset,
    sizes: p.sizes,
    width: p.width,
    height: p.height,
    alt: p.decorative ? "" : (p.alt ?? ""),
    "aria-hidden": p.decorative ? "true" : undefined,
    loading: p.priority ? "eager" : "lazy",
    decoding: p.priority ? "sync" : "async",
    fetchpriority: p.priority ? "high" : undefined,
    draggable: "false",
    style: anchor === undefined ? undefined : { "object-position": `${anchor[0]}% ${anchor[1]}%` },
    class: classArr(p.fit === "contain" ? "object-contain" : "object-cover", p.class),
  }
}
