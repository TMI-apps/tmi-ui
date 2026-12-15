import MoreVert from "@mui/icons-material/MoreVert";
import {
  CircularProgress,
  Divider,
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Tooltip,
} from "@mui/material";
import type { Theme } from "@mui/material/styles";
import { Fragment, useId, useState } from "react";
import { useWorkspaceDrawerOverlayZIndex } from "../shared-context/PortaledOverlayStackContext.js";
import type { DetailPanelHeaderMenuItem } from "../shared-types/detailPanelHero.types.js";

const MENU_LABEL = "Meer acties";

/**
 * Round ⋮ button with a menu of header actions (favourite, copy, versions, …).
 * The menu closes before `onClick` runs; `onClick` gets the ⋮ button as anchor so a
 * consumer can open its own popover (e.g. a version picker) in the same place.
 */
export function DetailPanelHeaderOverflowMenu({
  items,
  iconButtonSx,
}: {
  items: DetailPanelHeaderMenuItem[];
  iconButtonSx: (theme: Theme) => Record<string, unknown>;
}) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const menuId = useId();
  const open = Boolean(anchorEl);
  // Above the workspace detail Drawer (modal + 3), same tier as UnsavedChangesDialog.
  const overlayZ = useWorkspaceDrawerOverlayZIndex();
  if (items.length === 0) return null;

  return (
    <>
      <Tooltip title={MENU_LABEL}>
        <IconButton
          aria-label={MENU_LABEL}
          aria-haspopup="menu"
          aria-expanded={open ? "true" : undefined}
          aria-controls={open ? menuId : undefined}
          onClick={(e) => setAnchorEl(e.currentTarget)}
          size="small"
          sx={(t) => iconButtonSx(t)}
        >
          <MoreVert />
        </IconButton>
      </Tooltip>
      <Menu
        id={menuId}
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{ root: { sx: { zIndex: overlayZ } } }}
      >
        {items.map((item, index) => (
          <Fragment key={item.id}>
            {item.dividerBefore && index > 0 ? <Divider /> : null}
            <MenuItem
              selected={item.selected}
              disabled={item.disabled || item.pending}
              onClick={() => {
                const anchor = anchorEl;
                setAnchorEl(null);
                if (anchor) item.onClick(anchor);
              }}
            >
              {item.icon || item.pending ? (
                <ListItemIcon>
                  {item.pending ? (
                    <CircularProgress size={18} color="inherit" />
                  ) : (
                    item.icon
                  )}
                </ListItemIcon>
              ) : null}
              <ListItemText
                primary={item.label}
                secondary={
                  item.disabled && item.disabledTitle
                    ? item.disabledTitle
                    : item.secondary
                }
              />
            </MenuItem>
          </Fragment>
        ))}
      </Menu>
    </>
  );
}
