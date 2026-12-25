import { For } from "solid-js"
import { mdiFormatAlignCenter } from "@adaptive-ds/mdi/mdiFormatAlignCenter.js"
import { mdiFormatAlignLeft } from "@adaptive-ds/mdi/mdiFormatAlignLeft.js"
import { mdiFormatAlignRight } from "@adaptive-ds/mdi/mdiFormatAlignRight.js"
import { mdiFormatBold } from "@adaptive-ds/mdi/mdiFormatBold.js"
import { mdiFormatItalic } from "@adaptive-ds/mdi/mdiFormatItalic.js"
import { mdiFormatUnderline } from "@adaptive-ds/mdi/mdiFormatUnderline.js"
import { toastAdd } from "#ui/interactive/toast/toastAdd.js"
import { toastVariant } from "#ui/interactive/toast/toastVariant.js"
import { ToggleButton } from "#ui/interactive/toggle/ToggleButton.jsx"
import { Icon } from "#ui/static/icon/Icon.jsx"
import { createSignalObject } from "#ui/utils/createSignalObject.js"

export function DemoToggle() {
  return (
    <div class="p-4">
      <h1 class="text-3xl font-bold mb-6">Toggle Button Demo</h1>
      <div class="space-y-8">
        <BasicToggleDemo />
        <TextFormattingDemo />
        <MultipleToggleDemo />
        <ToggleWithStateDemo />
      </div>
    </div>
  )
}

function BasicToggleDemo() {
  const pressedSignal = createSignalObject(false)

  return (
    <div>
      <h2 class="text-2xl font-bold mb-4">Basic Toggle</h2>
      <div class="flex items-center gap-4">
        <ToggleButton
          pressedSignal={pressedSignal}
          title="Toggle Bold"
          onPressedChange={(pressed) => {
            toastAdd({
              title: `Toggle ${pressed ? "pressed" : "released"}`,
              variant: toastVariant.info,
            })
          }}
        >
          Bold
        </ToggleButton>
        <span class="text-sm text-muted-foreground">State: {pressedSignal.get() ? "Pressed" : "Released"}</span>
      </div>
    </div>
  )
}

function TextFormattingDemo() {
  const boldPressed = createSignalObject(false)
  const italicPressed = createSignalObject(false)
  const underlinePressed = createSignalObject(false)

  return (
    <div>
      <h2 class="text-2xl font-bold mb-4">Text Formatting</h2>
      <div class="flex items-center gap-2 p-4 border rounded-lg">
        <ToggleButton pressedSignal={boldPressed} title="Bold" aria-label="Bold">
          <Icon path={mdiFormatBold} class="size-5" />
        </ToggleButton>
        <ToggleButton pressedSignal={italicPressed} title="Italic" aria-label="Italic">
          <Icon path={mdiFormatItalic} class="size-5" />
        </ToggleButton>
        <ToggleButton pressedSignal={underlinePressed} title="Underline" aria-label="Underline">
          <Icon path={mdiFormatUnderline} class="size-5" />
        </ToggleButton>
      </div>
      <div class="mt-2 text-sm text-muted-foreground">
        Formatting: {boldPressed.get() ? "B" : ""}
        {italicPressed.get() ? "I" : ""}
        {underlinePressed.get() ? "U" : ""}
      </div>
    </div>
  )
}

function MultipleToggleDemo() {
  const toggles = [
    {
      id: "left",
      pressed: createSignalObject(false),
      icon: mdiFormatAlignLeft,
      label: "Left",
    },
    {
      id: "center",
      pressed: createSignalObject(false),
      icon: mdiFormatAlignCenter,
      label: "Center",
    },
    {
      id: "right",
      pressed: createSignalObject(false),
      icon: mdiFormatAlignRight,
      label: "Right",
    },
  ]

  const handleToggleChange = (toggleId: string, pressed: boolean) => {
    // Ensure only one alignment is selected at a time
    toggles.forEach((toggle) => {
      if (toggle.id !== toggleId) {
        toggle.pressed.set(false)
      }
    })

    toastAdd({
      title: `${toggleId} alignment ${pressed ? "selected" : "deselected"}`,
      variant: toastVariant.info,
    })
  }

  return (
    <div>
      <h2 class="text-2xl font-bold mb-4">Multiple Toggle (Single Selection)</h2>
      <div class="flex items-center gap-2">
        <For each={toggles}>
          {(toggle) => (
            <ToggleButton
              pressedSignal={toggle.pressed}
              title={`Align ${toggle.label}`}
              onPressedChange={(pressed) => handleToggleChange(toggle.id, pressed)}
            >
              {toggle.label}
            </ToggleButton>
          )}
        </For>
      </div>
    </div>
  )
}

function ToggleWithStateDemo() {
  const pressedSignal = createSignalObject(true)

  return (
    <div>
      <h2 class="text-2xl font-bold mb-4">Toggle with Initial State</h2>
      <div class="space-y-4">
        <div class="flex items-center gap-4">
          <ToggleButton pressedSignal={pressedSignal} title="Feature Toggle">
            Enable Feature
          </ToggleButton>
          <span class="text-sm text-muted-foreground">Feature is {pressedSignal.get() ? "enabled" : "disabled"}</span>
        </div>

        <div class="mt-4 p-4 border rounded-lg bg-gray-50 dark:bg-neutral-900/20">
          <h3 class="font-semibold mb-2">Feature Content</h3>
          <p>This content is {pressedSignal.get() ? "visible" : "hidden"} based on the toggle state.</p>
        </div>
      </div>
    </div>
  )
}
