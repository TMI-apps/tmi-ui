import ArrowBack from "@mui/icons-material/ArrowBack";
import Close from "@mui/icons-material/Close";
import CloseFullscreen from "@mui/icons-material/CloseFullscreen";
import Lock from "@mui/icons-material/Lock";
import OpenInFull from "@mui/icons-material/OpenInFull";
import {
  Box,
  CircularProgress,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { alpha, useTheme, type Theme } from "@mui/material/styles";
import { useEffect, useState, type ReactNode } from "react";
import { COVER_IMAGE_ACCEPT } from "../shared-utils/coverImageValidation.js";
import { COVER_IMAGE_OBJECT_POSITION } from "../shared-theme/defaultTheme.js";
import type {
  DetailHeroCoverMeta,
  DetailPanelHeroCoverEdit,
  DetailPanelHeaderExpandToggle,
} from "../shared-types/detailPanelHero.types.js";
import { detailHeroClampSx } from "./detailHeroTypography.js";
import { useWorkspaceDetailFullscreen } from "./context/WorkspaceDetailFullscreenContext.js";

/** Thumbnail edge length in the compact header row (px). */
export const DETAIL_COMPACT_THUMBNAIL_PX = 52;

const DEFAULT_EXPAND_LABEL = "Groot weergeven";
const DEFAULT_COLLAPSE_LABEL = "Klein weergeven";

/** Plain (non-frosted) round icon buttons for the compact header row. */
export function detailCompactIconButtonSx(theme: Theme) {
  const size = theme.detailPanelHero?.overlay?.iconButtonPx ?? 36;
  return {
    p: 0.5,
    width: size,
    height: size,
    borderRadius: "50%",
    color: theme.palette.text.secondary,
    border: `1px solid ${theme.palette.divider}`,
    "&:hover": { bgcolor: theme.palette.action.hover },
  } as const;
}

function CompactThumbnailImage({ meta }: { meta: DetailHeroCoverMeta }) {
  const [imgSrc, setImgSrc] = useState(meta.src);
  useEffect(() => {
    setImgSrc(meta.src);
  }, [meta.src, meta.fallbackSrc]);
  return (
    <Box
      component="img"
      src={imgSrc}
      alt=""
      aria-hidden
      onError={() => {
        if (meta.fallbackSrc && imgSrc !== meta.fallbackSrc) {
          setImgSrc(meta.fallbackSrc);
        }
      }}
      sx={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: COVER_IMAGE_OBJECT_POSITION,
      }}
    />
  );
}

