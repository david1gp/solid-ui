import { onSettled } from "solid-js"
import { dotFieldMount } from "#src/app/demos/dotFieldMount.js"
import "./DotGridBackdrop.css"

/** Viewport-pinned orange dot grid; dots are pushed away from the mouse and spring back (canvas, CSS fallback). */
export function DotGridBackdrop() {
  let canvas: HTMLCanvasElement | undefined
  onSettled(() => (canvas ? dotFieldMount(canvas) : undefined))
  return <canvas ref={canvas} class={"dot-grid-backdrop"} />
}
