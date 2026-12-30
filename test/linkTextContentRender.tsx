import { renderToString } from "@solidjs/web"
import { LinkTextExternal } from "#ui/interactive/link/LinkText.jsx"

export function linkTextContentRender() {
  return {
    children: renderToString(() => <LinkTextExternal href="#a">Children text</LinkTextExternal>),
    element: renderToString(() => (
      <LinkTextExternal href="#a">
        <em>Nested text</em>
      </LinkTextExternal>
    )),
    innerHtml: renderToString(() => <LinkTextExternal href="#a" innerHTML="Heading <em>text</em>" />),
  }
}
