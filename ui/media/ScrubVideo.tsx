import { Show } from "solid-js"
import type { ScrubVideoProps } from "#ui/media/ScrubVideoProps.js"
import { scrubVideoStateCreate } from "#ui/media/scrubVideoStateCreate.js"

export function ScrubVideo(p: ScrubVideoProps) {
  const state = scrubVideoStateCreate({
    src: () => p.src,
    progress: () => p.progress,
    start: () => p.start,
    end: () => p.end,
    endMargin: () => p.endMargin,
    visibleAt: () => p.visibleAt,
    enabled: () => p.enabled,
    loadMargin: () => p.loadMargin,
  })
  return (
    <Show when={state.enabled()} fallback={p.fallback}>
      <video
        ref={state.videoRef}
        class={p.class}
        poster={p.poster}
        data-playing={state.visible() ? "" : undefined}
        muted
        playsinline
        preload="auto"
        tabindex={-1}
        disablepictureinpicture
      />
    </Show>
  )
}
