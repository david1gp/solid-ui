import type { MediaLayout } from "#ui/media/MediaLayout.js"

/** Attributes the drift reads: the depth under the stack's depth attribute (none for layers at rest). */
export function parallaxLayerAttrsGet(
  layout: MediaLayout | undefined,
  depthAttribute: string,
): Record<string, string | number> {
  if (layout?.depth === undefined) return {}
  return { [depthAttribute]: layout.depth }
}
