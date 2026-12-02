/** "Aa" glyph at a fixed px size, so the font size tiles do not scale themselves. */
export function DemoAppSidebarFontPreview(p: { size: number }) {
  return (
    <span aria-hidden="true" class={"font-semibold leading-none"} style={{ "font-size": `${p.size}px` }}>
      Aa
    </span>
  )
}
