import type { MediaLayout } from "#ui/media/MediaLayout.js"

export function parallaxLayerAttrsGet(
  layout: MediaLayout | undefined,
  depthAttribute: string,
): Record<string, string | number> {
  if (layout?.depth === undefined) return {}
  return { [depthAttribute]: layout.depth }
}
