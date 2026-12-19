import type { ParallaxLayerSpec } from "#ui/media/ParallaxLayerSpec.js"
import { ParallaxLayerStack } from "#ui/media/ParallaxLayerStack.jsx"
import { ScrollProgress } from "#ui/media/ScrollProgress.jsx"

const breakpoints = { phone: "(max-width: 899px)", desktop: "(min-width: 900px)" }

function svg(fill: string, label: string): string {
  const body = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360"><rect width="640" height="360" rx="24" fill="${fill}"/><text x="320" y="190" font-size="40" text-anchor="middle" fill="white" font-family="sans-serif">${label}</text></svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(body)}`
}

const layers: ParallaxLayerSpec[] = [
  {
    id: "far",
    layout: {
      depth: -0.45,
      z: 0,
      fit: "cover",
      box: {
        phone: { left: 0, top: 0, width: 100, height: 100 },
        desktop: { left: 0, top: 0, width: 100, height: 100 },
      },
    },
    image: { src: svg("#334155", "far (depth -0.45)"), width: 640, height: 360 },
  },
  {
    id: "mid",
    layout: {
      depth: 0.2,
      z: 1,
      box: {
        phone: { left: 10, top: 40, width: 80, height: 30 },
        desktop: { left: 8, top: 30, width: 40, height: 45 },
      },
    },
    image: { src: svg("#0f766e", "mid (0.2)"), width: 640, height: 360 },
  },
  {
    id: "near",
    layout: {
      depth: 1,
      z: 2,
      box: {
        phone: { left: 40, top: 70, width: 55, height: 25 },
        desktop: { left: 56, top: 50, width: 36, height: 40 },
      },
    },
    image: { src: svg("#be123c", "near (1)"), width: 640, height: 360 },
  },
]

export function DemoParallaxLayerStack() {
  return (
    <div class="p-4">
      <h1 class="text-3xl font-bold mb-2">Parallax layer stack</h1>
      <p class="mb-6">
        Scroll: layers drift by depth, boxes switch at 900px. With reduced motion they rest at their boxes.
      </p>
      <div style={{ height: "40vh" }} />
      <ParallaxLayerStack
        layers={layers}
        breakpoints={breakpoints}
        aspectRatio={{ phone: "4 / 5", desktop: "16 / 9" }}
        class="overflow-hidden rounded-lg"
      />
      <div style={{ height: "60vh" }} />
      <h2 class="text-2xl font-bold mb-2">Scroll progress</h2>
      <ScrollProgress class="rounded-lg bg-slate-100 p-8 dark:bg-slate-800">
        {(progress) => (
          <div>
            <div>progress: {progress().toFixed(2)}</div>
            <div class="mt-2 h-2 rounded-[0.25rem] bg-slate-300">
              <div class="h-2 rounded-[0.25rem] bg-teal-600" style={{ width: `${progress() * 100}%` }} />
            </div>
          </div>
        )}
      </ScrollProgress>
      <div style={{ height: "60vh" }} />
    </div>
  )
}
