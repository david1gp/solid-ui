import { cn } from "cn"
import type { MayHaveClass } from "#ui/utils/MayHaveClass.js"
import styles from "./LoaderShuffle4Dots.module.css"

export function LoaderShuffle4Dots(p: MayHaveClass) {
  return <div class={cn(p.class, styles.LoaderShuffle4Dots)} />
}
