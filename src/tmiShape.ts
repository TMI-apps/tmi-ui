import type { Theme } from "@mui/material/styles";

/**
 * True when the consumer opted in with `tmiShape: { cornerRadius: "theme" }`:
 * package components then set no radius of their own and the consumer theme decides.
 */
export function usesThemeCornerRadius(theme: Theme): boolean {
  return theme.tmiShape?.cornerRadius === "theme";
}
