import { type JSX } from "@solidjs/web"

type Meta = JSX.MetaHTMLAttributes<HTMLMetaElement>

export const siteUrl = "https://adaptive-solid-ui.pages.dev"
export const siteName = "adaptive-solid-ui"
export const siteDescription =
  "A library of reusable, accessible UI components for Solid.js — built with TypeScript and Tailwind CSS. Browse live demos of buttons, inputs, tables, dialogs and more."

export const ogImage = `${siteUrl}/og-image.jpg`
export const ogImageWidth = 1200
export const ogImageHeight = 630

export type PageMetaInput = {
  title: string
  description?: string
  path?: string
}

export function pageMeta(input: PageMetaInput): Meta[] {
  const description = input.description ?? siteDescription
  const url = input.path ? `${siteUrl}${input.path}` : siteUrl
  const metas = [
    { title: input.title },
    { name: "description", content: description },
    { property: "og:title", content: input.title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: siteName },
    { property: "og:url", content: url },
    { property: "og:image", content: ogImage },
    { property: "og:image:width", content: String(ogImageWidth) },
    { property: "og:image:height", content: String(ogImageHeight) },
    {
      property: "og:image:alt",
      content: `${siteName} — accessible UI components for Solid.js`,
    },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: input.title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: ogImage },
  ]
  return metas as unknown as Meta[]
}

export function canonicalLink(path = "/") {
  return { rel: "canonical", href: `${siteUrl}${path === "/" ? "" : path}` }
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    url: siteUrl,
    description: siteDescription,
  }
}

export function softwareSourceCodeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: siteName,
    url: siteUrl,
    description: siteDescription,
    codeRepository: "https://github.com/david1gp/solid-ui",
    programmingLanguage: "TypeScript",
    runtimePlatform: "Solid.js",
    license: "https://opensource.org/licenses/MIT",
  }
}
