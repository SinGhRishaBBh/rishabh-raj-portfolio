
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
  blur?: boolean | number;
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
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,13,15,0.88)_0%,rgba(12,13,15,0.56)_32%,rgba(12,13,15,0.72)_70%,rgba(12,13,15,0.97)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,13,15,0.85)_0%,rgba(12,13,15,0.58)_42%,rgba(12,13,15,0.58)_58%,rgba(12,13,15,0.85)_100%)]" />
      </>
    ),
    heavy: (
      <>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,11,13,0.94)_0%,rgba(10,11,13,0.76)_30%,rgba(10,11,13,0.86)_70%,rgba(10,11,13,0.99)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,11,13,0.92)_0%,rgba(10,11,13,0.78)_40%,rgba(10,11,13,0.78)_60%,rgba(10,11,13,0.92)_100%)]" />
      </>
    ),
    custom: null,
  };

  const blurPx = typeof blur === "number" ? blur : blur ? 4 : 0;

  return (
    <div className={clsx("relative min-h-screen bg-ink-black", className)}>
      {/* Fixed background image layer */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
        style={{
          filter: brightness !== 1 ? `brightness(${brightness})` : undefined,
        }}
      >
        <div
          className="absolute inset-0"
          style={
            blurPx > 0
              ? { filter: `blur(${blurPx}px)`, transform: "scale(1.02)" }
              : undefined
          }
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
              onError={() => { }}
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
                onError={() => { }}
              />
            </div>
          )}
        </div>

        {/* Adaptive overlays */}
        {overlayIntensity !== "custom" && overlayGradients[overlayIntensity]}

        {/* Subtle noise texture */}
        <div className="absolute inset-0 opacity-[0.06] mix-blend-overlay [background-image:radial-gradient(rgba(244,241,234,0.8)_0.6px,transparent_0.6px)] [background-size:14px_14px]" />
      </div>

      {/* Content wrapper */}
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}
