---
"@tmi-packages/ui": minor
---

Detail header: new optional `headerMenuItems` (`DetailPanelHeaderMenuItem[]`) renders a round ⋮ menu just before Sluiten in both header variants. In `headerVariant: "compact"` only Bewerken (or Opslaan / Bewerken stoppen), Verwijderen and Sluiten stay outside the menu, and "Maak een eigen versie" moves into it. Compact header icon buttons (row and path bar ⤢/⤡) are now round, like the hero. The compact header no longer draws a divider under a `statsStrip`. `TableRowActionButton` gets an optional `shape: "segment" | "round"` (default `"segment"`, unchanged) and `roundSizePx`; the package's own icon-only row buttons (tree chevron, `RowStyleMultiSelect` and `ThumbnailPillRemoveTableRowSlot` remove) now use `"round"`. Menu items support `disabledTitle`. The scope-summary header trigger focus ring is round. The default hero layout and existing props are unchanged.
