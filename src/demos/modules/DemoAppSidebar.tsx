import { DemoShapesBackdrop } from "#src/app/demos/DemoShapesBackdrop.jsx"
import { DemoAppSidebarShell } from "./DemoAppSidebarShell.jsx"
import { demoAppSidebarStateCreate } from "./demoAppSidebarStateCreate.js"
import "./DemoAppSidebar.css"

/** Sidebar Simple: the app sidebar demo in the flat library look. */
export function DemoAppSidebar() {
  const state = demoAppSidebarStateCreate({ accentColor: "#2563eb" })
  return (
    <DemoAppSidebarShell
      state={state}
      class={"demo-app-sidebar-page bg-background dark:bg-[#222326]"}
      persistKey={"demo-app-sidebar-collapsed"}
      logo={
        <span
          class={
            "flex items-center justify-center size-6 rounded-md bg-black text-white text-sm font-bold dark:bg-white dark:text-black"
          }
        >
          C
        </span>
      }
      brand={
        <>
          Atlas<span class={"text-blue-600"}>.</span>
        </>
      }
      backdrop={<DemoShapesBackdrop />}
      cardClass={"border-neutral-200 bg-neutral-50 dark:border-white/5 dark:bg-[#292A2D]"}
      saveBarClass={"bg-background/80 dark:bg-[#222326]/80"}
    />
  )
}
