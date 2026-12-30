import { expect, test } from "bun:test"
import { mkdtemp, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { transform } from "@solidjs/compiler"

// The component is built for the server, apart from the browser conditions this test run uses.
test("a text link shows content given as children or as innerHTML", async () => {
  const outdir = await mkdtemp(join(tmpdir(), "link-text-content-"))
  try {
    const build = await Bun.build({
      entrypoints: [new URL("./linkTextContentRender.tsx", import.meta.url).pathname],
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
    const { linkTextContentRender } = await import(build.outputs[0]!.path)
    const rendered: Record<string, string> = linkTextContentRender()
    const textGet = (html: string) => html.replace(/<!--[\s\S]*?-->|<[^>]*>/gu, "")

    expect(textGet(rendered.children!)).toBe("Children text")
    expect(textGet(rendered.element!)).toBe("Nested text")
    expect(textGet(rendered.innerHtml!)).toBe("Heading text")
  } finally {
    await rm(outdir, { recursive: true, force: true })
  }
})
