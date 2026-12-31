import path from "node:path"
import { Generator, getConfig } from "@tanstack/router-generator"

const projectRoot = path.resolve(import.meta.dirname, "..")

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
