import { mdiDragVertical } from "@adaptive-ds/mdi/mdiDragVertical.js"
import { mdiPencilOutline } from "@adaptive-ds/mdi/mdiPencilOutline.js"
import { For, Show } from "solid-js"
import { cmsNavigate } from "../../../shell/cmsNavigate.js"
import { CmsHeadphonesIllustration } from "./CmsHeadphonesIllustration.js"
import { cmsProductPriceFormat } from "./cmsProductPriceFormat.js"
import { cmsProductReorderStateCreate } from "./cmsProductReorderStateCreate.js"
import { cmsProductsSorted } from "./cmsProductsSorted.js"

export function CmsProductTiles(props: { products: typeof cmsProductsSorted }) {
  const state = cmsProductReorderStateCreate(true)
  return (
    <div class="@container">
      <div class="sr-only" aria-live="polite">
        {state.announcement()}
      </div>
      <div
        class="grid gap-4 @min-[28rem]:grid-cols-2 @min-[42rem]:grid-cols-3 @min-[56rem]:grid-cols-4"
        onDragOver={state.containerOver}
        onDrop={state.drop}
      >
        <For each={props.products()}>
          {(product, index) => (
            <article
              class={`relative aspect-[3/4] overflow-hidden rounded-2xl shadow-sm dark:border dark:border-neutral-800 ${state.dragged() === product.id ? "opacity-50 ring-2 ring-inset ring-[var(--dashboard-accent)]" : ""}`}
              style={{ order: state.position(product.id, index() + 1) }}
              onDragOver={(event) => state.over(event, product.id)}
              onDrop={state.drop}
            >
              <CmsHeadphonesIllustration colorway={product.colorway} />
              <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <button
                type="button"
                draggable="true"
                aria-label={`Verschieben: ${product.shortTitle ?? product.title}`}
                class="absolute left-3 top-3 cursor-grab rounded-[0.25rem] bg-black/40 p-1 text-white backdrop-blur-sm active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dashboard-accent)]"
                onDragStart={(event) => state.start(event, product.id)}
                onDragEnd={state.end}
                onKeyDown={(event) => state.key(event, product.id, product.shortTitle ?? product.title)}
              >
                <svg viewBox="0 0 24 24" class="size-5" fill="currentColor" aria-hidden="true">
                  <path d={mdiDragVertical} />
                </svg>
              </button>
              <Show when={product.featured}>
                <span class="absolute left-12 top-3 rounded-full border border-white/25 bg-white/10 px-2 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  Top
                </span>
              </Show>
              <div class="absolute inset-x-0 bottom-0 p-3">
                <span class="text-xs text-white">#{state.position(product.id, index() + 1)}</span>
                <h2 class="text-sm font-semibold text-white" title={product.title}>
                  {product.shortTitle ?? product.title}
                </h2>
                <div class="mt-1 flex items-end justify-between gap-2">
                  <p class="text-sm font-medium text-emerald-300">{cmsProductPriceFormat(product.price)}</p>
                  <button
                    type="button"
                    class="flex shrink-0 items-center gap-1 rounded-full border border-white/25 bg-white/10 px-2 py-1.5 text-xs text-white backdrop-blur-sm hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dashboard-accent)]"
                    aria-label={`Bearbeiten: ${product.title}`}
                    onClick={() => cmsNavigate("content-types", `article:${product.id}`)}
                  >
                    <svg viewBox="0 0 24 24" class="size-4" fill="currentColor" aria-hidden="true">
                      <path d={mdiPencilOutline} />
                    </svg>
                    Bearbeiten
                  </button>
                </div>
              </div>
            </article>
          )}
        </For>
      </div>
    </div>
  )
}
