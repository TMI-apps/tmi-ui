/**
 * Regression: package components must not override the consumer's corner radius when the
 * consumer opts in with `tmiShape: { cornerRadius: "theme" }`, and must keep the 1.x
 * fixed 8px when it does not (no silent default flip).
 *
 * Theme mirrors MILA's SHAPE tokens: field 12 (MuiOutlinedInput) / card 22 (MuiPaper).
 */
import { createTheme, ThemeProvider, type Theme } from "@mui/material/styles";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AutocompleteSelectField } from "../src/AutocompleteSelect/AutocompleteSelectField.js";
import { TMITableWorkspace } from "../src/DataTable/lesmateriaal-import/tmiTable/TMITableWorkspace.js";

const FIELD_PX = 12;
const CARD_PX = 22;

function consumerTheme(cornerRadius?: "fixed" | "theme"): Theme {
  return createTheme({
    shape: { borderRadius: 4 },
    ...(cornerRadius ? { tmiShape: { cornerRadius } } : {}),
    components: {
      MuiOutlinedInput: {
        styleOverrides: { root: { borderRadius: `${FIELD_PX}px` } },
      },
      MuiPaper: {
        styleOverrides: { rounded: { borderRadius: `${CARD_PX}px` } },
      },
    },
  });
}

function renderWith(theme: Theme, ui: ReactNode) {
  return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);
}

const OPTIONS = [
  { id: "1", label: "Alpha" },
  { id: "2", label: "Beta" },
];

function radiusOf(el: Element): string {
  return getComputedStyle(el).borderRadius;
}

async function openAutocomplete(
  theme: Theme,
  mode: "single" | "multiple",
): Promise<{ input: Element; paper: Element }> {
  const user = userEvent.setup();
  renderWith(
    theme,
    mode === "single" ? (
      <AutocompleteSelectField
        mode="single"
        label="Pick"
        options={OPTIONS}
        value={null}
        onChange={() => undefined}
      />
    ) : (
      <AutocompleteSelectField
        mode="multiple"
        label="Pick"
        options={OPTIONS}
        value={[]}
        onChange={() => undefined}
      />
    ),
  );
  const combobox = screen.getByRole("combobox", { name: /pick/i });
  await user.click(combobox);
  const listbox = await screen.findByRole("listbox");
  const paper = listbox.closest(".MuiAutocomplete-paper");
  const input = combobox.closest(".MuiOutlinedInput-root");
  if (!paper || !input) throw new Error("autocomplete parts not found");
  return { input, paper };
}

describe("tmiShape.cornerRadius", () => {
  describe.each(["single", "multiple"] as const)(
    "AutocompleteSelectField (%s)",
    (mode) => {
      it('"theme": input and dropdown paper take the consumer theme radius', async () => {
        const { input, paper } = await openAutocomplete(
          consumerTheme("theme"),
          mode,
        );
        expect(radiusOf(input)).toBe(`${FIELD_PX}px`);
        expect(radiusOf(paper)).toBe(`${CARD_PX}px`);
      });

      it("default (no tmiShape): keeps the 1.x fixed 8px on input and paper", async () => {
        const { input, paper } = await openAutocomplete(consumerTheme(), mode);
        expect(radiusOf(input)).toBe("8px");
        expect(radiusOf(paper)).toBe("8px");
      });

      it('"fixed": same as the default', async () => {
        const { input, paper } = await openAutocomplete(
          consumerTheme("fixed"),
          mode,
        );
        expect(radiusOf(input)).toBe("8px");
        expect(radiusOf(paper)).toBe("8px");
      });
    },
  );

  it('"theme": autocomplete matches a plain MUI Select next to it', async () => {
    const theme = consumerTheme("theme");
    const user = userEvent.setup();
    renderWith(
      theme,
      <>
        <AutocompleteSelectField
          mode="single"
          label="Pick"
          options={OPTIONS}
          value={null}
          onChange={() => undefined}
        />
        <TextField select label="Plain" value="" data-testid="plain-select">
          <MenuItem value="a">A</MenuItem>
        </TextField>
      </>,
    );
    const plainInput = within(screen.getByTestId("plain-select")).getByRole(
      "combobox",
    );
    const plainRoot = plainInput.closest(".MuiOutlinedInput-root");
    const autoRoot = screen
      .getByRole("combobox", { name: /pick/i })
      .closest(".MuiOutlinedInput-root");
    expect(plainRoot && radiusOf(plainRoot)).toBe(`${FIELD_PX}px`);
    expect(autoRoot && radiusOf(autoRoot)).toBe(radiusOf(plainRoot!));

    await user.click(plainInput);
    const menuPaper = (await screen.findByRole("listbox")).closest(
      ".MuiPaper-root",
    );
    expect(menuPaper && radiusOf(menuPaper)).toBe(`${CARD_PX}px`);
  });
});

describe("TMITableWorkspace detail pane corner", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  function renderOpenDetail(theme: Theme) {
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    );
    // lg+ check in the workspace uses `useMediaQuery(theme.breakpoints.down("lg"))`:
    // `matches: false` means inline column.
    return renderWith(
      theme,
      <TMITableWorkspace
        leftHeader={<div>Filters</div>}
        table={<div>Table</div>}
        detailOpen
        detailPanel={<div>Detail</div>}
      />,
    );
  }

  it('"theme": the pane is an outlined MUI Paper with the consumer card radius', () => {
    renderOpenDetail(consumerTheme("theme"));
    const pane = screen.getByTestId("tmi-workspace-detail-column");
    expect(pane).toHaveClass("MuiPaper-outlined");
    expect(radiusOf(pane)).toBe(`${CARD_PX}px`);
  });

  it("default: keeps the fixed 8px pane (2 × shape 4)", () => {
    renderOpenDetail(consumerTheme());
    const pane = screen.getByTestId("tmi-workspace-detail-column");
    expect(pane).not.toHaveClass("MuiPaper-root");
    expect(radiusOf(pane)).toBe("8px");
  });
});
