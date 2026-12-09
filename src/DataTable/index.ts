export { createAirtableAttachmentThumbnailColumn } from "./lesmateriaal-import/tmiTable/createAirtableAttachmentThumbnailColumn.js";

export { TableRowActionButton } from "./lesmateriaal-import/satellites/TableRowActionButton.js";
export type { TableRowActionButtonProps } from "./lesmateriaal-import/satellites/TableRowActionButton.js";

export {
  TableRowThumbnailPlaceholder,
  TableRowThumbnailShell,
} from "./lesmateriaal-import/satellites/TableRowThumbnailShell.js";
export { TABLE_ROW_THUMB_COLUMN_PX } from "./lesmateriaal-import/satellites/tableRowThumbConstants.js";

export { AirtableAttachmentThumbnailCell } from "./lesmateriaal-import/satellites/AirtableAttachmentThumbnailCell.js";
export type { AirtableAttachmentThumbnailCellProps } from "./lesmateriaal-import/satellites/AirtableAttachmentThumbnailCell.js";

export {
  DataTableTruncatedOverflow,
  DataTableTruncatedText,
} from "./lesmateriaal-import/satellites/DataTableTruncatedText.js";
export type {
  DataTableTruncatedOverflowProps,
  DataTableTruncatedTextProps,
} from "./lesmateriaal-import/satellites/DataTableTruncatedText.js";

export { DATA_TABLE_TOOLTIP_PROPS } from "./lesmateriaal-import/satellites/dataTableTooltipProps.js";

export type { TMITableColumnMeta } from "./lesmateriaal-import/shared-types/tmiTableMeta.types.js";
export type {
  TMITableDebugConfig,
  TMITableLoadSettledPayload,
  TMITableSelectionConfig,
  TMITableTreeConfig,
} from "./lesmateriaal-import/shared-types/tmiTableConfig.types.js";

export {
  isTableLoadDebugEnabled,
  logTableLoadSummary,
  TABLE_LOAD_DEBUG_LOG_PREFIX,
} from "./lesmateriaal-import/shared-utils/tableLoadDebug.js";
export type {
  DatabaseViewerRowDropZone,
  DatabaseViewerRowReorderConfig,
  DatabaseViewerRowReorderDropPlacement,
  DatabaseViewerRowReorderEndMeta,
  DatabaseViewerRowReorderPointerSample,
} from "./lesmateriaal-import/shared-types/databaseViewerRowReorder.types.js";

export { createTmiTableTheme } from "./lesmateriaal-import/theme/createTmiTableTheme.js";
export { workspaceDetailDrawerModalZ } from "./lesmateriaal-import/shared-theme/workspaceDetailDrawerZIndex.js";
export {
  getTableInteractionSkin,
  type TableInteractionSkin,
  type TableInteractionSkinPreset,
} from "./lesmateriaal-import/shared-theme/tableInteractionSkin.js";

export { TMITableWorkspace } from "./lesmateriaal-import/tmiTable/TMITableWorkspace.js";
export type { TMITableWorkspaceProps } from "./lesmateriaal-import/tmiTable/TMITableWorkspace.js";
export { TMITABLE_FILTER_PROMPT_DEFAULT_CUE } from "./lesmateriaal-import/tmiTable/tmiTableFilterPromptConstants.js";

export { RecordWorkspaceShell } from "./lesmateriaal-import/tmiTable/RecordWorkspaceShell.js";
export type { RecordWorkspaceShellProps } from "./lesmateriaal-import/tmiTable/RecordWorkspaceShell.js";

export {
  useDatabaseViewerMaxHeight,
  useDatabaseViewerMaxHeight as useTMITableMaxHeight,
} from "./lesmateriaal-import/tmiTable/hooks/useDatabaseViewerMaxHeight.js";
export { useDatabaseTableDetailWorkspaceHeights } from "./lesmateriaal-import/tmiTable/hooks/useDatabaseTableDetailWorkspaceHeights.js";
export { useDatabaseViewerExpandedState } from "./lesmateriaal-import/tmiTable/hooks/useDatabaseViewerExpandedState.js";
export type { UseDatabaseViewerExpandedStateOptions } from "./lesmateriaal-import/tmiTable/hooks/useDatabaseViewerExpandedState.js";

