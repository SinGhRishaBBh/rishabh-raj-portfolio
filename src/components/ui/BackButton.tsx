"use client";

import React from "react";
import { useRouter, usePathname } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useUI } from "@/context/UIContext";

export function BackButton() {
  const router = useRouter();
  const pathname = usePathname();
  const { mode } = useUI();

  const hasHistory =
    typeof window !== "undefined" ? window.history.length > 1 : false;

  // Don't show on home page or in professional mode (has its own header)
  if (pathname === "/" || mode === "professional") return null;

  const handleBack = () => {
    if (hasHistory) {
      router.back();
    } else {
      router.push("/");
    }
  };

  const label = hasHistory ? "BACK" : "BACK TO PORTFOLIO";

  return (
    <button
      onClick={handleBack}
      className="fixed top-6 left-24 z-50 flex items-center gap-2 border border-parchment/20 bg-ink-black/60 px-4 py-2 text-xs uppercase tracking-[0.2em] text-mist backdrop-blur-sm hover:border-gold hover:text-white hover:bg-parchment/10 focus:outline-none focus:ring-2 focus:ring-gold rounded-sm"
      aria-label={label}
    >
      <ArrowLeft size={14} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
