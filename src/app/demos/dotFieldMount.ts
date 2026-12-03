/** Dot spacing in CSS px; must match `--dot-grid-gap` in DotGridBackdrop.css (static fallback). */
const gap = 24
/** Spring pulling a dot back to its grid position. */
const spring = 0.022
/** Velocity kept per frame (lower = more damping). */
const friction = 0.8
/** Dot radius in CSS px. */
const dotRadius = 1.6

export interface DotFieldOptions {
  /** Pointer influence radius in CSS px. */
  radius: number
  /** Outward push per frame at the pointer, falling off linearly to 0 at `radius`. */
  pushStrength: number
  /** Glow blur radius around each dot in CSS px. */
  glowBlur: number
}

/**
 * Draws the orange dot grid over the whole `canvas` box (fixed viewport or a container) and pushes dots away from
 * the mouse; they spring back.
 * The frame loop runs only while dots move (a resting mouse keeps its dent without redrawing). Returns a cleanup function.
 */
export function dotFieldMount(canvas: HTMLCanvasElement, options: DotFieldOptions): () => void {
  const ctx = canvas.getContext("2d")
  if (!ctx) return () => {}
  const { radius, pushStrength, glowBlur } = options
  /** Half size of the pre-rendered dot sprite (dot + glow) in CSS px. */
  const spriteHalf = dotRadius + glowBlur * 1.5
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

  let width = 0
  let height = 0
  let homes = new Float32Array(0)
  let positions = new Float32Array(0)
  let velocities = new Float32Array(0)
  let color = ""
  let dpr = 1
  /** Pre-rendered glowing dot; drawImage per dot is far cheaper than shadowBlur on every frame. */
  const sprite = document.createElement("canvas")
  const pointer = { x: 0, y: 0, active: false }
  let frame = 0

  function resize() {
    dpr = Math.min(2, window.devicePixelRatio || 1)
    spriteRender()
    width = canvas.clientWidth
    height = canvas.clientHeight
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

  /** Reads the dot color (CSS `color`, may follow a page accent); returns whether it changed. */
  function readColor(): boolean {
    const next = getComputedStyle(canvas).color
    if (next === color) return false
    color = next
    return true
  }

  function spriteRender() {
    const size = Math.ceil(spriteHalf * 2 * dpr)
    sprite.width = size
    sprite.height = size
    const sctx = sprite.getContext("2d")
    if (!sctx) return
    sctx.scale(dpr, dpr)
    sctx.fillStyle = color
    sctx.shadowColor = color
    sctx.shadowBlur = glowBlur * dpr
    sctx.beginPath()
    sctx.arc(spriteHalf, spriteHalf, dotRadius, 0, Math.PI * 2)
    sctx.fill()
    // Second pass without shadow keeps the core crisp on top of the halo.
    sctx.shadowColor = "transparent"
    sctx.fill()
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
    const size = spriteHalf * 2
    for (let i = 0; i < positions.length; i += 2) {
      ctx.drawImage(sprite, positions[i]! - spriteHalf, positions[i + 1]! - spriteHalf, size, size)
    }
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
    if (frame || reducedMotion || document.hidden) return
    frame = requestAnimationFrame(loop)
  }

  function onPointerMove(event: PointerEvent) {
    if (event.pointerType !== "mouse") return
    const rect = canvas.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    // Far outside the canvas (e.g. a container backdrop elsewhere on the page): nothing to push.
    if (x < -radius || y < -radius || x > rect.width + radius || y > rect.height + radius) {
      if (pointer.active) onPointerLeave()
      return
    }
    pointer.x = x
    pointer.y = y
    pointer.active = true
    wake()
  }

  function onPointerLeave() {
    pointer.active = false
    wake()
  }

  let resizeTimer = 0
  const resizeObserver = new ResizeObserver(() => {
    clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(resize, 150)
  })

  // Theme switch (`.dark` on <html>) or a page accent change (inline `--app-sidebar-accent` etc.) can change the
  // dot color; repaint only when the resolved color actually differs.
  const themeObserver = new MutationObserver(() => {
    if (!readColor()) return
    spriteRender()
    draw()
  })
  themeObserver.observe(document.documentElement, {
    attributes: true,
    subtree: true,
    attributeFilter: ["class", "style"],
  })

  readColor()
  resize()
  canvas.dataset.ready = ""
  resizeObserver.observe(canvas)
  if (!reducedMotion) {
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    document.documentElement.addEventListener("pointerleave", onPointerLeave)
    window.addEventListener("blur", onPointerLeave)
  }

  return () => {
    cancelAnimationFrame(frame)
    clearTimeout(resizeTimer)
    themeObserver.disconnect()
    resizeObserver.disconnect()
    window.removeEventListener("pointermove", onPointerMove)
    document.documentElement.removeEventListener("pointerleave", onPointerLeave)
    window.removeEventListener("blur", onPointerLeave)
  }
}
