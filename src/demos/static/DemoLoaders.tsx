import { LoaderShuffle4Dots } from "#ui/static/loaders/LoaderShuffle4Dots.jsx"
import { LoaderShuffle9Squares } from "#ui/static/loaders/LoaderShuffle9Squares.jsx"
import { LoaderSpin4Square } from "#ui/static/loaders/LoaderSpin4Square.jsx"
import type { MayHaveClass } from "#ui/utils/MayHaveClass.js"

export function DemoLoaders(p: MayHaveClass) {
  return (
    <div class="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-12 p-4 py-8">
      <LoaderShuffle9Squares class={p.class} />
      <LoaderShuffle4Dots class={p.class} />
      <LoaderSpin4Square class={p.class} />
    </div>
  )
}