function CompactThumbnail({
  heroImageMeta,
  heroCoverEdit,
}: {
  heroImageMeta: DetailHeroCoverMeta | null | undefined;
  heroCoverEdit: DetailPanelHeroCoverEdit | null | undefined;
}) {
  const theme = useTheme();
  const showEdit = Boolean(heroCoverEdit);
  const editable = heroCoverEdit?.editable ?? false;
  const locked = showEdit && !editable;
  const fallbackBg =
    theme.detailPanelHero?.hero?.fallbackBg ?? theme.palette.action.selected;

  const surface = (
    <Box
      data-testid="detail-compact-thumbnail"
      role={editable ? "button" : undefined}
      tabIndex={editable ? 0 : undefined}
      aria-label={
        editable
          ? "Coverafbeelding wijzigen"
          : locked
            ? heroCoverEdit?.lockedReason
            : undefined
      }
      onClick={editable ? heroCoverEdit?.onCoverClick : undefined}
      onKeyDown={
        editable
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                heroCoverEdit?.onCoverClick();
              }
            }
          : undefined
      }
      onDrop={showEdit ? heroCoverEdit?.onDrop : undefined}
      onDragOver={showEdit ? heroCoverEdit?.onDragOver : undefined}
      onDragLeave={showEdit ? heroCoverEdit?.onDragLeave : undefined}
      sx={{
        position: "relative",
        flexShrink: 0,
        width: DETAIL_COMPACT_THUMBNAIL_PX,
        height: DETAIL_COMPACT_THUMBNAIL_PX,
        borderRadius: `${Number(theme.shape.borderRadius) * 2}px`,
        overflow: "hidden",
        bgcolor: fallbackBg,
        cursor: editable ? "pointer" : "default",
        "&:focus-visible": {
          outline: `2px solid ${theme.palette.primary.main}`,
          outlineOffset: 2,
        },
        ...(editable && heroCoverEdit?.dragActive && heroCoverEdit.dropSurfaceSx
          ? heroCoverEdit.dropSurfaceSx(theme)
          : {}),
      }}
    >
      {heroImageMeta ? <CompactThumbnailImage meta={heroImageMeta} /> : null}
      {editable ? (
        <input
          ref={heroCoverEdit?.fileInputRef}
          type="file"
          accept={COVER_IMAGE_ACCEPT}
          hidden
          onChange={heroCoverEdit?.onFileInputChange}
        />
      ) : null}
      {heroCoverEdit?.uploading ? (
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: (t) => alpha(t.palette.common.black, 0.35),
          }}
        >
          <CircularProgress size={20} sx={{ color: "common.white" }} />
        </Box>
      ) : null}
      {locked && heroCoverEdit?.lockedReason ? (
        <Box
          sx={{
            position: "absolute",
            right: 2,
            bottom: 2,
            display: "flex",
            p: 0.25,
            borderRadius: 0.5,
            bgcolor: (t) => alpha(t.palette.common.black, 0.45),
            color: "common.white",
          }}
        >
          <Lock sx={{ fontSize: 12 }} aria-hidden />
        </Box>
      ) : null}
    </Box>
  );

  if (locked && heroCoverEdit?.lockedReason) {
    return <Tooltip title={heroCoverEdit.lockedReason}>{surface}</Tooltip>;
  }
  if (editable) {
    return <Tooltip title="Coverafbeelding wijzigen">{surface}</Tooltip>;
  }
  return surface;
}

function useResolvedExpandToggle(
  expandToggle: DetailPanelHeaderExpandToggle | null | undefined,
): DetailPanelHeaderExpandToggle | null {
  const workspaceFullscreen = useWorkspaceDetailFullscreen();
  if (expandToggle === null) return null;
  if (expandToggle) return expandToggle;
  if (workspaceFullscreen?.available) {
    return {
      expanded: workspaceFullscreen.active,
      onToggle: workspaceFullscreen.toggle,
    };
  }
  return null;
}

export type DetailPanelCompactHeaderProps = {
  title: string;
  titleLeadingSlot?: ReactNode;
  subtitle?: string | null;
  typeLabel?: string | null;
  heroImageMeta?: DetailHeroCoverMeta | null;
  heroCoverEdit?: DetailPanelHeroCoverEdit | null;
  breadcrumbSlot?: ReactNode;
  expandToggle?: DetailPanelHeaderExpandToggle | null;
  onBack?: () => void;
  /** Close button at the far right of the path bar (after the ⤢/⤡ toggle). */
  onClose?: () => void;
  /** Right-aligned action buttons (rendered by the parent header). */
  actions: ReactNode;
  centerToolbarSlot?: ReactNode;
  heroBottomSlot?: ReactNode;
  statsStrip?: ReactNode;
};

/**
 * Compact detail header: optional path bar (breadcrumb + ⤢/⤡ + close), then one row with
 * thumbnail, type, title and actions, then optional meta / stats rows in normal flow.
 * Internal — consumers opt in through `DetailPanelHeroHeader` `headerVariant="compact"`.
 */
