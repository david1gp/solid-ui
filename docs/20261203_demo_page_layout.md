# Demo page layout cleanup

## Goal

Several demo subpages of https://adaptive-solid-ui.pages.dev/ (all categories except **Modules**) look
unorganized: content glued to the top-left corner (x=0, directly under the header), no spacing between
examples, controls scattered at opposite edges, full-bleed controls. Fix the layout so these pages look
like the well-organized reference pages.

## Hard rules (user requirement)

- **Do not delete or change any content.** No text edits, no new headings/labels/descriptions, no removed
  examples, no changed props/behavior/data of demoed components.
- **Only move / arrange**: wrapper `<div>`s, layout classes (container, `mx-auto`, `max-w-*`, padding,
  `flex`/`grid`, `gap-*`, `items-*`, `justify-*`, `flex-wrap`), and re-grouping existing elements next
  to each other. Light neutral grouping (e.g. `rounded-xl border border-border/50 p-4` panel around an
  existing example) is allowed when it improves grouping.
- Never touch `src/demos/modules/**` and never touch library code under `ui/**` (demo files only).
- Dark mode must still work (use theme-aware classes, keep existing `dark:` classes).

## Target layout pattern

Match the reference pages (`src/demos/input/DemoSelectSingle.tsx`, `src/demos/static/DemoTimeline.tsx`,
`src/demos/composite/DemoSearchBox.tsx`) and the site header container:

- Content is horizontally centered and constrained: prefer the existing `PageWrapper`
  (`#ui/static/page/PageWrapper.jsx`, inner `max-w-7xl mx-auto p-4`) when the demo has no wrapper yet; for
  narrow form-like demos (single inputs/selects) a narrower column (`max-w-2xl`/`max-w-3xl` `mx-auto`) is
  better than full width.
- Vertical rhythm between existing examples: `flex flex-col gap-6`/`gap-8` (or `space-y-*`).
- Related controls of one example sit together (e.g. a table's controls directly grouped with its
  table/pagination, not at opposite viewport edges) — re-arranging only.
- Some top padding so content is not glued under the header (`py-6`/`p-4`).
- Keep each page's existing background behavior unless it is the problem.

## Pages to fix (from desktop audit at 1440x900)

| Category | Demo file (src/demos/...) | Problem |
|---|---|---|
| input | DemoSelectMultiple | single wide control at top, full width |
| input | DemoNumberInput | examples at upper left in wide empty canvas |
| input | DemoCheckMultiple | dense grid glued under header |
| input | DemoSelectSingleNative | full-width select alone at top |
| input | DemoCheckBoolean | controls packed into upper-left corner |
| input | DemoInputDatalist | inputs span full width |
| input | DemoCheckSingle | grid pressed against top |
| input | DemoSwitchSingle | dense matrix, no separation between examples |
| input | DemoInputS | example at extreme upper left, full-width input |
| interactive | DemoButtons | dense matrices, tightly packed groups |
| interactive | DemoPopover | triggers top-left, alignment examples stretched full width |
| interactive | DemoDialog | tiny triggers spread along the top |
| static | DemoLoaders | three loaders scattered, first at x=0 |
| static | DemoBadge | badge grid glued to top |
| static | DemoBadges | small inline row at upper left |
| table | DemoTable2R | controls detached above full-bleed table |
| table | DemoTable1R | full-width table directly under header, no container |
| table | DemoTablePagination2 | indicator and controls at opposite edges |
| table | DemoTablePagination | controls scattered on opposite sides |

Other pages in these categories were judged OK; only touch them if their content is likewise flush at x=0.

## Verification

- Type check: `bunx tsc --noEmit -p .` ; format: `bunx biome format --write <changed files>`.
- Do NOT run `bun run test` per small change; the main agent runs `bun run check` once at the end.
- Visual: dev server per worker on its own port: `bunx vite dev --port <PORT> --strictPort` (background,
  stop when done). URL pattern `http://localhost:<PORT>/<category>/<DemoKey>`. Verify via a `browser`
  subagent at 1440x900 and 390x844 (mobile), light + dark, and confirm content is unchanged (same texts,
  same number of examples) and interactive behavior still works (open popover/dialog, paginate, etc.).

## Tasks

1. input category pages — status: open
2. interactive + static pages — status: open
3. table pages — status: open
4. final check, review, commit, merge, deploy — status: open
