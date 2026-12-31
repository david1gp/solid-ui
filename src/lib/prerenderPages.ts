import { readdirSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const here = dirname(fileURLToPath(import.meta.url))
const demosDir = join(here, "..", "demos")

const demoRouteNames: Record<string, string> = {
  "modules/DemoBottomMobileNavbar": "Bottom-Mobile-Navbar",
  "modules/DemoNavbarHeaderModern": "NavbarHeader-Modern",
  "modules/DemoContactModern": "ContactModern",
  "modules/DemoFooterSimple": "Footer-Simple",
  "modules/DemoFooterModern": "Footer-Modern",
}

function findDemoNames(dir: string): string[] {
  const names: string[] = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      names.push(...findDemoNames(join(dir, entry.name)))
    } else if (entry.name.startsWith("Demo") && /\.tsx?$/.test(entry.name)) {
      names.push(entry.name.replace(/\.tsx?$/, ""))
    }
  }
  return names
}

export type PrerenderPage = {
  path: string
  prerender: { enabled: true }
  sitemap: { changefreq: "weekly" | "monthly"; priority: number } | { exclude: true }
}

function page(path: string, priority: number, changefreq: "weekly" | "monthly"): PrerenderPage {
  return {
    path,
    prerender: { enabled: true },
    sitemap: { changefreq, priority },
  }
}

export function getPrerenderPages(): PrerenderPage[] {
  const pages: PrerenderPage[] = [page("/", 1, "weekly")]

  const categories = readdirSync(demosDir, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .sort()

  for (const category of categories) {
    pages.push(page(`/${category}`, 0.8, "weekly"))
    for (const name of findDemoNames(join(demosDir, category)).sort()) {
      const routeName = demoRouteNames[`${category}/${name}`] ?? name
      pages.push(page(`/${category}/${routeName}`, 0.6, "monthly"))
    }
  }

  pages.push({ path: "/404", prerender: { enabled: true }, sitemap: { exclude: true } })

  return pages
}