export {
  DatabaseTableDetailWorkspaceLayoutContext,
  DatabaseTableDetailWorkspaceLayoutProvider,
  useDatabaseTableDetailWorkspaceLayout,
} from "./lesmateriaal-import/tmiTable/context/DatabaseTableDetailWorkspaceLayoutContext.js";
export type { DatabaseTableDetailWorkspaceLayoutValue } from "./lesmateriaal-import/tmiTable/context/DatabaseTableDetailWorkspaceLayoutContext.js";

export {
  WorkspaceDetailFullscreenProvider,
  useWorkspaceDetailFullscreen,
} from "./lesmateriaal-import/tmiTable/context/WorkspaceDetailFullscreenContext.js";
export type { WorkspaceDetailFullscreenValue } from "./lesmateriaal-import/tmiTable/context/WorkspaceDetailFullscreenContext.js";

export {
  DetailShellBackdropDismissRegistrar,
  useRegisterDetailShellBackdropDismiss,
} from "./lesmateriaal-import/tmiTable/context/DetailShellBackdropDismissContext.js";

export { TMITableDetailEditPanel } from "./lesmateriaal-import/tmiTable/TMITableDetailEditPanel.js";
export type { TMITableDetailEditPanelProps } from "./lesmateriaal-import/tmiTable/TMITableDetailEditPanel.js";

export { DetailPanelHeroHeader } from "./lesmateriaal-import/tmiTable/DetailPanelHeroHeader.js";
export type {
  DetailPanelHeroHeaderProps,
  DetailHeroCoverMeta,
  DetailPanelHeroCoverEdit,
  DetailPanelHeaderExpandToggle,
  DetailPanelHeaderMenuItem,
  DetailPanelHeaderVariant,
} from "./lesmateriaal-import/tmiTable/DetailPanelHeroHeader.js";

export { DetailPanelHeroStatsStrip } from "./lesmateriaal-import/tmiTable/DetailPanelHeroStatsStrip.js";
export type { DetailPanelHeroStatItem } from "./lesmateriaal-import/tmiTable/DetailPanelHeroStatsStrip.js";

export { DetailPanelSectionHeading } from "./lesmateriaal-import/tmiTable/DetailPanelSectionHeading.js";

export {
  DETAIL_HERO_MIN_HEIGHT_PX,
  DETAIL_HERO_SUBTITLE_LINE_CLAMP,
  DETAIL_HERO_TITLE_LINE_CLAMP,
  detailFieldLabelSx,
  detailHeroClampSx,
  detailHeroOverlayIconButtonSx,
} from "./lesmateriaal-import/tmiTable/detailHeroTypography.js";

export { UnsavedChangesDialog } from "./lesmateriaal-import/tmiTable/UnsavedChangesDialog.js";
export type {
  UnsavedChangesDialogProps,
  UnsavedChangesExitNavigate,
  UnsavedChangesDialogLocaleText,
} from "./lesmateriaal-import/tmiTable/UnsavedChangesDialog.js";

export {
  OptimisticTableFeedbackProvider,
  useOptimisticTableFeedback,
  useOptimisticTableFeedbackHasProvider,
} from "./lesmateriaal-import/tmiTable/feedback/OptimisticTableFeedbackContext.js";
export type { TmiTableLocaleText } from "./lesmateriaal-import/tmiTable/feedback/tmiTableLocaleText.js";
export type { OptimisticTableFeedbackControls } from "./lesmateriaal-import/shared-types/optimisticTableFeedback.types.js";

export {
  PortaledOverlayStackProvider,
  usePortaledOverlayPopperZIndex,
  useWorkspaceDrawerOverlayZIndex,
} from "./lesmateriaal-import/shared-context/PortaledOverlayStackContext.js";

