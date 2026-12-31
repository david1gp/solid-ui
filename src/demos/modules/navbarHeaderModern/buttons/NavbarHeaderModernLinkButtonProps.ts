import { type ComponentProps } from "@solidjs/web"
import type { NavbarHeaderModernButtonCvaProps } from "#src/demos/modules/navbarHeaderModern/buttons/navbarHeaderModernButtonCva.js"
import type { MayHaveIsLoading } from "#ui/utils/MayHaveIsLoading.js"

export interface NavbarHeaderModernButtonAnchorProps
  extends ComponentProps<"a">, NavbarHeaderModernButtonCvaProps, MayHaveIsLoading {
  newTab?: boolean
  icon?: string
  iconRight?: string
  iconClass?: string
}
