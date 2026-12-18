---
"@tmi-packages/ui": minor
---

`TMITableWorkspace`: new optional `detailDrawerExpandable` prop (default `false`). Below `lg` the detail drawer then offers the same ⤢/⤡ toggle as the inline column and grows to the full window width; not on phones, where the drawer is already full width. `useWorkspaceDetailFullscreen()` now also reports `mode` (`"inline"` | `"drawer"`).

Fix: `TMITable` with `maxHeight={false}` (content mode) no longer collapses to ~1px when its parent has no fixed height (e.g. a tab panel); the scroll box no longer uses `flex-basis: 0` in content mode and grows with its rows.
