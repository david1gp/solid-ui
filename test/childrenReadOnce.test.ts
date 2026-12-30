import { expect, test } from "bun:test"
import { mkdtemp, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { transform } from "@solidjs/compiler"

// Every read of a JSX children getter creates the elements again. During hydration the extra elements take ids the
// server never wrote, so nested content gets lost. The components are built for the server, apart from the
// browser conditions this test run uses.
test("components with icons create their nested children once", async () => {
  const outdir = await mkdtemp(join(tmpdir(), "children-read-once-"))
  try {
    const build = await Bun.build({
      entrypoints: [new URL("./childrenReadOnceRender.tsx", import.meta.url).pathname],
      outdir,
      target: "bun",
      conditions: ["solid"],
      plugins: [
        {
          name: "solid-ssr",
          setup(builder) {
            builder.onLoad({ filter: /\.[tj]sx$/ }, async (args) => {
              const source = await Bun.file(args.path).text()
              const { code } = transform(source, { filename: args.path, generate: "ssr", hydratable: true })
              return { contents: code, loader: "ts" }
            })
          },
        },
      ],
    })
    const { childrenReadOnceRender } = await import(build.outputs[0]!.path)
    expect(childrenReadOnceRender()).toEqual({
      LinkButton: 1,
      LinkButtonIconOnly: 1,
      ButtonIcon: 1,
      ButtonIconOnly: 1,
      SidebarToggle: 1,
    })
  } finally {
    await rm(outdir, { recursive: true, force: true })
  }
})
