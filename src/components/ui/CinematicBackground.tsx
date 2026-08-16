"use client";

import React from "react";
import Image from "next/image";
import clsx from "clsx";

interface CinematicBackgroundProps {
  image: string;
  mobileImage?: string;
  alt?: string;
  overlayIntensity?: "light" | "medium" | "heavy" | "custom";
  positionDesktop?: string;
  positionMobile?: string;
  parallax?: boolean;
  brightness?: number;
  blur?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function CinematicBackground({
  image,
  mobileImage,
  alt = "",
  overlayIntensity = "medium",
  positionDesktop = "object-center",
  positionMobile = "object-center",
  brightness = 1,
  blur = false,
  className,
  children,
}: CinematicBackgroundProps) {
  const overlayGradients = {
    light: (
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,16,17,0.6)_0%,rgba(15,16,17,0.15)_30%,rgba(15,16,17,0.7)_100%)]" />
    ),
    medium: (
      <>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,16,17,0.82)_0%,rgba(15,16,17,0.22)_28%,rgba(15,16,17,0.58)_70%,rgba(15,16,17,0.97)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,16,17,0.8)_0%,rgba(15,16,17,0.32)_42%,rgba(15,16,17,0.32)_58%,rgba(15,16,17,0.8)_100%)]" />
      </>
    ),
    heavy: (
      <>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,16,17,0.92)_0%,rgba(15,16,17,0.45)_30%,rgba(15,16,17,0.75)_70%,rgba(15,16,17,0.98)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,16,17,0.88)_0%,rgba(15,16,17,0.5)_40%,rgba(15,16,17,0.5)_60%,rgba(15,16,17,0.88)_100%)]" />
      </>
    ),
    custom: null,
  };

  return (
    <div className={clsx("relative min-h-screen bg-ink-black", className)}>
      {/* Fixed background image layer */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          filter: `brightness(${brightness}) ${blur ? "blur(4px)" : ""}`,
        }}
      >
        {/* Desktop Image */}
        <div className={clsx("absolute inset-0", mobileImage ? "hidden md:block" : "block")}>
          <Image
            src={image}
            alt={alt}
            fill
            priority
            sizes="100vw"
            className={clsx("object-cover", positionDesktop)}
            onError={() => {}}
          />
        </div>

        {/* Mobile Image (if specified) */}
        {mobileImage && (
          <div className="absolute inset-0 block md:hidden">
            <Image
              src={mobileImage}
              alt={alt}
              fill
              priority
              sizes="100vw"
              className={clsx("object-cover", positionMobile)}
              onError={() => {}}
            />
          </div>
        )}

        {/* Adaptive overlays */}
        {overlayIntensity !== "custom" && overlayGradients[overlayIntensity]}

        {/* Subtle noise texture */}
        <div className="absolute inset-0 opacity-10 mix-blend-overlay [background-image:radial-gradient(rgba(244,241,234,0.8)_0.6px,transparent_0.6px)] [background-size:14px_14px]" />
      </div>

      {/* Content wrapper */}
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}
