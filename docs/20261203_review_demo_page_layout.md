# Demo page layout review

Reviewed the uncommitted diff across 19 demo pages against `docs/20261203_demo_page_layout.md`.

## Finding

**Preserve the table demos' inherited background and foreground.** The new `PageWrapper` changes more than layout on these four pages:

- `src/demos/table/DemoTable1R.tsx:9`
- `src/demos/table/DemoTable2R.tsx:19`
- `src/demos/table/DemoTablePagination.tsx:21`
- `src/demos/table/DemoTablePagination2.tsx:12`

Before the change these demos inherited the site's `bg-background text-foreground` (`src/routes/__root.tsx:58`). `PageWrapper` introduces a full-page `bg-gray-100 dark:bg-neutral-900` surface and `dark:text-white` (`ui/static/page/PageWrapper.tsx:13–14`, `ui/classes/classesBg.tsx:3`). The plan prefers `PageWrapper` for sizing but explicitly requires keeping existing backgrounds unless the background is the problem; the table audit identified spacing and alignment instead. The wrapper's `min-h-dvh` also makes otherwise short pagination pages exceed the viewport when stacked below the site header. Use a transparent centered layout wrapper, or explicitly neutralize the new background, foreground, and minimum height while retaining the layout improvements.

## Scope and consistency

- No copy, labels, headings, examples, demo component props, data, or handlers were added, removed, or changed. The `entries` heading and pagination alignment changes in `DemoTablePagination.tsx` are allowed re-arrangement. The `PageWrapper` `innerClass` props on input pages are layout-only.
- Both removed imports in `src/demos/interactive/DemoDialog.tsx` were used only by the replaced grid class expression. No surviving `dark:` classes were dropped; the inherited palette change above is the issue, not broken dark-mode selectors.
- The narrower input/compact-demo widths and wider table/button layouts are sensible. Optional cleanup: `src/demos/static/DemoBadge.tsx:10–11` adds a second centered container inside `PageWrapper`; the existing `innerClass` API can express the same width and spacing without the redundant wrapper. Plain wrappers on formerly transparent pages are reasonable to preserve the inherited palette.
- No new code-style violations or data, fetch, or navigation changes were identified. Existing state factories and handler placement are outside the diff.

## Verification

- `export BUN_INSTALL_CACHE_DIR=/tmp/tim/bun-cache BUN_TMPDIR=/tmp/tim/bun-tmp; bun run check` passed: TypeScript, Biome (788 files), and 123 tests across 45 files (0 failures). No baseline rerun needed.
- `git diff --check` passed. Browser verification was left to the separately assigned browser agent.
