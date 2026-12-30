"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import clsx from "clsx";

import { navigationItems } from "@/content/navigation";


export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") setIsOpen(false);
  }, []);

  useEffect(() => {
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKeyDown]);

  return (
    <>
      <button
        className="fixed top-6 left-8 z-50 flex h-10 w-10 items-center justify-center text-mist hover:text-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-ink-black rounded-sm"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
      >
        {isOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

      {/* Fullscreen Overlay Menu — no motion, instant opacity toggle */}
      <div
        className={clsx(
          "fixed inset-0 z-40 bg-ink-black/95 backdrop-blur-md flex flex-col justify-between items-center py-20 px-6 overflow-y-auto",
          isOpen
            ? "opacity-100 pointer-events-auto transition-opacity duration-300 ease-out"
            : "opacity-0 pointer-events-none transition-opacity duration-200 ease-in"
        )}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!isOpen}
      >
        <div aria-hidden="true" className="absolute inset-0 bg-[url('/noise.png')] opacity-15 mix-blend-overlay pointer-events-none" />

        <div className="w-full max-w-2xl my-auto text-center z-10">
          {/* THE JOURNEY heading */}
          <p className="text-[10px] uppercase tracking-[0.4em] text-gold/80 mb-10 font-mono">
            The Journey
          </p>

          <nav aria-label="Main navigation" className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-left">
            {navigationItems.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.number}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={clsx(
                    "group flex items-baseline gap-4 p-2 rounded-sm focus:outline-none focus:ring-2 focus:ring-gold",
                    isActive
                      ? "bg-parchment/8"
                      : "hover:bg-parchment/5"
                  )}
                >
                  <span
                    className={clsx(
                      "text-xs tracking-widest font-mono font-light",
                      isActive ? "text-gold" : "text-crimson opacity-75"
                    )}
                  >
                    {link.number}
                  </span>
                  <span
                    className={clsx(
                      "text-lg md:text-xl font-serif tracking-[0.16em] uppercase",
                      isActive ? "text-white" : "text-mist hover:text-white"
                    )}
                  >
                    {link.label}
                  </span>
                  {/* Active indicator — subtle underline */}
                  {isActive && (
                    <span className="ml-auto w-4 h-px bg-gold" aria-hidden="true" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="z-10 text-center text-[10px] uppercase tracking-[0.3em] text-mist/40 pt-6">
          Press ESC to close
        </div>
      </div>
    </>
  );
}
