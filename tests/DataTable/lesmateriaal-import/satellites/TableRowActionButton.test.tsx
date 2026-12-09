import { createTheme, ThemeProvider } from "@mui/material/styles";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TableRowActionButton } from "../../../../src/DataTable/lesmateriaal-import/satellites/TableRowActionButton.js";

const theme = createTheme();

describe("TableRowActionButton shape", () => {
  it("keeps the segment shape by default (inherits row corners)", () => {
    render(
      <ThemeProvider theme={theme}>
        <TableRowActionButton title="Verwijderen" onClick={vi.fn()}>
          x
        </TableRowActionButton>
      </ThemeProvider>,
    );
    const btn = screen.getByRole("button", { name: "Verwijderen" });
    expect(getComputedStyle(btn).borderRadius).not.toBe("50%");
  });

  it('renders a round button with shape="round"', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <ThemeProvider theme={theme}>
        <TableRowActionButton
          title="Verwijderen"
          onClick={onClick}
          shape="round"
          roundSizePx={28}
        >
          x
        </TableRowActionButton>
      </ThemeProvider>,
    );
    const btn = screen.getByRole("button", { name: "Verwijderen" });
    const style = getComputedStyle(btn);
    expect(style.borderRadius).toBe("50%");
    expect(style.width).toBe("28px");
    expect(style.height).toBe("28px");
    await user.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