export function DetailPanelCompactHeader({
  title,
  titleLeadingSlot,
  subtitle,
  typeLabel,
  heroImageMeta,
  heroCoverEdit,
  breadcrumbSlot,
  expandToggle,
  onBack,
  onClose,
  actions,
  centerToolbarSlot,
  heroBottomSlot,
  statsStrip,
}: DetailPanelCompactHeaderProps) {
  const theme = useTheme();
  const toggle = useResolvedExpandToggle(expandToggle);
  const showPathBar = Boolean(breadcrumbSlot || toggle || onBack || onClose);
  const toggleLabel = toggle
    ? toggle.expanded
      ? (toggle.collapseLabel ?? DEFAULT_COLLAPSE_LABEL)
      : (toggle.expandLabel ?? DEFAULT_EXPAND_LABEL)
    : "";

  return (
    <Box data-testid="detail-compact-header">
      {showPathBar ? (
        <Stack
          direction="row"
          spacing={0.5}
          data-testid="detail-compact-path-bar"
          sx={{
            alignItems: "center",
            minHeight: 40,
            px: 1.5,
            py: 0.5,
            borderBottom: 1,
            borderColor: "divider",
            color: "text.secondary",
          }}
        >
          {onBack ? (
            <IconButton aria-label="Terug" onClick={onBack} size="small">
              <ArrowBack fontSize="small" />
            </IconButton>
          ) : null}
          <Box
            sx={{
              flex: 1,
              minWidth: 0,
              overflow: "hidden",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis",
              typography: "body2",
            }}
          >
            {breadcrumbSlot}
          </Box>
          {toggle ? (
            <Tooltip title={toggleLabel}>
              <IconButton
                aria-label={toggleLabel}
                aria-pressed={toggle.expanded}
                onClick={toggle.onToggle}
                size="small"
                sx={(t) => ({
                  ...detailCompactIconButtonSx(t),
                  width: 28,
                  height: 28,
                })}
              >
                {toggle.expanded ? (
                  <CloseFullscreen fontSize="small" />
                ) : (
                  <OpenInFull fontSize="small" />
                )}
              </IconButton>
            </Tooltip>
          ) : null}
          {onClose ? (
            <IconButton
              aria-label="Paneel sluiten"
              onClick={onClose}
              size="small"
              sx={(t) => ({
                ...detailCompactIconButtonSx(t),
                width: 28,
                height: 28,
              })}
            >
              <Close fontSize="small" />
            </IconButton>
          ) : null}
        </Stack>
      ) : null}

      <Box sx={{ px: 1.75, pt: 1.5, pb: 1 }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          <CompactThumbnail
            heroImageMeta={heroImageMeta}
            heroCoverEdit={heroCoverEdit}
          />
          <Box sx={{ flex: 1, minWidth: 0 }}>
            {typeLabel ? (
              <Typography
                variant="caption"
                component="div"
                sx={{ color: "text.secondary", lineHeight: 1.3 }}
              >
                {typeLabel}
              </Typography>
            ) : null}
            <Stack
              direction="row"
              spacing={0.75}
              alignItems="center"
              useFlexGap
            >
              {titleLeadingSlot}
              <Typography
                variant="subtitle1"
                component="h2"
                title={title}
                sx={{
                  m: 0,
                  flex: 1,
                  minWidth: 0,
                  fontWeight: 700,
                  lineHeight: 1.25,
                  fontFamily: theme.typography.fontFamily,
                  ...detailHeroClampSx(2),
                }}
              >
                {title}
              </Typography>
            </Stack>
            {subtitle ? (
              <Typography
                variant="body2"
                title={subtitle}
                sx={{
                  color: "text.secondary",
                  m: 0,
                  ...detailHeroClampSx(1),
                }}
              >
                {subtitle}
              </Typography>
            ) : null}
          </Box>
          {centerToolbarSlot ? (
            <Box sx={{ flexShrink: 0, display: "flex", alignItems: "center" }}>
              {centerToolbarSlot}
            </Box>
          ) : null}
          <Box sx={{ flexShrink: 0, display: "flex", alignItems: "center" }}>
            {actions}
          </Box>
        </Stack>
        {heroBottomSlot ? (
          <Box
            data-testid="detail-compact-meta"
            sx={{ mt: 1, width: "100%", minWidth: 0 }}
          >
            {heroBottomSlot}
          </Box>
        ) : null}
        {statsStrip ? <Box sx={{ mt: 1 }}>{statsStrip}</Box> : null}
      </Box>
    </Box>
  );
}
