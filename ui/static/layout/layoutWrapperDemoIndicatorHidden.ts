/** Whether a demo layout hides the Tailwind breakpoint badge: on the demo base path and on `?shot` screenshot runs. */
export function layoutWrapperDemoIndicatorHidden(
  pathname: string,
  search: Record<string, unknown>,
  demoPath: string,
): boolean {
  return pathname.startsWith(demoPath) || "shot" in search
}
