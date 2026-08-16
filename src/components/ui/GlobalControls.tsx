"use client";

import React from "react";
import { useUI } from "@/context/UIContext";
import { LayoutGrid, Film } from "lucide-react";
import clsx from "clsx";

export function GlobalControls() {
  const { mode, setMode } = useUI();

  return (
    <div className="fixed top-6 right-8 z-50 flex items-center gap-4 text-mist">
      <button
        onClick={() => setMode(mode === "cinematic" ? "professional" : "cinematic")}
        className={clsx(
          "flex items-center gap-2 px-3 py-1.5 rounded-sm border transition-colors duration-200 text-xs tracking-widest uppercase font-mono font-semibold focus:outline-none focus:ring-2 focus:ring-gold",
          mode === "cinematic" 
            ? "border-mist/30 text-mist hover:text-white hover:border-gold/60 hover:bg-gold/10" 
            : "border-rose-800 text-rose-800 bg-rose-50"
        )}
        title={mode === "cinematic" ? "Switch to Professional View" : "Switch to Cinematic Mode"}
      >
        {mode === "cinematic" ? (
          <>
            <LayoutGrid size={15} />
            <span>Professional</span>
          </>
        ) : (
          <>
            <Film size={15} />
            <span>Cinematic</span>
          </>
        )}
      </button>
    </div>
  );
}
