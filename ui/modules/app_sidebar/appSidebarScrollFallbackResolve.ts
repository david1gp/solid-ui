export function appSidebarScrollFallbackResolve(p: {
  available: number
  fixed: number
  floors: number[]
  current: boolean
  release?: number
}): boolean {
  const need = p.fixed + p.floors.reduce((sum, floor) => sum + floor, 0)
  if (need > p.available) return true
  if (p.current && need > p.available - (p.release ?? 0)) return true
  return false
}
