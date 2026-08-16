"use client";

import React, { createContext, useContext, useState } from "react";

type UIMode = "cinematic" | "professional";

interface UIContextType {
  mode: UIMode;
  setMode: (mode: UIMode) => void;
}

const UIContext = createContext<UIContextType | undefined>(undefined);

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<UIMode>("cinematic");

  return (
    <UIContext.Provider
      value={{
        mode,
        setMode,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const context = useContext(UIContext);
  if (context === undefined) {
    throw new Error("useUI must be used within a UIProvider");
  }
  return context;
}
