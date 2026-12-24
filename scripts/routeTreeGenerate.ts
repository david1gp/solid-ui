import path from "node:path"
import { Generator, getConfig } from "@tanstack/router-generator"

/**
 * Regenerates the gitignored `src/routeTree.gen.ts` without starting vite.
 * A fresh checkout has no route tree, so the typecheck fails without this.
 */

const projectRoot = path.resolve(import.meta.dirname, "..")

// Router options mirror tanstackStart({ router }) in vite.config.ts, the footer
// mirrors the one @tanstack/start-plugin-core writes without a `src/start.ts`.
const config = getConfig(
  {
    target: "solid",
    routesDirectory: "./src/routes",
    generatedRouteTree: "./src/routeTree.gen.ts",
    quoteStyle: "double",
    semicolons: false,
    disableLogging: true,
    routeTreeFileFooter: [
      `import type { getRouter } from './router.tsx'\nimport type { createStart } from '@tanstack/solid-start'\ndeclare module '@tanstack/solid-start' {\n  interface Register {\n    ssr: true\n    router: Awaited<ReturnType<typeof getRouter>>\n  }\n}`,
    ],
  },
  projectRoot,
)

await new Generator({ config, root: projectRoot }).run()
