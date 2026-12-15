import { createRef, type ReactNode } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  DetailPanelHeroHeader,
  type DetailPanelHeroHeaderProps,
} from "../../../../src/DataTable/lesmateriaal-import/tmiTable/DetailPanelHeroHeader.js";
import { WorkspaceDetailFullscreenProvider } from "../../../../src/DataTable/lesmateriaal-import/tmiTable/context/WorkspaceDetailFullscreenContext.js";
import { createTmiTableTheme } from "../../../../src/DataTable/lesmateriaal-import/theme/createTmiTableTheme.js";

const theme = createTmiTableTheme(createTheme());

function withTheme(children: ReactNode) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}

function baseProps(
  overrides: Partial<DetailPanelHeroHeaderProps> = {},
): DetailPanelHeroHeaderProps {
  return {
    loading: false,
    recordPresent: true,
    title: "Filterbubbel Lvl. 1",
    isAdmin: true,
    onClose: vi.fn(),
    onEdit: vi.fn(),
    ...overrides,
  };
}

describe("DetailPanelHeroHeader headerVariant", () => {
  it("defaults to the hero layout (no compact header)", () => {
    render(withTheme(<DetailPanelHeroHeader {...baseProps()} />));
    expect(screen.queryByTestId("detail-compact-header")).toBeNull();
    expect(
      screen.getByRole("heading", { name: "Filterbubbel Lvl. 1" }),
    ).toBeInTheDocument();
  });

  it("ignores compact-only props in the hero layout", () => {
    render(
      withTheme(
        <DetailPanelHeroHeader
          {...baseProps({
            typeLabel: "Les",
            breadcrumbSlot: <span>Bibliotheek</span>,
            expandToggle: { expanded: false, onToggle: vi.fn() },
          })}
        />,
      ),
    );
    expect(screen.queryByText("Les")).toBeNull();
    expect(screen.queryByText("Bibliotheek")).toBeNull();
    expect(
      screen.queryByRole("button", { name: "Groot weergeven" }),
    ).toBeNull();
  });

  it("renders type, title, path bar and meta slot in compact", () => {
    render(
      withTheme(
        <DetailPanelHeroHeader
          {...baseProps({
            headerVariant: "compact",
            typeLabel: "Les",
            breadcrumbSlot: <span>Bibliotheek › XP Mediawijsheid</span>,
            heroBottomSlot: <span>Live</span>,
            heroImageMeta: {
              src: "https://example.test/c.jpg",
              fallbackSrc: null,
            },
          })}
        />,
      ),
    );
    expect(screen.getByTestId("detail-compact-header")).toBeInTheDocument();
    expect(screen.getByText("Les")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Filterbubbel Lvl. 1" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Bibliotheek › XP Mediawijsheid"),
    ).toBeInTheDocument();
    expect(screen.getByTestId("detail-compact-meta")).toHaveTextContent("Live");
    expect(screen.getByTestId("detail-compact-thumbnail")).toBeInTheDocument();
  });

  it("keeps edit, save, delete, extra actions and close working in compact", async () => {
    const user = userEvent.setup();
    const onEdit = vi.fn();
    const onClose = vi.fn();
    const onDelete = vi.fn();
    const onFavorite = vi.fn();
    const { rerender } = render(
      withTheme(
        <DetailPanelHeroHeader
          {...baseProps({
            headerVariant: "compact",
            onEdit,
            onClose,
            canDelete: true,
            onDelete,
            heroRailExtraActions: (
              <button type="button" onClick={onFavorite}>
                Favoriet
              </button>
            ),
          })}
        />,
      ),
    );
    await user.click(screen.getByRole("button", { name: "Bewerken" }));
    await user.click(screen.getByRole("button", { name: "Verwijderen" }));
    await user.click(screen.getByRole("button", { name: "Favoriet" }));
    await user.click(screen.getByRole("button", { name: "Paneel sluiten" }));
    expect(onEdit).toHaveBeenCalledTimes(1);
    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(onFavorite).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);

    const onSave = vi.fn();
    const onCancelEdit = vi.fn();
    rerender(
      withTheme(
        <DetailPanelHeroHeader
          {...baseProps({
            headerVariant: "compact",
            editMode: true,
            onSave,
            onCancelEdit,
          })}
        />,
      ),
    );
    await user.click(screen.getByRole("button", { name: "Opslaan" }));
    await user.click(screen.getByRole("button", { name: "Bewerken stoppen" }));
    expect(onSave).toHaveBeenCalledTimes(1);
    expect(onCancelEdit).toHaveBeenCalledTimes(1);
  });

  it("uses an explicit expandToggle with ⤢/⤡ labels", async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    const { rerender } = render(
      withTheme(
        <DetailPanelHeroHeader
          {...baseProps({
            headerVariant: "compact",
            expandToggle: { expanded: false, onToggle },
          })}
        />,
      ),
    );
    await user.click(screen.getByRole("button", { name: "Groot weergeven" }));
    expect(onToggle).toHaveBeenCalledTimes(1);

    rerender(
      withTheme(
        <DetailPanelHeroHeader
          {...baseProps({
            headerVariant: "compact",
            expandToggle: { expanded: true, onToggle },
          })}
        />,
      ),
    );
    expect(
      screen.getByRole("button", { name: "Klein weergeven" }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  it("falls back to the workspace fullscreen toggle, and null disables it", async () => {
    const user = userEvent.setup();
    const toggle = vi.fn();
    const value = { active: false, toggle, available: true };
    const { rerender } = render(
      withTheme(
        <WorkspaceDetailFullscreenProvider value={value}>
          <DetailPanelHeroHeader {...baseProps({ headerVariant: "compact" })} />
        </WorkspaceDetailFullscreenProvider>,
      ),
    );
    await user.click(screen.getByRole("button", { name: "Groot weergeven" }));
    expect(toggle).toHaveBeenCalledTimes(1);

    rerender(
      withTheme(
        <WorkspaceDetailFullscreenProvider value={value}>
          <DetailPanelHeroHeader
            {...baseProps({ headerVariant: "compact", expandToggle: null })}
          />
        </WorkspaceDetailFullscreenProvider>,
      ),
    );
    expect(
      screen.queryByRole("button", { name: "Groot weergeven" }),
    ).toBeNull();
    // The path bar stays for Sluiten, without the ⤢/⤡ button.
    expect(screen.getByTestId("detail-compact-path-bar")).toBeInTheDocument();
  });

  it("shows Terug in the path bar when onBack is set", async () => {
    const user = userEvent.setup();
    const onBack = vi.fn();
    render(
      withTheme(
        <DetailPanelHeroHeader
          {...baseProps({ headerVariant: "compact", onBack })}
        />,
      ),
    );
    await user.click(screen.getByRole("button", { name: "Terug" }));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it("makes the thumbnail the cover edit target in compact", async () => {
    const user = userEvent.setup();
    const onCoverClick = vi.fn();
    const onDrop = vi.fn();
    render(
      withTheme(
        <DetailPanelHeroHeader
          {...baseProps({
            headerVariant: "compact",
            heroCoverEdit: {
              editable: true,
              fileInputRef: createRef<HTMLInputElement>(),
              onCoverClick,
              onFileInputChange: vi.fn(),
              onDrop,
              onDragOver: vi.fn(),
              onDragLeave: vi.fn(),
            },
          })}
        />,
      ),
    );
    const thumb = screen.getByRole("button", {
      name: "Coverafbeelding wijzigen",
    });
    await user.click(thumb);
    expect(onCoverClick).toHaveBeenCalledTimes(1);
    fireEvent.drop(thumb);
    expect(onDrop).toHaveBeenCalledTimes(1);
  });

  it("does not make a locked cover clickable", () => {
    render(
      withTheme(
        <DetailPanelHeroHeader
          {...baseProps({
            headerVariant: "compact",
            heroCoverEdit: {
              editable: false,
              lockedReason: "Alleen de eigenaar",
              fileInputRef: createRef<HTMLInputElement>(),
              onCoverClick: vi.fn(),
              onFileInputChange: vi.fn(),
              onDrop: vi.fn(),
              onDragOver: vi.fn(),
              onDragLeave: vi.fn(),
            },
          })}
        />,
      ),
    );
    expect(
      screen.queryByRole("button", { name: "Coverafbeelding wijzigen" }),
    ).toBeNull();
    expect(screen.getByTestId("detail-compact-thumbnail")).toHaveAttribute(
      "aria-label",
      "Alleen de eigenaar",
    );
  });
  it("puts headerMenuItems in a ⋮ menu and passes the ⋮ button as anchor", async () => {
    const user = userEvent.setup();
    const onFavorite = vi.fn();
    render(
      withTheme(
        <DetailPanelHeroHeader
          {...baseProps({
            headerVariant: "compact",
            canDelete: true,
            onDelete: vi.fn(),
            headerMenuItems: [
              { id: "fav", label: "Favoriet", onClick: onFavorite },
              {
                id: "off",
                label: "Uit",
                onClick: vi.fn(),
                disabled: true,
                disabledTitle: "Alleen voor eigenaar",
              },
            ],
          })}
        />,
      ),
    );
    expect(
      screen.getByRole("button", { name: "Bewerken" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Verwijderen" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("menuitem", { name: "Favoriet" })).toBeNull();
    const more = screen.getByRole("button", { name: "Meer acties" });
    await user.click(more);
    expect(screen.getByRole("menuitem", { name: /^Uit/ })).toHaveAttribute(
      "aria-disabled",
      "true",
    );
    expect(screen.getByText("Alleen voor eigenaar")).toBeInTheDocument();
    await user.click(screen.getByRole("menuitem", { name: "Favoriet" }));
    expect(onFavorite).toHaveBeenCalledWith(more);
  });

  it("renders no ⋮ button without menu items", () => {
    render(
      withTheme(
        <DetailPanelHeroHeader {...baseProps({ headerVariant: "compact" })} />,
      ),
    );
    expect(screen.queryByRole("button", { name: "Meer acties" })).toBeNull();
  });

  it("moves Eigen versie into the ⋮ menu in compact", async () => {
    const user = userEvent.setup();
    const onBranch = vi.fn();
    render(
      withTheme(
        <DetailPanelHeroHeader
          {...baseProps({
            headerVariant: "compact",
            isAdmin: false,
            branchInsteadOfEdit: { onClick: onBranch },
          })}
        />,
      ),
    );
    expect(
      screen.queryByRole("button", { name: "Maak een eigen versie" }),
    ).toBeNull();
    await user.click(screen.getByRole("button", { name: "Meer acties" }));
    await user.click(
      screen.getByRole("menuitem", { name: "Maak een eigen versie" }),
    );
    expect(onBranch).toHaveBeenCalledTimes(1);
  });

  it("keeps Eigen versie as an icon button in the hero", () => {
    render(
      withTheme(
        <DetailPanelHeroHeader
          {...baseProps({
            isAdmin: false,
            branchInsteadOfEdit: { onClick: vi.fn() },
          })}
        />,
      ),
    );
    expect(
      screen.getByRole("button", { name: "Maak een eigen versie" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Meer acties" })).toBeNull();
  });

  it("shows the ⋮ menu in the hero when headerMenuItems are passed", () => {
    render(
      withTheme(
        <DetailPanelHeroHeader
          {...baseProps({
            headerMenuItems: [{ id: "a", label: "A", onClick: vi.fn() }],
          })}
        />,
      ),
    );
    expect(
      screen.getByRole("button", { name: "Meer acties" }),
    ).toBeInTheDocument();
  });

  it("puts Sluiten at the far right of the path bar in compact, after ⤢/⤡", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      withTheme(
        <DetailPanelHeroHeader
          {...baseProps({
            headerVariant: "compact",
            onClose,
            breadcrumbSlot: <span>Bibliotheek</span>,
            expandToggle: { expanded: false, onToggle: vi.fn() },
          })}
        />,
      ),
    );
    const pathBar = screen.getByTestId("detail-compact-path-bar");
    const closeButtons = screen.getAllByRole("button", {
      name: "Paneel sluiten",
    });
    expect(closeButtons).toHaveLength(1);
    expect(pathBar).toContainElement(closeButtons[0]);
    const pathButtons = pathBar.querySelectorAll("button");
    expect(pathButtons[pathButtons.length - 1]).toBe(closeButtons[0]);
    expect(pathButtons[pathButtons.length - 2]).toHaveAttribute(
      "aria-label",
      "Groot weergeven",
    );
    await user.click(closeButtons[0]);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("shows the path bar with only Sluiten when there is no breadcrumb or toggle", () => {
    render(
      withTheme(
        <DetailPanelHeroHeader
          {...baseProps({ headerVariant: "compact", expandToggle: null })}
        />,
      ),
    );
    const pathBar = screen.getByTestId("detail-compact-path-bar");
    expect(pathBar.querySelectorAll("button")).toHaveLength(1);
    expect(
      within(pathBar).getByRole("button", { name: "Paneel sluiten" }),
    ).toBeInTheDocument();
  });

  it("keeps Sluiten in the hero rail (no path bar) in the hero layout", () => {
    render(withTheme(<DetailPanelHeroHeader {...baseProps()} />));
    expect(screen.queryByTestId("detail-compact-path-bar")).toBeNull();
    expect(
      screen.getAllByRole("button", { name: "Paneel sluiten" }),
    ).toHaveLength(1);
  });

  it("opens the ⋮ menu above the workspace detail drawer", async () => {
    const user = userEvent.setup();
    render(
      withTheme(
        <DetailPanelHeroHeader
          {...baseProps({
            headerVariant: "compact",
            headerMenuItems: [{ id: "a", label: "A", onClick: vi.fn() }],
          })}
        />,
      ),
    );
    await user.click(screen.getByRole("button", { name: "Meer acties" }));
    const menu = await screen.findByRole("menu");
    const root = menu.closest(".MuiPopover-root, .MuiMenu-root");
    expect(root).not.toBeNull();
    // Workspace detail Drawer sits at modal + 3; the menu must be above it.
    expect(getComputedStyle(root as Element).zIndex).toBe(
      String(theme.zIndex.modal + 4),
    );
  });

  it("drops the divider under the compact header when a stats strip is shown", () => {
    const { container, rerender } = render(
      withTheme(
        <DetailPanelHeroHeader {...baseProps({ headerVariant: "compact" })} />,
      ),
    );
    expect(
      container.querySelector('[data-compact-header-divider="true"]'),
    ).not.toBeNull();
    rerender(
      withTheme(
        <DetailPanelHeroHeader
          {...baseProps({
            headerVariant: "compact",
            statsStrip: <div>Tijdsduur</div>,
          })}
        />,
      ),
    );
    expect(
      container.querySelector('[data-compact-header-divider="true"]'),
    ).toBeNull();
  });
});
