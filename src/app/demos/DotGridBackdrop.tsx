import { onSettled } from "solid-js"
import { type DotFieldOptions, dotFieldMount } from "#src/app/demos/dotFieldMount.js"
import { classArr } from "#ui/utils/classArr.js"
import "./DotGridBackdrop.css"

export interface DotGridBackdropProps {
  /** Pin to the viewport instead of the nearest positioned ancestor (for scrolling pages). */
  fixed?: boolean
  /**
   * `showcase`: accent-colored dots, strong push and glow (demo index and category pages).
   * `subtle` (default): neutral dots, small push and faint glow for work pages; a page may tint them via `--dot-grid-color`.
   */
  variant?: "showcase" | "subtle"
}

const variantOptions: Record<NonNullable<DotGridBackdropProps["variant"]>, DotFieldOptions> = {
  showcase: { radius: 150, pushStrength: 0.55, glowBlur: 5 },
  subtle: { radius: 100, pushStrength: 0.25, glowBlur: 2.5 },
}

/**
 * Glowing dot grid; dots are pushed away from the mouse and spring back (canvas, static CSS fallback).
 * Parent needs `relative isolate` unless `fixed`.
 */
export function DotGridBackdrop(p: DotGridBackdropProps) {
  let canvas: HTMLCanvasElement | undefined
  const variant = p.variant ?? "subtle"
  onSettled(() => (canvas ? dotFieldMount(canvas, variantOptions[variant]) : undefined))
  return (
    <canvas
      ref={canvas}
      class={classArr(
        "dot-grid-backdrop",
        variant === "showcase" && "dot-grid-backdrop-showcase",
        p.fixed && "dot-grid-backdrop-fixed",
      )}
    />
  )
}
