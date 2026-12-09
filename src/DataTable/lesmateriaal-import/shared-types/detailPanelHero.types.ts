import type { ChangeEvent, DragEvent, ReactNode, RefObject } from "react";
import type { Theme } from "@mui/material/styles";

export type DetailHeroCoverMeta = { src: string; fallbackSrc: string | null };

export type DetailPanelHeroCoverEdit = {
  editable: boolean;
  lockedReason?: string;
  dragActive?: boolean;
  dropSurfaceSx?: (theme: Theme) => Record<string, unknown>;
  uploading?: boolean;
  fileInputRef: RefObject<HTMLInputElement | null>;
  onCoverClick: () => void;
  onFileInputChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onDrop: (e: DragEvent<HTMLElement>) => void;
  onDragOver: (e: DragEvent<HTMLElement>) => void;
  onDragLeave: (e: DragEvent<HTMLElement>) => void;
};

/** Layout of `DetailPanelHeroHeader`: full-bleed cover hero (default) or a one-row compact header. */
export type DetailPanelHeaderVariant = "hero" | "compact";

/** Groot/klein weergeven (⤢/⤡) control in the compact header path bar. */
export type DetailPanelHeaderExpandToggle = {
  /** True when the detail is shown large (e.g. table hidden). Shows ⤡. */
  expanded: boolean;
  onToggle: () => void;
  /** Tooltip / aria-label when collapsed. Default: "Groot weergeven". */
  expandLabel?: string;
  /** Tooltip / aria-label when expanded. Default: "Klein weergeven". */
  collapseLabel?: string;
};

/** One action in the detail header ⋮ menu (`headerMenuItems`). */
export type DetailPanelHeaderMenuItem = {
  /** Stable key. */
  id: string;
  label: string;
  /** Optional leading icon (e.g. `<StarBorder fontSize="small" />`). */
  icon?: ReactNode;
  /** Second line under the label. */
  secondary?: string;
  /**
   * Runs after the menu closes. `anchorEl` is the ⋮ button, so the app can open its own
   * popover there (e.g. a version picker).
   */
  onClick: (anchorEl: HTMLElement) => void;
  disabled?: boolean;
  /** Why the item is disabled; shown as its second line while `disabled`. */
  disabledTitle?: string;
  /** Shows a spinner instead of the icon and disables the item. */
  pending?: boolean;
  /** Highlights the item (e.g. favourite is on). */
  selected?: boolean;
  /** Draws a divider above this item. */
  dividerBefore?: boolean;
};
