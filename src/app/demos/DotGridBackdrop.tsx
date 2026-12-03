import { onSettled } from "solid-js"
import { dotFieldMount } from "#src/app/demos/dotFieldMount.js"
import { classArr } from "#ui/utils/classArr.js"
import "./DotGridBackdrop.css"

export interface DotGridBackdropProps {
  /** Pin to the viewport instead of the nearest positioned ancestor (for scrolling pages). */
  fixed?: boolean
}

/**
 * Orange glowing dot grid; dots are pushed away from the mouse and spring back (canvas, static CSS fallback).
 * Parent needs `relative isolate` unless `fixed`.
 */
export function DotGridBackdrop(p: DotGridBackdropProps) {
  let canvas: HTMLCanvasElement | undefined
  onSettled(() => (canvas ? dotFieldMount(canvas) : undefined))
  return <canvas ref={canvas} class={classArr("dot-grid-backdrop", p.fixed && "dot-grid-backdrop-fixed")} />
}
