/**
 * MUI theme augmentation for @tmi-packages/ui.
 * Imported for side effects from the package entry so consumers get the
 * augmented `Theme`, `ThemeOptions`, and `PaletteColor` types automatically.
 *
 * Added tokens:
 * - `theme.thumbnailPill.*` — ThumbnailPill sizing
 * - `theme.checklist.*` — PersistentStepperList spacing (optional; component falls back to built-in defaults)
 * - `theme.detailPanelHero` — table detail-hero tokens; apply via `createTmiTableTheme`
 * - `theme.tmiTableWorkspace.detailDrawerModalZ` — workspace detail-drawer stacking; apply via `createTmiTableTheme`
 * - `theme.tmiPrimaryContained` — primary gradient/shadow for Autocomplete add-bars; apply via `createTmiTableTheme`
 * - `theme.tmiShape.cornerRadius` — `"theme"` lets package components take their
 *   rounded corners from the consumer theme (MuiOutlinedInput / MuiPaper overrides,
 *   `theme.shape`) instead of fixed package radii. Optional; default `"fixed"` in 1.x.
 * - `theme.palette.primary.surface` / `surfaceHover` — mode-aware low-opacity
 *   brand tints for component backgrounds / hover states. Optional; components
 *   should fall back to `alpha(primary.main, ...)` if absent.
 */
import type { DetailPanelHeroTokens } from "./DataTable/lesmateriaal-import/shared-theme/detailPanelHeroTheme.js";

export {};

/**
 * Where package components take their rounded corners from.
 *
 * - `"fixed"` (default in 1.x): the package's own radii (for example 8px on the
 *   `AutocompleteSelectField` input and dropdown paper), set via `sx`, so they win
 *   over the consumer theme.
 * - `"theme"`: no package radius; the consumer theme decides. The autocomplete input
 *   follows `MuiOutlinedInput` (root), the dropdown paper and the workspace detail pane
 *   follow `MuiPaper` (rounded / outlined), with `theme.shape.borderRadius` as the MUI
 *   fallback. Planned as the default in the next major.
 */
export interface TmiShapeOptions {
  cornerRadius?: "fixed" | "theme";
}

declare module "@mui/material/styles" {
  interface Theme {
    thumbnailPill: {
      thumbnailSize: number;
      iconSize: number;
      titleFontSizeXs: number;
      maxWidthAppBar: number;
      pillMaxWidthAppBar: number;
      pillBorderRadius: number;
    };
    /** Filled by `createTmiTableTheme`. Required on Theme after that factory runs. */
    detailPanelHero: DetailPanelHeroTokens;
    /** Filled by `createTmiTableTheme`. Workspace detail-drawer modal z-index. */
    tmiTableWorkspace: {
      detailDrawerModalZ: number;
    };
    /**
     * Filled by `createTmiTableTheme`. Primary contained chrome for
     * `PrimaryContainedAutocompleteBar` and `ListRowAddButton` `visualVariant="primary"`.
     */
    tmiPrimaryContained: {
      gradient: string;
      restShadow: string;
      activeShadow: string;
    };
    /** Optional. See {@link TmiShapeOptions}. Absent means `cornerRadius: "fixed"`. */
    tmiShape?: TmiShapeOptions;
    checklist?: {
      circleSize: number;
      mainStepGap: number;
      subStepGap: number;
      subItemsPl: number;
      subBulletSize: number;
      circleFontSize: number;
    };
  }

  interface ThemeOptions {
    thumbnailPill?: {
      thumbnailSize?: number;
      iconSize?: number;
      titleFontSizeXs?: number;
      maxWidthAppBar?: number;
      pillMaxWidthAppBar?: number;
      pillBorderRadius?: number;
    };
    checklist?: {
      circleSize?: number;
      mainStepGap?: number;
      subStepGap?: number;
      subItemsPl?: number;
      subBulletSize?: number;
      circleFontSize?: number;
    };
    detailPanelHero?: DetailPanelHeroTokens;
    tmiTableWorkspace?: {
      detailDrawerModalZ?: number;
    };
    tmiPrimaryContained?: {
      gradient?: string;
      restShadow?: string;
      activeShadow?: string;
    };
    tmiShape?: TmiShapeOptions;
  }

  interface PaletteColor {
    /** Low-opacity brand tint for component backgrounds (mode-aware). */
    surface?: string;
    /** Low-opacity brand tint for component hover states (mode-aware). */
    surfaceHover?: string;
  }

  interface SimplePaletteColorOptions {
    surface?: string;
    surfaceHover?: string;
  }
}
