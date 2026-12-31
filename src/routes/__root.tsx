import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/solid-router"
import { type Element, Loading } from "solid-js"
import { DemoNoticePopup } from "#src/app/demo_notice/DemoNoticePopup.jsx"
import { DemosNotFound } from "#src/app/demos/DemoViews.jsx"
import { pageMeta, siteName, softwareSourceCodeJsonLd, websiteJsonLd } from "#src/lib/seo.js"
import "../tailwind.css"

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
      { name: "theme-color", content: "#222326" },
      ...pageMeta({ title: siteName, path: "/" }),
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/logo.svg" },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(websiteJsonLd()),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(softwareSourceCodeJsonLd()),
      },
    ],
  }),
  component: () => <Outlet />,
  shellComponent: RootDocument,
  notFoundComponent: DemosNotFound,
})

const speculationRules = JSON.stringify({
  prerender: [{ where: { href_matches: "/*" }, eagerness: "moderate" }],
})

const themeBootScript = `(function(){try{var t=localStorage.getItem('theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;if(t==='dark'||((t==='os'||!t)&&d)){document.documentElement.classList.add('dark')}}catch(e){}})();`

const chunkReloadScript = `window.addEventListener('vite:preloadError',function(e){try{var k='chunk-reload',l=+sessionStorage.getItem(k)||0;if(Date.now()-l<60000)return;sessionStorage.setItem(k,String(Date.now()));e.preventDefault();location.reload()}catch(_){}});`

function RootDocument(props: { children: Element }) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <script>{themeBootScript}</script>
        <script>{chunkReloadScript}</script>
        <script type="speculationrules">{speculationRules}</script>
        <HeadContent />
      </head>
      <body class="min-h-dvh w-full font-sans antialiased text-foreground bg-background">
        <div class="flex flex-col min-h-dvh w-full">
          <Loading>{props.children}</Loading>
        </div>
        <DemoNoticePopup />
        <Scripts />
      </body>
    </html>
  )
}
