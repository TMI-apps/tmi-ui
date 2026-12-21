---
"@tmi-packages/ui": minor
---

Opt-in `theme.tmiShape.cornerRadius: "theme"`: package components take their rounded corners from the consumer theme instead of a fixed radius.

- `AutocompleteSelectField`: the input no longer sets `borderRadius: 2` and the dropdown paper no longer sets `borderRadius: 2`, so `MuiOutlinedInput` and `MuiPaper` overrides (or `theme.shape`) apply, the same as a plain MUI `Select` beside it.
- `TMITableWorkspace`: the inline detail pane renders as an outlined `Paper`, so `MuiPaper` overrides set its corner.

Default stays `"fixed"` (unchanged look). `"theme"` is planned as the default in the next major. New exported type: `TmiShapeOptions`.
