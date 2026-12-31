export function DemoAppSidebarFontPreview(p: { size: number }) {
  return (
    <span aria-hidden="true" class={"font-semibold leading-none"} style={{ "font-size": `${p.size}px` }}>
      Aa
    </span>
  )
}
