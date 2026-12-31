export function layoutWrapperDemoIndicatorHidden(
  pathname: string,
  search: Record<string, unknown>,
  demoPath: string,
): boolean {
  return pathname.startsWith(demoPath) || "shot" in search
}
