/** True for mouse-like devices (hover + fine pointer); false on the server and on touch screens. */
export function mediaFinePointerGet(): boolean {
  if (typeof window === "undefined") return false
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches
}
