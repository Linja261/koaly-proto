"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type ViewMode = "patient" | "therapist";

type ViewToggleContextValue = {
  view: ViewMode;
  setView: (v: ViewMode) => void;
};

const ViewToggleContext = createContext<ViewToggleContextValue | null>(null);

export function ViewToggleProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<ViewMode>("patient");
  return (
    <ViewToggleContext.Provider value={{ view, setView }}>
      {children}
    </ViewToggleContext.Provider>
  );
}

export function useViewToggle() {
  const ctx = useContext(ViewToggleContext);
  if (!ctx) throw new Error("useViewToggle must be used within ViewToggleProvider");
  return ctx;
}
