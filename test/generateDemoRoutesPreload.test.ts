import { expect, mock, test } from "bun:test"

// The routes are only built here, never rendered. bun compiles .tsx to the dev JSX runtime, which @solidjs/web
// lacks, and the link components pull in the router, which does not load without a DOM.
void mock.module("@solidjs/web/jsx-dev-runtime", () => ({ jsxDEV: () => null, Fragment: () => null }))
void mock.module("#ui/demo_pages/LinkBlock.jsx", () => ({ LinkBlock: () => null }))
void mock.module("#ui/interactive/link/LinkButton.jsx", () => ({ LinkButtonExternal: () => null }))
void mock.module("#ui/static/layout/LayoutWrapperDemo.jsx", () => ({ LayoutWrapperDemo: () => null }))

const { generateDemoRoutes } = await import("#ui/demo_pages/generateDemoRoutes.jsx")

test("a demo route hands on the preload of its lazy component", () => {
  const preload = async () => {}
  const lazyDemo = Object.assign(() => null, { preload })
  const routes = generateDemoRoutes({ buttons: { DemoLazy: lazyDemo, DemoEager: () => null } }, "/demos", () => null)
  const component = (path: string) => routes.find((route) => route.path === path)?.component

  expect(component("/demos/buttons/DemoLazy")).toHaveProperty("preload", preload)
  expect(component("/demos/buttons/DemoEager")).not.toHaveProperty("preload")
})
