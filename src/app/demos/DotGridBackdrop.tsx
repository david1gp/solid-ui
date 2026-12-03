import "./DotGridBackdrop.css"

/** Enough 48px hover cells to cover a 4K viewport (80 × 45); extra cells are clipped. */
const cells = Array.from({ length: 80 * 45 })

/**
 * Viewport-pinned single-color dot pattern; dots near the pointer are pushed outward (pure CSS, `:hover` lenses).
 * Content wrappers that should let the pointer through to the dots need `data-dot-grid-passthrough`.
 */
export function DotGridBackdrop() {
  return (
    <div aria-hidden="true" class={"dot-grid-backdrop"}>
      {cells.map(() => (
        <span />
      ))}
    </div>
  )
}
