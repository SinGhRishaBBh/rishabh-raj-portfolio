"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown, Download, Map } from "lucide-react";
import clsx from "clsx";
import { CinematicBackground } from "@/components/ui/CinematicBackground";
import { navigationItems } from "@/content/navigation";

const disciplines = [
  "AI Researcher",
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "Scientific AI",
];

const journey = [
  "The Fields",
  "The Shrine",
  "The Dojo",
  "The Stronghold",
  "The Laboratory",
  "The Genomics Chamber",
  "The Archive",
  "The Construction Grounds",
  "The Messenger",
  "The Scroll",
];

export default function Home() {
  return (
    <section
      aria-labelledby="fields-title"
      className="relative isolate min-h-screen overflow-hidden bg-ink-black text-foreground"
    >
      <CinematicBackground
        image="/shrine-bg.png"
        overlayIntensity="medium"
        positionDesktop="object-[center_47%]"
        positionMobile="object-[center_35%]"
      >
        {/* Static Warrior Silhouette */}
        <div
          aria-hidden="true"
          className="absolute bottom-[10vh] right-[17vw] hidden h-32 w-16 md:block pointer-events-none opacity-[0.78]"
        >
          <div className="absolute bottom-0 left-1/2 h-24 w-9 -translate-x-1/2 rounded-t-full bg-ink-black/90 shadow-[0_0_32px_rgba(0,0,0,0.65)]" />
          <div className="absolute bottom-22 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full bg-ink-black/90" />
          <div className="absolute bottom-16 left-[17px] h-28 w-px rotate-[38deg] bg-ink-black/90 origin-bottom" />
          <div className="absolute bottom-15 left-[27px] h-16 w-px rotate-[-54deg] bg-ink-black/90 origin-bottom" />
        </div>

        {/* Main Content */}
        <div className="relative z-10 flex min-h-screen items-end px-5 pb-24 pt-28 sm:px-8 md:items-center md:px-16 md:pb-20 lg:px-24">
          <div className="max-w-6xl">
            <p className="mb-4 font-sans text-xs font-light uppercase tracking-[0.28em] text-crimson sm:text-sm">
              01 - The Fields
            </p>
            <h1
              id="fields-title"
              className="font-serif text-[clamp(3.25rem,8.5vw,7.4rem)] uppercase leading-[0.9] tracking-[0.08em] text-off-white drop-shadow-[0_8px_36px_rgba(0,0,0,0.8)]"
            >
              Rishabh Raj
            </h1>

            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs sm:text-sm uppercase tracking-[0.24em] text-parchment/86 max-w-3xl">
              {disciplines.map((discipline, i) => (
                <React.Fragment key={discipline}>
                  <span>{discipline}</span>
                  {i < disciplines.length - 1 && <span className="text-mist/30">·</span>}
                </React.Fragment>
              ))}
            </div>

            <p className="mt-7 max-w-2xl text-base font-light leading-8 text-mist sm:text-lg">
              Building intelligent systems at the intersection of machine learning, scientific computing, and real-world engineering.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/about"
                className="inline-flex min-h-12 items-center justify-center gap-3 border border-gold bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink-black transition-colors duration-200 hover:bg-parchment hover:border-parchment focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-ink-black"
              >
                <ArrowDown size={16} aria-hidden="true" />
                Begin the Journey
              </Link>
              <Link
                href="/projects"
                className="inline-flex min-h-12 items-center justify-center gap-3 border border-parchment/35 bg-ink-black/40 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-parchment backdrop-blur-sm transition-colors duration-200 hover:border-parchment hover:bg-parchment/10 focus:outline-none focus:ring-2 focus:ring-parchment focus:ring-offset-2 focus:ring-offset-ink-black"
              >
                <Map size={16} aria-hidden="true" />
                View Portfolio
              </Link>
              <Link
                href="/resume"
                className="inline-flex min-h-12 items-center justify-center gap-3 border border-mist/35 bg-ink-black/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-mist backdrop-blur-sm transition-colors duration-200 hover:border-mist hover:text-white focus:outline-none focus:ring-2 focus:ring-mist focus:ring-offset-2 focus:ring-offset-ink-black"
              >
                <Download size={16} aria-hidden="true" />
                Download Resume
              </Link>
            </div>
          </div>
        </div>

        {/* Navigation Indicator */}
        <aside
          id="journey"
          aria-label="The Journey navigation indicator"
          className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 text-right lg:block"
        >
          <div className="mb-4 text-[0.65rem] uppercase tracking-[0.32em] text-gold/90 font-mono">The Journey</div>
          <ol className="space-y-2.5 text-[0.68rem] uppercase tracking-[0.22em] text-mist/85">
            {navigationItems.map((item) => (
              <li key={item.number}>
                <Link
                  href={item.href}
                  className={clsx(
                    "transition-colors duration-200 focus:outline-none focus:ring-1 focus:ring-gold rounded-sm px-1 py-0.5",
                    item.href === "/" ? "text-parchment font-semibold" : "hover:text-parchment"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ol>
        </aside>
      </CinematicBackground>
    </section>
  );
}
