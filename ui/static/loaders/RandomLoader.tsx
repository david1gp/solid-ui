import { LoaderShuffle4Dots } from "#ui/static/loaders/LoaderShuffle4Dots.jsx"
import { LoaderShuffle9Squares } from "#ui/static/loaders/LoaderShuffle9Squares.jsx"
import { LoaderSpin4Square } from "#ui/static/loaders/LoaderSpin4Square.jsx"
import type { MayHaveClass } from "#ui/utils/MayHaveClass.js"
import { Match, Switch } from "solid-js"

export function RandomLoader(p: MayHaveClass) {
  const i = new Date().getSeconds() % 3
  return (
    <Switch fallback={<LoaderShuffle9Squares class={p.class} />}>
      <Match when={i === 1}>
        <LoaderShuffle4Dots class={p.class} />
      </Match>
      <Match when={i === 2}>
        <LoaderSpin4Square class={p.class} />
      </Match>
    </Switch>
  )
}
