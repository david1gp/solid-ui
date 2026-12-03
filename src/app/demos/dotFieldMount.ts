/** Dot spacing in CSS px; must match `--dot-grid-gap` in DotGridBackdrop.css (static fallback). */
const gap = 24
/** Pointer influence radius in CSS px. */
const radius = 150
/** Outward push per frame at the pointer, falling off linearly to 0 at `radius`. */
const pushStrength = 0.55
/** Spring pulling a dot back to its grid position. */
const spring = 0.022
/** Velocity kept per frame (lower = more damping). */
const friction = 0.8
/** Dot radius in CSS px. */
const dotRadius = 1.6

/**
 * Draws the orange dot grid on `canvas` (fixed, full viewport) and pushes dots away from the mouse; they spring back.
 * The frame loop runs only while dots move (a resting mouse keeps its dent without redrawing). Returns a cleanup function.
 */
export function dotFieldMount(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext("2d")
  if (!ctx) return () => {}
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

  let width = 0
  let height = 0
  let homes = new Float32Array(0)
  let positions = new Float32Array(0)
  let velocities = new Float32Array(0)
  let color = ""
  const pointer = { x: 0, y: 0, active: false }
  let frame = 0

  function resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    width = window.innerWidth
    height = window.innerHeight
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
    const cols = Math.ceil(width / gap) + 1
    const rows = Math.ceil(height / gap) + 1
    homes = new Float32Array(cols * rows * 2)
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = (r * cols + c) * 2
        homes[i] = c * gap
        homes[i + 1] = r * gap
      }
    }
    positions = homes.slice()
    velocities = new Float32Array(homes.length)
    draw()
  }

  function readColor() {
    color = getComputedStyle(canvas).color
  }

  /** Advances the simulation one frame; returns whether any dot is still moving. */
  function step(): boolean {
    let moving = false
    const r2 = radius * radius
    for (let i = 0; i < positions.length; i += 2) {
      const x = positions[i]!
      const y = positions[i + 1]!
      let vx = velocities[i]! * friction + (homes[i]! - x) * spring
      let vy = velocities[i + 1]! * friction + (homes[i + 1]! - y) * spring
      if (pointer.active) {
        const dx = x - pointer.x
        const dy = y - pointer.y
        const d2 = dx * dx + dy * dy
        if (d2 < r2) {
          const d = Math.sqrt(d2) || 1
          const force = (1 - d / radius) * pushStrength * 2
          vx += (dx / d) * force
          vy += (dy / d) * force
        }
      }
      velocities[i] = vx
      velocities[i + 1] = vy
      positions[i] = x + vx
      positions[i + 1] = y + vy
      if (!moving && (Math.abs(vx) > 0.01 || Math.abs(vy) > 0.01)) moving = true
    }
    return moving
  }

  function draw() {
    if (!ctx) return
    ctx.clearRect(0, 0, width, height)
    ctx.fillStyle = color
    ctx.beginPath()
    for (let i = 0; i < positions.length; i += 2) {
      const x = positions[i]!
      const y = positions[i + 1]!
      ctx.moveTo(x + dotRadius, y)
      ctx.arc(x, y, dotRadius, 0, Math.PI * 2)
    }
    ctx.fill()
  }

  function loop() {
    frame = 0
    const moving = step()
    // Settled without a pointer: snap the sub-pixel remainder home.
    if (!moving && !pointer.active) positions.set(homes)
    draw()
    if (moving) frame = requestAnimationFrame(loop)
  }

  function wake() {
    if (!frame && !reducedMotion && !document.hidden) frame = requestAnimationFrame(loop)
  }

  function onPointerMove(event: PointerEvent) {
    if (event.pointerType !== "mouse") return
    pointer.x = event.clientX
    pointer.y = event.clientY
    pointer.active = true
    wake()
  }

  function onPointerLeave() {
    pointer.active = false
    wake()
  }

  let resizeTimer = 0
  function onResize() {
    clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(resize, 150)
  }

  // Theme switch toggles `.dark` on <html>; repaint in the new dot color.
  const themeObserver = new MutationObserver(() => {
    readColor()
    draw()
  })
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

  readColor()
  resize()
  canvas.dataset.ready = ""
  window.addEventListener("resize", onResize)
  if (!reducedMotion) {
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    document.documentElement.addEventListener("pointerleave", onPointerLeave)
    window.addEventListener("blur", onPointerLeave)
  }

  return () => {
    cancelAnimationFrame(frame)
    clearTimeout(resizeTimer)
    themeObserver.disconnect()
    window.removeEventListener("resize", onResize)
    window.removeEventListener("pointermove", onPointerMove)
    document.documentElement.removeEventListener("pointerleave", onPointerLeave)
    window.removeEventListener("blur", onPointerLeave)
  }
}