export {
  DBV_REORDER_ROW_ID_ATTR,
  computeDatabaseViewerRowDropZone,
  resolveDatabaseViewerReorderRowElement,
} from "./lesmateriaal-import/shared-utils/databaseViewerRowReorderZone.js";

export {
  getInitialColumnVisibilityFromColumns,
  getPinnedCellSx,
  treeRowCanExpand,
  getTreeRowIndentBoundaryCellIndex,
  getLeadingContentShiftDepth,
} from "./lesmateriaal-import/tmiTable/table/databaseViewerTableModelUtils.js";

export {
  buildShiftRangeRowSelection,
  buildModifierToggleRowSelection,
  buildPlainClickRowSelection,
  resolveDatabaseViewerRowSelectionFromClick,
} from "./lesmateriaal-import/tmiTable/table/databaseViewerRowSelection.js";
export type { DatabaseViewerRowSelectionClick } from "./lesmateriaal-import/tmiTable/table/databaseViewerRowSelection.js";

export {
  buildDatabaseViewerVirtualRowKey,
  warnDuplicateDatabaseViewerVirtualRowKeys,
} from "./lesmateriaal-import/tmiTable/table/databaseViewerVirtualRowKey.js";

export { shouldClearRowSelectionForKeyChange } from "./lesmateriaal-import/tmiTable/table/databaseViewerClearRowSelection.js";

export { useDatabaseViewerBodyRowInteractions } from "./lesmateriaal-import/tmiTable/table/useDatabaseViewerBodyRowInteractions.js";
export type {
  DatabaseViewerRowClickMeta,
  DatabaseViewerRowSelectionConfig,
} from "./lesmateriaal-import/tmiTable/table/useDatabaseViewerBodyRowInteractions.js";

export {
  TMITable,
  staticClientVirtualizedList,
} from "./lesmateriaal-import/tmiTable/TmiTable.js";
export type {
  TmiTableProps,
  TmiTableProps as TMITableProps,
  DatabaseViewerRowFileDrop,
  TMITableServerInfinite,
} from "./lesmateriaal-import/tmiTable/TmiTable.js";

export {
  DatabaseViewer,
  databaseViewerTableHeaderLabelCellSx,
  getDatabaseViewerBodyTableSx,
  getDatabaseViewerHeaderTableSx,
  getDatabaseViewerScrollContainerSx,
  getDatabaseViewerStickyHeaderBgSx,
} from "./lesmateriaal-import/tmiTable/table/index.js";
export type {
  DatabaseViewerProps,
  TMITableColumnDef,
} from "./lesmateriaal-import/tmiTable/table/DatabaseViewer.js";
export type {
  TmiTableRowCreateConfig,
  TmiTableRowCreateRequest,
  TmiTableRowCreateSource,
  TMITableRowCreateConfig,
  TMITableRowCreateRequest,
  TMITableRowCreateSource,
} from "./lesmateriaal-import/tmiTable/table/tmiTableRowCreate.types.js";
export type { TMITableMaxHeightProp } from "./lesmateriaal-import/tmiTable/hooks/resolveTMITableMaxHeight.js";
export type { DatabaseViewerSurfaceMode } from "./lesmateriaal-import/tmiTable/table/databaseViewerConstants.js";
export type { DatabaseViewerColumnMenuState } from "./lesmateriaal-import/tmiTable/table/DatabaseViewerColumnMenu.js";
export { HEADER_LONG_PRESS_MS } from "./lesmateriaal-import/tmiTable/table/databaseViewerConstants.js";

export { TmiRowReorderDndProvider } from "./lesmateriaal-import/tmiTable/context/TmiRowReorderDndProvider.js";
export type { TmiRowReorderDndProviderProps } from "./lesmateriaal-import/tmiTable/context/TmiRowReorderDndProvider.js";

export type {
  DatabaseViewerScopeSummary,
  DatabaseViewerScopeSummaryItem,
  TMITableScopeSummary,
  TMITableScopeSummaryItem,
} from "./lesmateriaal-import/shared-types/tmiTableMeta.types.js";
