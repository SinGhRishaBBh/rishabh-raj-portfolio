"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { Dna, Wind, Building2, Stethoscope, Network, ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { CinematicBackground } from "@/components/ui/CinematicBackground";
import { projectsData } from "@/content/projects";
import { projectExplainers } from "@/content/projectExplainers";

const focusLabel = {
  research: "Research",
  engineering: "Engineering",
  "applied-ml": "Applied ML",
};

const focusColor = {
  research: "text-gold border-gold/30",
  engineering: "text-mist border-mist/30",
  "applied-ml": "text-crimson border-crimson/30",
};

const iconMap = {
  evo2: Dna,
  airware: Wind,
  infrascan: Building2,
  mediai: Stethoscope,
  "graph-memory": Network,
};

export default function ProjectsPage() {
  return (
    <div className="relative min-h-screen bg-ink-black text-foreground selection:bg-gold selection:text-ink-black">
      <CinematicBackground
        image="/laboratory-bg.png"
        overlayIntensity="medium"
        positionDesktop="object-center"
        positionMobile="object-center"
      >
        {/* ── Main Content ── */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-32 pt-36 sm:px-8 md:px-12 lg:px-16 lg:pt-44">

          {/* ── Page Header ── */}
          <header className="mb-16 md:mb-24">
            <p className="mb-3 text-xs font-light uppercase tracking-[0.32em] text-crimson sm:text-sm">
              05 — The Laboratory
            </p>
            <h1 className="font-serif text-[clamp(2.8rem,8.5vw,7rem)] uppercase leading-[0.92] tracking-[0.08em] text-off-white drop-shadow-[0_10px_38px_rgba(0,0,0,0.82)]">
              The Laboratory
            </h1>
            <p className="mt-4 text-sm font-light uppercase tracking-[0.28em] text-parchment/78">
              Ideas Turned Into Reality
            </p>
          </header>

          {/* ── Project Cards Grid ── */}
          <div className="grid gap-6 md:gap-8 lg:grid-cols-3">
            {projectsData.map((project, index) => {
              const Icon = iconMap[project.id as keyof typeof iconMap] || Dna;
              return (
                <div key={project.id} className="flex">
                  <Link
                    href={`/projects/${project.id}`}
                    className="group relative flex flex-1 flex-col overflow-hidden rounded-sm border border-parchment/14 bg-ink-black/40 backdrop-blur-sm shadow-[0_20px_60px_rgba(0,0,0,0.55)] transition-colors duration-200 hover:border-parchment/30 focus:outline-none focus:ring-2 focus:ring-gold"
                  >
                    {/* ── Preview Image with overlay ── */}
                    <div className="relative h-52 w-full overflow-hidden">
                      <Image
                        src={project.previewImage}
                        alt={project.name}
                        fill
                        className="object-cover object-center"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        onError={() => {}}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink-black via-ink-black/50 to-transparent" />

                      {/* ── Numbered Seal ── */}
                      <div className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center border border-gold/50 bg-ink-black/70 backdrop-blur-sm">
                        <span className="font-serif text-xs uppercase tracking-widest text-gold">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {/* ── Quest label ── */}
                      <div className="absolute right-5 top-5 rounded-sm border border-parchment/20 bg-ink-black/70 px-2.5 py-1 backdrop-blur-sm">
                        <span className="text-[10px] uppercase tracking-[0.22em] text-mist/70">
                          {project.quest}
                        </span>
                      </div>
                    </div>

                    {/* ── Card Body ── */}
                    <div className="relative flex flex-1 flex-col gap-5 p-6 md:p-7">
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
                      />

                      {/* Icon + Focus badge */}
                      <div className="flex items-center justify-between">
                        <div className="flex h-9 w-9 items-center justify-center border border-parchment/15 bg-parchment/5">
                          <Icon size={17} className="text-gold/80" aria-hidden="true" />
                        </div>
                        <span className={clsx("border px-2.5 py-1 text-[10px] uppercase tracking-[0.2em]", focusColor[project.focus])}>
                          {focusLabel[project.focus]}
                        </span>
                      </div>

                      {/* Title & subtitle */}
                      <div>
                        <p className="mb-1.5 text-[10px] uppercase tracking-[0.26em] text-crimson">
                          {project.subtitle}
                        </p>
                        <h2 className="font-serif text-xl uppercase tracking-[0.1em] text-off-white leading-tight">
                          {project.name}
                        </h2>
                      </div>

                      <div className="h-px w-12 bg-gradient-to-r from-gold/50 to-transparent" />

                      <p className="flex-1 text-sm leading-6 text-mist/74">
                        {project.description}
                      </p>

                      {/* Tech tags */}
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center border border-parchment/12 bg-parchment/5 px-2.5 py-1 text-[11px] text-parchment/70"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="inline-flex items-center border border-parchment/12 bg-parchment/5 px-2.5 py-1 text-[11px] text-mist/50">
                            +{project.technologies.length - 4}
                          </span>
                        )}
                      </div>

                      {projectExplainers[project.id] && (
                        <div className="mt-auto flex items-center justify-between border-t border-parchment/10 pt-3 text-[11px] font-mono uppercase tracking-[0.16em] text-gold">
                          <span className="inline-flex items-center gap-1.5">
                            <Sparkles size={12} aria-hidden="true" />
                            Explore How It Works
                          </span>
                          <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </div>
                      )}
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Section to Section Navigation */}
          <footer className="mt-20 flex justify-between items-center text-xs tracking-widest font-mono border-t border-parchment/10 pt-10">
            <Link
              href="/experience"
              className="group flex items-center gap-2 text-mist hover:text-white transition-colors focus:ring-2 focus:ring-gold px-2 py-1 rounded-sm"
            >
              <ArrowLeft size={12} />
              THE STRONGHOLD
            </Link>
            <Link
              href="/evogenome"
              className="group flex items-center gap-2 text-mist hover:text-white transition-colors focus:ring-2 focus:ring-gold px-2 py-1 rounded-sm"
            >
              THE GENOMICS CHAMBER
              <ArrowRight size={12} />
            </Link>
          </footer>

        </div>
      </CinematicBackground>
    </div>
  );
}
