import { cn } from "cn"
import type { MayHaveClass } from "#ui/utils/MayHaveClass.js"
import styles from "./LoaderShuffle9Squares.module.css"

export function LoaderShuffle9Squares(p: MayHaveClass) {
  return <div class={cn(p.class, styles.LoaderShuffle9Squares)} />
}
