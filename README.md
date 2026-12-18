# Adaptive Solid UI

A library of reusable UI components for Solid.js projects. Built with TypeScript, Tailwind CSS, and Solid.js. Components are designed to be accessible, customizable, and easy to integrate.

[![npm version](https://badge.fury.io/js/%40adaptive-sm%2Fsolid-ui.svg)](https://badge.fury.io/js/%40adaptive-sm%2Fsolid-ui)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Solid.js](https://img.shields.io/badge/Solid.js-2.x-blue.svg)](https://www.solidjs.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.1.13-blueviolet.svg)](https://tailwindcss.com/)

Quick link

- code - https://github.com/david1gp/astro-ui
- npm - https://www.npmjs.com/package/@adaptive-ds/astro-ui
- component demo - https://adaptive-solid-ui.pages.dev/

## Features

- **Accessible Components**: Built with accessibility in mind, following ARIA standards.
- **TypeScript Support**: Fully typed for better developer experience.
- **Tailwind CSS Integration**: Styled with Tailwind for easy customization.
- **Solid.js Optimized**: Leverages Solid.js reactivity for performant UIs.
- **Modular Design**: Import only the components you need.
- **Dark Mode Ready**: Supports light and dark themes out of the box.

## Installation

You can install the package metadata from npm:

```bash
bun add @adaptive-ds/solid-ui
```

Then download the UI source locally into your project:

```bash
bunx degit https://github.com/david1gp/solid-ui/ui ui
```

This is the recommended setup for two reasons:

1. Some bundlers can end up pulling in duplicate `solid-js` instances when components are imported directly from `node_modules`.
2. Keeping the components local makes them easy to tweak, restyle, and overwrite as your design evolves, in the same spirit as `shadcn/ui`.

This version of the source kit requires **Solid 2**. If your app is on Solid 1, keep your existing copy of `ui/` until you migrate the app. Use `@solidjs/web` as `jsxImportSource` and a Solid 2 compiler (for Vite, `@solidjs/vite-plugin`).

The built package is client-only and does not support direct server-side imports. For SSR, use the recommended source-copy setup so your app's Solid compiler can build the components for the server.

When consuming the built package rather than a local source copy, import its bundled component stylesheet from your app's global stylesheet or entry point:

```css
@import "@adaptive-ds/solid-ui/solid-ui.css";
```

Install the peer dependencies for the components you use; see [`package.json`](package.json) for the version ranges. The Corvu-backed controls temporarily use `@corvu-next/dialog` and `@corvu-next/popover`. Bun apps that copy those controls should also copy the `@corvu-next/*` patches in [`patches/`](patches/) and the corresponding `patchedDependencies` and `solid-js` override from this package. Those patches repair focus restore and compatibility with the Solid 2 runtime.

## Setup: Tailwind CSS Configuration

To ensure Tailwind scans the library's source files for classes (since components are published as source without a build step), add the following `@source` directive to your project's `src/layouts/tailwind.css` (or equivalent global stylesheet):

```css
@source "/node_modules/@adaptive-ds/solid-ui/export/**/*.{astro,html,md,mdx,ts,tsx}";
```

This tells Tailwind to include classes from the library's `.tsx`, `.ts`, and other relevant files in the purge process, preventing unused classes from being purged during the build. Without it, Tailwind might not detect classes used in imported components, leading to missing styles.

## Recommended: Absolute Import Alias

It is recommended to expose your local UI folder through `package.json` `imports`, so component imports stay stable and pleasant to read.

```json
{
  "imports": {
    "#ui/*.js": "./ui/*.ts",
    "#ui/*.jsx": "./ui/*.tsx",
    "#ui/*": "./ui/*"
  }
}
```

That gives you a clean absolute import path for your local components, while still keeping the source fully editable.

## Usage Example

```tsx
import { Button } from "@adaptive-ds/solid-ui/interactive/button/Button.tsx"
import { buttonVariant } from "@adaptive-ds/solid-ui/interactive/button/buttonCva"

function MyComponent() {
  return (
    <Button variant={buttonVariant.link} onClick={() => alert("Clicked!")}>
      Click Me
    </Button>
  )
}
```

## Links

Each link primitive ships as **two explicit variants** so every call site is fully type-safe — there is no bare `LinkButton`/`LinkText`/`LinkButtonIconOnly`:

- **`*Internal`** — a typed TanStack Router `Link` (via `createLink`). `to` is **required** and checked against your route tree, and dynamic-route `params` are **enforced**. Gives client-side navigation, preload, view transitions, and active state. Requires a `RouterProvider` in scope — never render it on a non-routed surface (Storybook, SSR email). Since the library is consumed shadcn-style, your project's generated `routeTree.gen` supplies the typed `to`.
- **`*External`** — a plain styled `<a>` with a **required** `href`, no router dependency. Use it for external URLs, `mailto:`/`tel:`, `#hash`, or any runtime-built string.

`newTab` sets `target="_blank"` + `rel="noopener noreferrer"`.

The variants exist for `LinkButton`, `LinkButtonIconOnly`, and `LinkText` (e.g. `LinkButtonInternal` / `LinkButtonExternal`).

```tsx
<LinkButtonInternal to="/about">About</LinkButtonInternal>
<LinkButtonInternal to="/$" params={{ _splat: "interactive/DemoButtons" }}>Demo</LinkButtonInternal>
<LinkButtonExternal href="https://github.com/..." newTab>GitHub</LinkButtonExternal>
```

## Components

The library includes a variety of UI components organized by category:

### Interactive

- [Button](https://github.com/david1gp/solid-ui/tree/main/lib/interactive/button) - Standard and icon buttons.
- [Link](https://github.com/david1gp/solid-ui/tree/main/lib/interactive/link) - Styled links and buttons.
- [Toggle](https://github.com/david1gp/solid-ui/tree/main/lib/interactive/toggle) - Toggle switches.
- [Dialog](https://github.com/david1gp/solid-ui/tree/main/lib/interactive/dialog) - Native dialogs.
- [Toast](https://github.com/david1gp/solid-ui/tree/main/lib/interactive/toast) - Notification toasts.
- [Popover](https://github.com/david1gp/solid-ui/tree/main/lib/interactive/popover) - Simple popovers.
- [Tabs](https://github.com/david1gp/solid-ui/tree/main/lib/interactive/tabs) - Tab navigation.

### Input

- [Input](https://github.com/david1gp/solid-ui/tree/main/lib/input/input) - Text inputs.
- [Textarea](https://github.com/david1gp/solid-ui/tree/main/lib/input/textarea) - Multi-line textareas.
- [Select](https://github.com/david1gp/solid-ui/tree/main/lib/input/select) - Single and multi-selects.
- [Radio](https://github.com/david1gp/solid-ui/tree/main/lib/input/radio) - Radio switches.
- [Form](https://github.com/david1gp/solid-ui/tree/main/lib/input/form) - Form utilities.

### Table

- [Table](https://github.com/david1gp/solid-ui/tree/main/lib/table) - Data tables with sorting, pagination, and filtering.
  - Table1: Basic table.
  - Table2: Sortable table.
  - Table3: Advanced table with search and pagination.

### Static

- [Container](https://github.com/david1gp/solid-ui/tree/main/lib/static/container) - Layout wrappers and page containers.
- [Loader](https://github.com/david1gp/solid-ui/tree/main/lib/static/loaders) - Loading animations.
- [Pages](https://github.com/david1gp/solid-ui/tree/main/lib/static/pages) - Error and success pages.
- [Img](https://github.com/david1gp/solid-ui/tree/main/lib/static/img) - Optimized image component.
- [Badge](https://github.com/david1gp/solid-ui/tree/main/lib/static/badge) - Badge component.
- [Timeline](https://github.com/david1gp/solid-ui/tree/main/lib/static/timeline) - Timeline layout.

### Utils

- [Class Utilities](https://github.com/david1gp/solid-ui/tree/main/lib/utils/ui) - `cn`, `classArr` for Tailwind class management.
- [i18n](https://github.com/david1gp/solid-ui/tree/main/lib/i18n) - Basic internationalization support.
- [Arrays & Objects](https://github.com/david1gp/solid-ui/tree/main/lib/utils/arr) - Utility functions for data manipulation.

### Media (`ui/media`)

Scene components for image/video-heavy pages. Framework-generic: no assets-service dependency, images and videos come in as props or render functions. Import via `#ui/media/<Name>.js`.

- `ParallaxLayerStack` - ordered layers with scroll-depth drift and per-breakpoint boxes from `layout`; respects `prefers-reduced-motion`; reserves space (`aspectRatio`), no layout shift.
- `ScrubVideo` - scroll-progress-driven `currentTime`; poster and `fallback` for touch/coarse pointers, reduced motion and data saver; loads near the viewport.
- `LoopVideo` - muted looping video with poster, paused off-screen, `fallback` for reduced motion.
- `ResponsiveImage` - `srcset`/`sizes`/`width`/`height`, `priority` (eager + high fetch priority), `decorative`, `fit`, `anchor`.
- `scrollProgressCreate(element, options?)` - element scroll progress 0..1 as an accessor; shared by the stack and `ScrubVideo` (`progress` prop).

The `layout` of a layer is the shape the assets-service manifest exports as `<set>MediaLayout`:

```ts
type MediaLayout = {
  depth?: number // scroll drift: > 0 near (faster), < 0 far (lags)
  z?: number // stacking order, ascending
  fit?: "cover" | "contain" // default contain
  anchor?: [x: number, y: number] // percent focal point -> CSS object-position
  box?: { [breakpoint: string]: { left: number; top: number; width: number; height: number } } // percent of the scene box
}
```

`breakpoints` maps a breakpoint name to a media query (`{ phone: "(max-width: 899px)" }`) or to an `@container` query written with its prefix (`"@container scene (max-aspect-ratio: 1 / 1)"`). The first entry is the default, later matching entries override it. The components only position and move layers: the consumer supplies fade and reveal CSS (e.g. via `layerClass` / `class` and the `data-playing` attribute of the videos).

```tsx
;<ParallaxLayerStack
  layers={layers}
  breakpoints={{ desktop: "(min-width: 900px)", phone: "(max-width: 899px)" }}
  aspectRatio="16 / 9"
/>
```

For detailed API and props, see the [documentation](https://github.com/david1gp/solid-ui/tree/main/docs) or check the source in `/lib`.

## Development

### Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/david1gp/solid-ui.git
   cd solid-ui
   ```

2. Install dependencies:

   ```bash
   bun install
   ```

3. Run development server:

   ```bash
   bun run dev
   ```

### Scripts

- `bun run dev`: Start the Vite/TanStack Start development server.
- `bun run build`: Build and prerender the catalog for production.
- `bun run check`: Type-check, check formatting, and run unit tests.
- `bun run generateDemoList`: Generate demo list for components.
- `bun run publish`: Publish to npm.
- `bun run release`: Release (`ops/release.sh`). From this machine run it with `NODE_OPTIONS=--dns-result-order=ipv4first`: the Cloudflare token is IP-restricted and IPv6 requests fail.

### Project Structure

```
.
├── lib/                 # Source components
│   ├── interactive/     # Interactive elements (buttons, dialogs, etc.)
│   ├── input/           # Form inputs
│   ├── table/           # Data tables
│   ├── static/          # Static UI elements
│   ├── utils/           # Utility functions
│   └── types.d.ts       # Global types
├── src/                 # Demo app and examples
├── public/              # Static assets
├── package.json         # Dependencies and scripts
└── README.md            # This file
```

### Contributing

1. Fork the project.
2. Create a feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

### License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built on top of [Solid.js](https://www.solidjs.com/).
- Styled with [Tailwind CSS](https://tailwindcss.com/).
- Icons from [MDI](https://pictogrammers.com/library/mdi/).

For more information, visit the [GitHub repository](https://github.com/david1gp/solid-ui).
