import { Show } from "solid-js"
import type { ScrubVideoProps } from "#ui/media/ScrubVideoProps.js"
import { scrubVideoStateCreate } from "#ui/media/scrubVideoStateCreate.js"

/**
 * Film scrubbed by scroll progress: `currentTime` follows the progress, nothing plays. Touch/coarse pointers,
 * reduced motion and data saver get `fallback` (the video is not even rendered). The video carries `data-playing`
 * while its frame should show, for the consumer's fade CSS (e.g. `opacity: 0` until `[data-playing]`).
 */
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
