import { createContext, useContext, useMemo, type ReactNode } from "react";

export type WorkspaceDetailFullscreenValue = {
  /** Primary column is hidden; detail uses full workspace width. */
  active: boolean;
  toggle: () => void;
  /**
   * Toggle is meaningful: `lg+` inline detail, or the drawer below `lg` when
   * `TMITableWorkspace` has `detailDrawerExpandable` (not on phones, where the drawer is
   * already full width).
   */
  available: boolean;
  /**
   * Where the detail is shown. `"inline"`: column beside the table, `active` hides the table.
   * `"drawer"`: right-hand drawer, `active` widens it to the full window. Omitted → `"inline"`.
   */
  mode?: "inline" | "drawer";
};

const WorkspaceDetailFullscreenContext =
  createContext<WorkspaceDetailFullscreenValue | null>(null);

export function WorkspaceDetailFullscreenProvider({
  value,
  children,
}: {
  value: WorkspaceDetailFullscreenValue;
  children: ReactNode;
}) {
  const memo = useMemo(() => value, [value]);
  return (
    <WorkspaceDetailFullscreenContext.Provider value={memo}>
      {children}
    </WorkspaceDetailFullscreenContext.Provider>
  );
}

/** Returns null outside {@link TMITableWorkspace} or when toggle is unavailable. */
export function useWorkspaceDetailFullscreen(): WorkspaceDetailFullscreenValue | null {
  return useContext(WorkspaceDetailFullscreenContext);
}
