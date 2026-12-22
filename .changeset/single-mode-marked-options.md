---
"@tmi-packages/ui": minor
---

`AutocompleteSelectField` / `PrimaryContainedAutocompleteBar` in `mode="single"`: new optional `isOptionMarked(option) => boolean`. Marked options show the same check box as `mode="multiple"` (e.g. items already linked elsewhere) and get `aria-checked="true"`. Purely visual: a marked option stays selectable unless `getOptionDisabled` says otherwise, and selecting still sets the single value. The current value keeps its selected look and is checked too. Without the prop nothing changes.
