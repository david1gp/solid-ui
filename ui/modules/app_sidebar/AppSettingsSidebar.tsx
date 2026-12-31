import { mdiClose } from "@adaptive-ds/mdi/mdiClose.js"
import type { Element as JSXElement } from "solid-js"
import { ttt } from "#ui/i18n/ttt.js"
import { Icon } from "#ui/static/icon/Icon.jsx"
import { classArr } from "#ui/utils/classArr.js"
import type { SignalObject } from "#ui/utils/createSignalObject.js"
import type { MayHaveClass } from "#ui/utils/MayHaveClass.js"

export interface AppSettingsSidebarProps extends MayHaveClass {
  open: SignalObject<boolean>
  title: JSXElement
  children: JSXElement
}

const motion = "duration-500 ease-in-out motion-reduce:transition-none"

export function AppSettingsSidebar(p: AppSettingsSidebarProps) {
  const isOpen = () => p.open.get()
  return (
    <>
      <div
        data-app-settings-backdrop=""
        aria-hidden="true"
        data-closed={!isOpen() ? "" : undefined}
        onClick={() => p.open.set(false)}
        class={classArr(
          "absolute top-0 left-full z-30 h-full w-screen bg-black/10 dark:bg-black/30",
          "transition-opacity opacity-100 data-closed:opacity-0 data-closed:pointer-events-none",
          motion,
        )}
      />
      <aside
        aria-hidden={isOpen() ? "false" : "true"}
        inert={!isOpen()}
        onKeyDown={(e) => e.key === "Escape" && p.open.set(false)}
        class={classArr(
          "app-settings-sidebar absolute top-0 left-full z-40 h-full overflow-hidden",
          "bg-neutral-50 dark:bg-[#202124]",
          "transition-[width,opacity] w-80 aria-hidden:w-0 opacity-100 aria-hidden:opacity-0",
          "aria-[hidden=false]:border-r aria-[hidden=false]:border-neutral-200 dark:aria-[hidden=false]:border-white/10 aria-[hidden=false]:shadow-xl",
          motion,
          p.class,
        )}
      >
        <div class={"flex flex-col w-[calc(20rem-1px)] h-full"}>
          <div class={"flex items-center h-11 px-2 pl-4"}>
            <h2 class={"flex-1 min-w-0 truncate text-base font-semibold text-neutral-950 dark:text-neutral-50"}>
              {p.title}
            </h2>
            <button
              type={"button"}
              onClick={() => p.open.set(false)}
              title={ttt("Close")}
              aria-label={ttt("Close")}
              class={classArr(
                "app-settings-close flex items-center justify-center shrink-0 size-8 rounded-md cursor-pointer",
                "text-neutral-950 dark:text-neutral-50 hover:bg-black/5 dark:hover:bg-white/10",
              )}
            >
              <Icon path={mdiClose} class={"size-5"} />
            </button>
          </div>
          <div class={"flex-1 min-h-0 overflow-y-auto px-3 pb-3"}>{p.children}</div>
        </div>
      </aside>
    </>
  )
}
