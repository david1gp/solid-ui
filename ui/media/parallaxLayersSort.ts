import type { MediaLayout } from "#ui/media/MediaLayout.js"

export function parallaxLayersSort<T extends { readonly layout?: MediaLayout }>(layers: readonly T[]): T[] {
  return layers
    .map((layer, index) => ({ layer, index }))
    .sort((a, b) => (a.layer.layout?.z ?? 0) - (b.layer.layout?.z ?? 0) || a.index - b.index)
    .map((entry) => entry.layer)
}
