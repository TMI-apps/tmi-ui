# @tmi-packages/ui

Shared UI primitives for React 19 + MUI 7.

**Maintained by TMI Publishing B.V.** · Source: [TMI-apps/tmi-ui](https://github.com/TMI-apps/tmi-ui)

**License:** [MIT](./LICENSE) · **Release notes:** [CHANGELOG.md](./CHANGELOG.md)

**Security:** [SECURITY.md](./SECURITY.md)

There is **no SLA** for issues or pull requests; responses are best-effort.

**Install:** `pnpm add @tmi-packages/ui` — details in **[docs/installation.md](./docs/installation.md)**. Checklist: **[docs/consumer-setup.md](./docs/consumer-setup.md)** (includes **adopt skill** copy). **TMI table API:** [§ TMI table](#tmi-table). Releases: **[docs/release-flow.md](./docs/release-flow.md)**. **Local component workshop:** `pnpm playground` (maintainers).

**Integrating in an app?** Copy `.agents/skills/adopt-from-tmi-ui` from this package into your app after install and every bump — see [consumer-setup](./docs/consumer-setup.md#5-adopt-skill-cursor).

Extract-complete table surface is **`1.3.x`**. Do not look for a `0.5.0` tag.

## Contents

| Component               | Since    | Peer deps beyond core (install vs runtime)                                                                                                      |
| ----------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `ThumbnailPill`         | `0.1.0`  | `react-router-dom` **optional at install**; **required at runtime** when `to` is used                                                           |
| `VideoEmbedModal`       | `0.2.0`  | `@mui/icons-material` (uses `@mui/icons-material/Close`)                                                                                        |
| `PersistentStepperList` | `0.4.0`  | `@mui/icons-material` (expand + check); optional `theme.checklist` (see `src/theme.ts`)                                                         |
| Autocomplete family     | `1.6.0`  | `@mui/icons-material`; wrap hosts with `PortaledOverlayStackProvider`; `createTmiTableTheme` for `tmiPrimaryContained`                          |
| `textToStepperItems`    | `0.4.0`  | (parser only — no MUI)                                                                                                                          |
| `usePersistentSteps`    | `0.4.0`  | (hook only — `localStorage`)                                                                                                                    |
| TMI table (full grid)   | `1.3.0`+ | TanStack table/virtual and `@dnd-kit/*` **optional at install**; **required at compile/runtime** if you import grid APIs. `createTmiTableTheme` |

Exported types are the contract (`dist/index.d.ts`, `src/index.ts`). Prop surfaces: `ThumbnailPill` / `VideoEmbedModal` source; TMI table → [§ TMI table](#tmi-table). Prefer `TMITable` over deprecated `DatabaseViewer`.

## Install

```bash
pnpm add @tmi-packages/ui
```

Public npm; no GitHub Packages token. Pin `^1.3.0` (or later `1.3.x`) for the grid.

### Vite

```ts
optimizeDeps: {
  include: ["@tmi-packages/ui"],
},
```

**Never** `exclude` this package. Excluding it pulls CJS `react-is` / a raw `.pnpm` MUI copy and named exports fail in `pnpm dev`.

## Peer dependencies

Your consuming app must already ship compatible **majors** of these. Mismatches should be reported to this repository rather than patched with `--force`.

`peerDependenciesMeta.optional` means the **package manager may not fail install** if the peer is missing. It does **not** mean those modules are loaded lazily. Importing `TMITable` / dnd / `ThumbnailPill` `to=` still requires the matching peer at compile and runtime.

| Package                   | Required range | Install  | Runtime when                             |
| ------------------------- | -------------- | -------- | ---------------------------------------- |
| `react`                   | `^19.2.0`      | required | always                                   |
| `react-dom`               | `^19.2.0`      | required | always                                   |
| `@mui/material`           | `^7.3.6`       | required | always                                   |
| `@mui/icons-material`     | `^7.3.6`       | required | `VideoEmbedModal`, stepper, Autocomplete |
| `@emotion/react`          | `^11.14.0`     | required | always                                   |
| `@emotion/styled`         | `^11.14.1`     | required | always                                   |
| `react-router-dom`        | `^7.11.0`      | optional | `ThumbnailPill` with `to`                |
| `@tanstack/react-table`   | `^8.21.3`      | optional | `TMITable` / table helpers               |
| `@tanstack/react-virtual` | `3.13.24`      | optional | `TMITable` virtualization                |
| `@dnd-kit/core`           | `^6.3.1`       | optional | row reorder (`TmiRowReorderDndProvider`) |
| `@dnd-kit/sortable`       | `^10.0.0`      | optional | row reorder                              |
| `@dnd-kit/utilities`      | `^3.2.2`       | optional | row reorder                              |

## Verify the install

```bash
pnpm ls @tmi-packages/ui
```

Confirm `node_modules/@tmi-packages/ui/dist/index.js` and `node_modules/@tmi-packages/ui/dist/index.d.ts` exist.

## TMI table

This section is the **public-API SSOT** for the grid. Types in `dist/index.d.ts` win if this page lags.

### Integration ledger

Read with the [adopt skill](.agents/skills/adopt-from-tmi-ui/SKILL.md). Infer a profile (`browse-only` vs `workspace+detail`), wire package APIs below, then **skip-walk** every unwired row with the human.

| Capability          | Package API                                                                         | If skipped                                                  |
| ------------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Browse grid         | `TMITable` + `columns` + `serverInfinite`                                           | Do not build a custom grid / fork TanStack in the app       |
| Workspace shell     | `TMITableWorkspace` (`leftHeader`, `table`, `detailPanel`)                          | Do not build a custom split layout                          |
| Client list         | `staticClientVirtualizedList(n)`                                                    | Do not hand-roll infinite scroll for all-client data        |
| Server infinite     | `serverInfinite` (`TMITableServerInfinite`)                                         | Do not paginate `data` inside the app table wrapper         |
| Tree rows           | `tree` / `getSubRows`                                                               | Do not build a parallel tree UI                             |
| Row reorder         | `TmiRowReorderDndProvider` + `rowReorder` (`dropPlacement`)                         | Do not add a second DnD context for the grid                |
| Row thumbnail       | `TableRowThumbnailShell` with `imgLoading="eager"` when the table uses `rowReorder` | Do not remount the cell after drop to unstick a lazy image  |
| Row selection       | `selection` / `enableRowSelection`                                                  | Do not build custom multi-select chrome (export stays app)  |
| Filter prompt       | `filterPromptActive` on workspace                                                   | Do not hide the table with ad-hoc empty states              |
| Pinned create row   | `rowCreate` (`onCreate` returns row id)                                             | Do not inject a fake `data` row or reuse `ListRowAddButton` |
| Optimistic feedback | `OptimisticTableFeedbackProvider`                                                   | Do not duplicate pending-row snackbar logic                 |
| Detail hero / edit  | `TMITableDetailEditPanel`, `DetailPanelHeroHeader`                                  | Do not rebuild hero chrome                                  |
| Compact detail head | `headerVariant: "compact"` (see Detail header variants)                             | Do not build an app-side header above the panel             |
| Overlay z-index     | `usePortaledOverlayPopperZIndex` from **this package**                              | Do not add a second `PortaledOverlayStack` context          |
| Vite dev            | `optimizeDeps.include: ["@tmi-packages/ui"]`                                        | Do not exclude the package                                  |
| Fill height         | omit `maxHeight` (or `false` for nested)                                            | Do not call deprecated `useTMITableMaxHeight` for fill      |
| Load debug          | `debug.onTableLoadSettled: logTableLoadSummary`                                     | Do not wrap `TMITable` in an app logger component           |
| Theme               | `createTmiTableTheme`                                                               | Do not duplicate hero/workspace/`tmiPrimaryContained` keys  |
| Subpath import      | `@tmi-packages/ui/table`                                                            | Also `import "@tmi-packages/ui"` once for theme types       |
| Optional peers      | TanStack / `@dnd-kit/*` optional at **install**                                     | Still required at runtime if you import the grid            |
| **Out of package**  | edit session, xlsx export, feature columns, RPC                                     | Stay in the app — do not move into wrappers                 |

### Public exports

| Area          | Symbols                                                                                                                                                      |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Grid          | `TMITable`, `DatabaseViewer` (deprecated alias), `staticClientVirtualizedList`                                                                               |
| Workspace     | `TMITableWorkspace`, layout hooks/contexts (`useDatabaseViewerMaxHeight` / `useTMITableMaxHeight` deprecated for fill-height; omit `maxHeight` instead)      |
| Detail / hero | `TMITableDetailEditPanel`, `DetailPanelHeroHeader`, `DetailPanelHeroStatsStrip`, `DetailPanelSectionHeading`, `UnsavedChangesDialog`, `RecordWorkspaceShell` |
| Overlay       | `PortaledOverlayStackProvider`, `usePortaledOverlayPopperZIndex`, `useWorkspaceDrawerOverlayZIndex`, `workspaceDetailDrawerModalZ`                           |
| Reorder       | `TmiRowReorderDndProvider`                                                                                                                                   |
| Thumbnails    | `createAirtableAttachmentThumbnailColumn`, `TableRowThumbnailShell`, `AirtableAttachmentThumbnailCell`                                                       |
| Row actions   | `TableRowActionButton`                                                                                                                                       |
| Feedback      | `OptimisticTableFeedbackProvider`, `useOptimisticTableFeedback`, `TmiTableLocaleText`                                                                        |

### Detail header variants

`DetailPanelHeroHeader` (and `TMITableDetailEditPanel` via `headerProps`) has two layouts. The default `headerVariant: "hero"` is the full-width cover with the title and frosted icon rails over the image; it is unchanged.

`headerVariant: "compact"` (since 1.13.0) renders:

1. A **path bar**: `onBack` (Terug), `breadcrumbSlot` (your path / breadcrumb content), a ⤢/⤡ button, and Sluiten at the far right (since 1.15.0; before that Sluiten sat in the header row). Pass `expandToggle: { expanded, onToggle, expandLabel?, collapseLabel? }`, or omit it to use the workspace toggle (`lg+` inline detail, or the drawer with `TMITableWorkspace` `detailDrawerExpandable`); `expandToggle: null` hides it. Because Sluiten lives here, the path bar is always shown, also without breadcrumb or toggle.
2. **One header row**: a 52 px thumbnail from `heroImageMeta` (with `heroCoverEdit` it is the click / drop target for the cover, with upload and locked states), `typeLabel` above the title, `titleLeadingSlot`, a one-line `subtitle`, `centerToolbarSlot`, then round icon buttons: Bewerken (in edit mode Opslaan and Bewerken stoppen), Verwijderen, the ⋮ menu.
3. `heroBottomSlot` (status, chips) and `statsStrip` below the row in normal flow. With a `statsStrip` there is no divider under the header: the stats card already separates it from the body.

The panel body is padded under the header through `onHeroBottomPxChange`, as with the hero.

#### ⋮ menu (since 1.14.0)

Only Bewerken, Verwijderen and Sluiten sit outside the menu. Pass every other action (favourite, copy, share, versions) as `headerMenuItems`:

```ts
type DetailPanelHeaderMenuItem = {
  id: string;
  label: string;
  icon?: ReactNode;
  secondary?: string;
  onClick: (anchorEl: HTMLElement) => void; // anchorEl = the ⋮ button
  disabled?: boolean;
  pending?: boolean; // spinner, disabled
  selected?: boolean;
  dividerBefore?: boolean;
};
```

The menu opens above workspace detail drawers (same overlay layer as `UnsavedChangesDialog`). The menu closes before `onClick` runs, so you can open your own popover (e.g. a version picker) on `anchorEl`. In `compact`, "Maak een eigen versie" (`branchInsteadOfEdit`) goes into this menu automatically; in the hero it stays an icon button. The hero shows the ⋮ only when `headerMenuItems` is non-empty. `heroRailExtraActions` still renders outside the menu for backwards compatibility; in `compact`, prefer `headerMenuItems`.

All header icon buttons are round (compact, path bar and hero).

```tsx
<TMITableDetailEditPanel
  headerProps={{
    headerVariant: "compact",
    typeLabel: "Les",
    breadcrumbSlot: <MyBreadcrumbs />,
    title,
    heroImageMeta,
    heroCoverEdit,
    heroBottomSlot: <Status />,
    headerMenuItems: [
      {
        id: "fav",
        label: "Favoriet",
        icon: <StarBorder fontSize="small" />,
        onClick: toggleFavorite,
      },
      {
        id: "copy",
        label: "Kopie maken",
        icon: <ContentCopy fontSize="small" />,
        onClick: copy,
      },
      {
        id: "versions",
        label: "Versies",
        icon: <History fontSize="small" />,
        onClick: openVersionPicker,
        dividerBefore: true,
      },
    ],
    isAdmin,
    editMode,
    onEdit,
    onSave,
    onCancelEdit,
    onClose,
  }}
  detailTransitioning={false}
  detailError={null}
>
  {body}
</TMITableDetailEditPanel>
```

### Deprecated public names (1.x)

These still export from `@tmi-packages/ui`. Prefer the replacements. **1.8 does not add `Attachment*` aliases** — a rename is a **2.0** skip-walk item.

| Still exported                                        | Prefer                                                  |
| ----------------------------------------------------- | ------------------------------------------------------- |
| `DatabaseViewer`                                      | `TMITable`                                              |
| `DatabaseViewerProps`                                 | `TmiTableProps` / `TMITableProps`                       |
| `useDatabaseViewerMaxHeight` / `useTMITableMaxHeight` | omit `maxHeight` on `TMITable` to fill remaining height |
| `AirtableAttachmentThumbnailCell`                     | keep until 2.0 (no new public name in 1.8)              |
| `createAirtableAttachmentThumbnailColumn`             | keep until 2.0 (no new public name in 1.8)              |

### Theme

This package does **not** ship a full `createTheme`. Wrap **your** theme with `createTmiTableTheme` before workspace / hero UI / Autocomplete primary bars. That fills `theme.detailPanelHero`, `theme.tmiTableWorkspace.detailDrawerModalZ`, and `theme.tmiPrimaryContained`. Import `@tmi-packages/ui` once for MUI module augmentation. Do not redeclare those keys in the app.

```ts
import { createTheme } from "@mui/material/styles";
import { createTmiTableTheme } from "@tmi-packages/ui";
import "@tmi-packages/ui";

const theme = createTmiTableTheme(createTheme(/* your tokens */));
```

Optional elsewhere: `theme.thumbnailPill`, `palette.primary.surface` / `surfaceHover`, `theme.checklist`.

### Entry points

Root barrel (`@tmi-packages/ui`) re-exports everything. Additive subpaths (1.8+):

```ts
import { TMITable, PortaledOverlayStackProvider } from "@tmi-packages/ui/table";
import { AutocompleteSelectField } from "@tmi-packages/ui/autocomplete";
```

Subpath files do **not** run the root `theme.js` side-effect. Always `import "@tmi-packages/ui"` once in the app for MUI module augmentation. `./autocomplete` still uses table overlay/skin internals — wrap hosts with `PortaledOverlayStackProvider` from the root or `./table`; it is not a standalone bundle.

### Grid and `serverInfinite`

`TMITable` always takes `serverInfinite` (`TMITableServerInfinite`). Internally the grid uses TanStack Table with **`manualPagination: true`** and **`rowCount`** from that contract (`totalCount` / loaded rows). The table does not page `data` itself — you accumulate rows.

Client-only list:

```tsx
import { TMITable, staticClientVirtualizedList } from "@tmi-packages/ui";
import type { ColumnDef } from "@tanstack/react-table";

type Row = { id: string; name: string };

const columns: ColumnDef<Row>[] = [{ accessorKey: "name", header: "Name" }];

<TMITable
  data={rows}
  columns={columns}
  loading={false}
  error={null}
  getRowId={(r) => r.id}
  serverInfinite={staticClientVirtualizedList(rows.length)}
/>;
```

**Height:** omit `maxHeight` to fill remaining space in `TMITableWorkspace` / `RecordWorkspaceShell` (or the standalone breakpoint / `100%` slot the layout hook already uses — not a raw `100vh`). Pass a number to pin (`maxHeight={600}`). Pass `maxHeight={false}` for content-sized nested/dialog/compact tables so they do not stretch to the workspace; the table then grows with its rows, also in a parent without a fixed height (e.g. a tab panel; before 1.16.0 it collapsed to ~1px there). Virtualization still uses a real pixel/`100%` box when filling; do not treat omit as content auto-height.

`useDatabaseViewerMaxHeight` / `useTMITableMaxHeight` stay exported for one release but are **deprecated** for this use case.

Server infinite query: map to `{ hasNextPage, isFetchingNextPage, fetchNextPage, nextPageError, onRetryNextPage, totalLoaded, totalCount }`. Tree: `tree` (`getSubRows`, optional `expandAllOnDataChange`). Expand-all runs when **`data` changes**, not when `getRowId` / `getSubRows` get a new function identity. Still wrap those accessors in `useCallback` for the row model. Reorder: wrap with `TmiRowReorderDndProvider` and pass `rowReorder`. `rowReorder.dropPlacement` defaults to `"between"` (sortable insert, before/after bands). Set `"onto"` to reparent onto the `over` row: no sibling slide, dashed overlay on `over` (same look as file-drop `isDragOver`). While dragging, the source row uses `opacity: 0` (both placements) so in-viewport images can still load; the overlay is the visible preview. `canDragRow` is unchanged — non-draggable rows stay droppable.

`TableRowThumbnailShell` defaults to `loading="lazy"`. On a `rowReorder` table pass `imgLoading="eager"` so a thumbnail that mounts during the drag does not stay on the em-dash placeholder after drop.

Body cells are a **48px** stretch band (`p: 0`). `TableRowActionButton` fills that height (chevrons, icon columns, custom actions). Default content keeps a 16px horizontal inset; set `meta.fullHeightInteractive`, `iconSurrogateCell`, or `isTreeColumn` to drop it. Do not set `fullHeightInteractive` on plain text columns. For icon-only actions pass `shape="round"` (32 px round button, `roundSizePx` to change it; since 1.14.0) so they match the round icon buttons elsewhere; the package's own tree chevron and remove buttons use it. The default `shape="segment"` is unchanged.

### Pinned create row

Opt-in `rowCreate` pins a blank input row to the **bottom of the table viewport** (chrome, not a `data` row). `onCreate` receives `{ columnId, value, source }` (`commit` or `paste`) and must return the new row id. Newline paste fills the **focused column only** (one `onCreate` per non-blank line). Wire `rowSavePending` + `OptimisticTableFeedbackProvider` yourself if you want pending styling; the library does not start/stop pending rows. Failed creates keep the draft and toast via the provider when present.

### Workspace

```tsx
import { TMITableWorkspace } from "@tmi-packages/ui";

<TMITableWorkspace
  leftHeader={filters}
  table={<TMITable /* ... */ />}
  detailOpen={Boolean(selected)}
  detailPanel={selected ? <YourDetail record={selected} /> : null}
  detailDrawerExpandable // optional: ⤢/⤡ also in the drawer below `lg`
/>;
```

**⤢/⤡ toggle.** At `lg+` the detail is a column beside the table and the header's ⤢/⤡ hides the table. Below `lg` the detail is a right-hand drawer (`detailWidthPx`, default 520). With `detailDrawerExpandable` (default `false`, since 1.16.0) that drawer gets the same toggle and grows to the full window width; on phones (`< sm`) the drawer is already full width, so no toggle. Read the state with `useWorkspaceDetailFullscreen()`: `{ available, active, toggle, mode }`, where `mode` is `"inline"` or `"drawer"`. No app hook or `expandToggle` needed; an explicit `expandToggle` on the header still wins.

### Injection

| Knob                       | Default               | App                                                                          |
| -------------------------- | --------------------- | ---------------------------------------------------------------------------- |
| `debug.onTableLoadSettled` | **no-op**             | Pass `logTableLoadSummary` from the package when you want dev load summaries |
| `TmiTableLocaleText`       | English-ish built-ins | `OptimisticTableFeedbackProvider` / `UnsavedChangesDialog`                   |
| DnD                        | off                   | `TmiRowReorderDndProvider` + `rowReorder`                                    |
| `rowReorder.dropPlacement` | `"between"`           | `"onto"` for drop-on-parent (Groups); omit for Lesmateriaal insert-between   |

### Overlay

The package owns `PortaledOverlayStackProvider` (`TMITableWorkspace` mounts it around the detail drawer). Autocomplete / Popper must use **`usePortaledOverlayPopperZIndex` from this package** (same module instance). Re-export that module from an app path if you need a stable alias — **do not** keep a second React context. Modals above the drawer: `workspaceDetailDrawerModalZ(theme)`.

### Out of package

Stay in the app: edit session, Excel / selection-export orchestration, feature column defs, RPC / data fetching.

### Check

`pnpm type-check`, `pnpm build`, cold `pnpm dev`. Narrow-viewport autocomplete must sit **above** the detail drawer, not behind it.

## Smoke test (after upgrade or first install)

1. **ThumbnailPill** — Renders without console errors; `onClick` fires; `to` navigates (if using `react-router-dom`); tooltip shows on hover; `variant="appBar"` looks correct on a primary-colored top bar; thumbnail loads and placeholder shows when `thumbnail` is omitted.
2. **ThumbnailPill (0.1.2+ behaviour)** — Tooltip does not stick when moving the pointer onto it; circle padding is visually centred; bare-text pills have comfortable horizontal padding.
3. **VideoEmbedModal** — YouTube watch / short / embed URL opens in the modal, iframe autoplays, close (X) dismisses.
4. **VideoEmbedModal + Vimeo** — `vimeo.com/<id>` or `player.vimeo.com/video/<id>` works the same way.
5. **Unsupported URL** — Non-video URL: component returns `null`, no console errors.
6. **Localization** — If you pass `closeAriaLabel`, confirm the close button's `aria-label` in DevTools.
7. **TMI table** — Grid renders; `pnpm dev` starts without named-export errors; with workspace, drawer + autocomplete stacking is correct.
8. **Autocomplete** — `AutocompleteSelectField` in a drawer/modal wrapped with `PortaledOverlayStackProvider`; list sits above the drawer. Primary add-bar and `ListRowAddButton` `visualVariant="primary"` share the `tmiPrimaryContained` look.

## Components

### `ThumbnailPill`

```tsx
import { ThumbnailPill } from "@tmi-packages/ui";

<ThumbnailPill
  title="Example"
  thumbnail="https://example.com/thumb.png"
  onClick={() => {
    /* ... */
  }}
/>;
```

Full prop surface (`ThumbnailPillProps`):

- `title: string` (required)
- `thumbnail?: string` — image URL; if absent, `thumbnailPlaceholder` is shown
- `thumbnailPlaceholder?: ReactNode` — icon fallback
- `rightSlot?: ReactNode` — e.g. close button or status icon
- `tooltip?: string` — wraps the pill in a MUI `Tooltip`; supports multi-line text
- `thumbnailPosition?: "left" | "right"` (default `"left"`)
- `variant?: "default" | "appBar"` — `"appBar"` recolors for use on primary backgrounds
- `onClick?: () => void` — makes the pill clickable
- `to?: string` — renders as a `react-router-dom` `Link`
- `sx?: SxProps<Theme>` — MUI style overrides
- `maxWidth?: number | string`
- `disabled?: boolean`

### Integration ledger

| Capability      | Package API                          | If skipped                                               |
| --------------- | ------------------------------------ | -------------------------------------------------------- |
| Navigation      | `to` + `react-router-dom`            | Use `onClick` + your router — do not fork `Link` styling |
| Click action    | `onClick`                            | Do not wrap in a custom button component                 |
| App bar styling | `variant="appBar"`                   | Do not duplicate primary-surface pill CSS                |
| Thumbnail       | `thumbnail` / `thumbnailPlaceholder` | Do not build a second thumb shell                        |
| Tooltip         | `tooltip`                            | Do not add a parallel tooltip wrapper                    |

### `VideoEmbedModal`

Modal that embeds a YouTube or Vimeo video in a responsive 16:9 iframe. Privacy-enhanced (`youtube-nocookie.com`) for YouTube, autoplays on open, and returns `null` when the URL cannot be resolved to a supported provider — so you can render it unconditionally.

```tsx
import { useState } from "react";
import { VideoEmbedModal } from "@tmi-packages/ui";

const [open, setOpen] = useState(false);

<VideoEmbedModal
  open={open}
  onClose={() => setOpen(false)}
  url="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
  title="Intro video"
  closeAriaLabel="Close"
/>;
```

Full prop surface (`VideoEmbedModalProps`):

- `open: boolean` (required)
- `onClose: () => void` (required)
- `url: string` (required) — YouTube or Vimeo URL; unsupported → renders `null`
- `title: string` (required)
- `closeAriaLabel?: string` — default `"Close"`

Supported URL shapes:

- YouTube: `youtube.com/watch?v=...`, `youtu.be/...`, `youtube.com/embed/...`
- Vimeo: `vimeo.com/<id>`, `player.vimeo.com/video/<id>`

### Integration ledger

| Capability      | Package API              | If skipped                                       |
| --------------- | ------------------------ | ------------------------------------------------ |
| Open / close    | `open`, `onClose`        | Do not build a second modal shell                |
| URL providers   | `url` (YouTube/Vimeo)    | Do not embed iframes manually for supported URLs |
| Unsupported URL | component returns `null` | Do not try/catch around render — pass URL as-is  |
| a11y label      | `closeAriaLabel`         | Do not omit close button labeling                |

### `PersistentStepperList`

Checklist UI with optional per-entity `localStorage` via `usePersistentSteps`. Parse markdown-like lines with `textToStepperItems`.

```tsx
import {
  PersistentStepperList,
  textToStepperItems,
  usePersistentSteps,
} from "@tmi-packages/ui";
```

### Integration ledger

| Capability      | Package API                  | If skipped                                |
| --------------- | ---------------------------- | ----------------------------------------- |
| Checklist UI    | `PersistentStepperList`      | Do not rebuild stepper chrome             |
| Parsed steps    | `textToStepperItems`         | Do not duplicate line parser              |
| Persisted state | `usePersistentSteps`         | Do not add a second storage hook          |
| Sizing tokens   | `theme.checklist` (optional) | Component falls back to built-in defaults |

### Autocomplete

Shared combobox family for table/detail editors. Minimum consumer version: **`@tmi-packages/ui@^1.6.0`**. Hygiene contract (optional peers, subpaths, deprecations): **`^1.8.0`**.

```ts
import {
  AutocompleteSelectField,
  PortaledOverlayStackProvider,
  RowStyleMultiSelect,
} from "@tmi-packages/ui";
```

Or `import { AutocompleteSelectField } from "@tmi-packages/ui/autocomplete"` plus a root `import "@tmi-packages/ui"` and overlay from root/`./table`.

Wrap drawer/modal hosts with `PortaledOverlayStackProvider` (`hostModalZ` = drawer z-index). Merge `createTmiTableTheme` so `tmiPrimaryContained` exists. `PrimaryContainedAutocompleteBar` and `ListRowAddButton` `visualVariant="primary"` read that token — do not restyle via `MuiButton` overrides or app brand hex in wrappers.

Remote search on a fill-cell / primary bar uses `controlledInput` with **`mode` matching cardinality** (`single` = one id, `multiple` = id[]). Do not fake `mode="multiple"` to unlock `controlledInput`. Fill-cell remote search in `mode="single"` requires **`@tmi-packages/ui@^1.10.0`**.

When `creatableOptionId` is set and that id is in the filtered options, the create row is always **first** and a **sticky listbox header**. Passing the id is the whole contract (no placement prop). Requires **`@tmi-packages/ui@^1.11.0`**.

### Integration ledger

| Capability          | Package API                                        | If skipped                                                     |
| ------------------- | -------------------------------------------------- | -------------------------------------------------------------- |
| Combobox field      | `AutocompleteSelectField`                          | Do not fork a second MUI Autocomplete wrapper                  |
| Overlay stacking    | `PortaledOverlayStackProvider` + hook from package | Do not keep a second overlay React context                     |
| Primary add bar     | `PrimaryContainedAutocompleteBar`                  | Do not copy gradient/shadow from app `brandTokens`             |
| Add row control     | `ListRowAddButton`                                 | Primary variant must use `tmiPrimaryContained`, not Button CSS |
| Metadata filter row | `MetadataFiltersBar`                               | Do not rebuild the compact multi-select filter layout          |
| Selected-row list   | `RowStyleMultiSelect`                              | Pass `thumbnailPlaceholder`; do not import feature-domain art  |
| Pill remove slot    | `ThumbnailPillRemoveTableRowSlot`                  | Do not restyle `ThumbnailPill` `rightSlot` delete per screen   |
| Subpath import      | `@tmi-packages/ui/autocomplete`                    | Still import root once for theme; overlay comes from table     |

## Theme integration

Importing the package registers MUI module augmentation globally. You do **not** need a `declare module "@mui/material/styles"` block in the consumer for the tokens this library defines.

Currently augmented:

- **`theme.thumbnailPill`** _(optional)_ — sizing for `ThumbnailPill` (defaults if omitted).
- **`theme.palette.primary.surface`** / **`surfaceHover`** _(optional)_ — low-opacity primary tints.
- **`theme.detailPanelHero`** / **`theme.tmiTableWorkspace`** / **`theme.tmiPrimaryContained`** — filled by `createTmiTableTheme` ([§ TMI table](#tmi-table), [§ Autocomplete](#autocomplete)).
- **`theme.tmiShape.cornerRadius`** _(optional, since 1.17.0)_ — where package components take their rounded corners from. See [§ Corner radius](#corner-radius).

### Corner radius

By default (1.x, `"fixed"`) some components set their own corner radius through `sx`, which wins over your theme: the `AutocompleteSelectField` input and its dropdown paper are 8px, and the inline `TMITableWorkspace` detail pane is `borderRadius: 2` (2 × `theme.shape.borderRadius`). Next to a plain MUI `Select` that follows your `MuiOutlinedInput` / `MuiPaper` overrides, the corners then differ.

Opt in once in your theme to let your theme decide:

```ts
createTheme({
  tmiShape: { cornerRadius: "theme" },
  components: {
    MuiOutlinedInput: { styleOverrides: { root: { borderRadius: "12px" } } },
    MuiPaper: { styleOverrides: { rounded: { borderRadius: "22px" } } },
  },
});
```

With `"theme"`:

| Component                              | Corner comes from                                                                   |
| -------------------------------------- | ----------------------------------------------------------------------------------- |
| `AutocompleteSelectField` input        | `MuiOutlinedInput` (root), else `theme.shape.borderRadius`                          |
| `AutocompleteSelectField` dropdown     | `MuiPaper` (rounded), else `theme.shape.borderRadius` — same as a `Select` menu     |
| `TMITableWorkspace` inline detail pane | rendered as `<Paper variant="outlined">`: `MuiPaper` (rounded / outlined) overrides |
| Fill-cell / primary-bar autocomplete   | unchanged (square table cell)                                                       |
| `ThumbnailPill`                        | unchanged: `theme.thumbnailPill.pillBorderRadius` (spacing units, default 2 = 16px) |
| `DetailPanel*Header` thumbnail / hero  | unchanged: already 2 × `theme.shape.borderRadius`                                   |

Extra CSS on the corner (for example `corner-shape: squircle`) comes along, because the package no longer sets a radius on those elements. `"theme"` is planned as the default in the next major; `"fixed"` then goes away.

If your app redeclared these keys, **remove** the duplicate — conflicting augmentations cause TypeScript errors.

## Known limitations

- **`ThumbnailPill`** uses **`react-router-dom`** `Link` when `to` is set. Other routers: omit `to` and use `onClick` + `navigate(...)`.
- **`VideoEmbedModal`** — YouTube and Vimeo only.
- **Theme augmentation is global** when `@tmi-packages/ui` is imported.
- **Storybook** — optional follow-up for visual docs. **Unit tests** live under `tests/`; run `pnpm test:run` locally (see [CONTRIBUTING.md](CONTRIBUTING.md)).

## Local development (this repository)

```bash
git clone https://github.com/TMI-apps/tmi-ui.git
cd tmi-ui
pnpm install
pnpm run build
pnpm verify:pack
```

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md).

## Versioning

Follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html). Extending an existing component does **not** break apps if existing props, exports, and defaults stay valid.

- **MAJOR** — breaking API or behavior (coordinate with consumers).
- **MINOR** — additive surface (new components, optional props, tokens with fallbacks).
- **PATCH** — bug fixes; docs-only consumer guidance; no intended contract change.

How to classify a change, deprecation, and opt-in vs default flips: [CONTRIBUTING.md — Public API and semver](./CONTRIBUTING.md#public-api-and-semver). Pipeline: [docs/release-flow.md](./docs/release-flow.md). History: [CHANGELOG.md](./CHANGELOG.md).

## Quick reference

| What               | Where                                                                                                                |
| ------------------ | -------------------------------------------------------------------------------------------------------------------- |
| Source             | `src/`                                                                                                               |
| Build output       | `dist/` (gitignored)                                                                                                 |
| Theme augmentation | `src/theme.ts`                                                                                                       |
| TMI table API      | [§ TMI table](#tmi-table)                                                                                            |
| Adopt skill        | `.agents/skills/adopt-from-tmi-ui` (copy into app — [consumer-setup](./docs/consumer-setup.md#5-adopt-skill-cursor)) |
| Verifying tarball  | `pnpm verify:pack`                                                                                                   |

## Migration from a vendored or monorepo copy

If you previously depended on a **local path**, **`workspace:`**, or **`file:`** link to this library inside another repository, switch to the published package instead. Install from [npm](https://www.npmjs.com/package/@tmi-packages/ui); pin a semver range after checking [Releases](https://github.com/TMI-apps/tmi-ui/releases). Run `pnpm add @tmi-packages/ui`, remove duplicate MUI theme augmentations, and remove the old vendored dependency. If you used GitHub Packages before, follow [docs/consumer-setup.md](./docs/consumer-setup.md#migrating-from-github-packages).
