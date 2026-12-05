import { fileURLToPath } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import { tanstackStart } from "@tanstack/solid-start/plugin/vite"
import { visualizer } from "rollup-plugin-visualizer"
import type { Plugin } from "vite"
import { defineConfig } from "vite"
import solid from "@solidjs/vite-plugin"
import { getPrerenderPages } from "./src/lib/prerenderPages.ts"
import { siteUrl } from "./src/lib/seo.ts"

const prerenderPages = getPrerenderPages()

function tailwindStandaloneCssStubPlugin(): Plugin {
  const standaloneCssPattern =
    /(?:^|[/\\])node_modules[/\\]tailwindcss[/\\](?:index|theme|preflight|utilities)\.css(?:\?.*)?$/

  return {
    name: "tailwind-standalone-css-stub",
    apply: "serve",
    enforce: "pre",
    load(id) {
      if (!standaloneCssPattern.test(id)) return
      return ""
    },
  }
}

export default defineConfig({
  // The published package resolves #ui through dist. The site must compile the
  // Solid source itself for both SSR and the browser, including during dev.
  resolve: {
    alias: [
      { find: /^#ui\/(.*)\.jsx$/, replacement: `${fileURLToPath(new URL("./ui/", import.meta.url))}$1.tsx` },
      { find: /^#ui\/(.*)\.js$/, replacement: `${fileURLToPath(new URL("./ui/", import.meta.url))}$1.ts` },
      { find: /^#ui\//, replacement: fileURLToPath(new URL("./ui/", import.meta.url)) },
    ],
  },
  server: {
    port: 3031,
    strictPort: true,
    watch: {
      ignored: ["**/.github/**", "**/data/**", "**/dist/**", "**/ops/**", "**/out/**", "**/docs/**", "**/test/**"],
    },
    allowedHosts: ["solid-ui.david-siewert.com"],
  },
  // The browser dependencies ship ESM. Don't discover and re-bundle new
  // dependencies mid-hydration (for example on the first lazy demo visit).
  environments: { client: { optimizeDeps: { noDiscovery: true } } },
  plugins: [
    tanstackStart({
      srcDirectory: "src",
      router: {
        quoteStyle: "double",
        semicolons: false,
        routesDirectory: "routes",
      },
      // Phase 2: prerender every demo path to static HTML (SSG) and emit a
      // sitemap. Each concrete path is supplied via `pages` (derived from the
      // demo source tree) since the routes are served by a single splat route.
      prerender: {
        enabled: true,
        crawlLinks: false,
        autoStaticPathsDiscovery: false,
        autoSubfolderIndex: false,
      },
      pages: prerenderPages,
      sitemap: {
        host: siteUrl,
      },
    }),
    // @ts-ignore - solid plugin types
    solid({ ssr: true }),
    tailwindStandaloneCssStubPlugin(),
    tailwindcss(),
    visualizer({ filename: "dist/bundle-size.html", gzipSize: true }),
  ],
  envPrefix: "PUBLIC_",
  // `@adaptive-ds/utils` ships ESM with extension-less relative imports, which
  // Node's ESM loader rejects when the package is externalized in the prerender
  // server bundle. Bundling it through Vite (which resolves those imports) fixes
  // the prerender crash.
  ssr: {
    noExternal: ["@adaptive-ds/utils"],
  },
  build: {
    chunkSizeWarningLimit: 1050,
    outDir: "out",
    // Not "assets": browsers cached Cloudflare's old SPA-fallback HTML under
    // /assets/*.js as immutable for a year. Unchanged chunks keep their hash, so
    // a new directory is the only way to give every chunk a never-cached URL.
    assetsDir: "bundle",
    emptyOutDir: true,
  },
})
