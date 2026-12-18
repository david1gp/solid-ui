import type { LoopVideoProps } from "#ui/media/LoopVideoProps.js"
import { loopVideoStateCreate } from "#ui/media/loopVideoStateCreate.js"

/**
 * Muted background loop: loads on first view, plays only while on screen and the tab is shown, and is marked
 * `data-playing` only once it really plays (so a failed load never shows). Stays idle with reduced motion.
 */
export function LoopVideo(p: LoopVideoProps) {
  const state = loopVideoStateCreate(() => p.src)
  return (
    <div class={p.class} ref={state.hostRef}>
      {p.fallback}
      <video
        ref={state.videoRef}
        class={p.videoClass}
        poster={p.poster}
        data-playing={state.playing() ? "" : undefined}
        muted
        loop
        playsinline
        preload="none"
        tabindex={-1}
        disablepictureinpicture
        onPlaying={state.markPlaying}
        onPause={state.markPaused}
      />
    </div>
  )
}
