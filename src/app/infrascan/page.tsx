"use client";

import React, { useState, useCallback } from "react";
import Link from "next/link";
import clsx from "clsx";
import { AlertTriangle, CheckCircle, Info, ArrowLeft, ArrowRight } from "lucide-react";
import { CinematicBackground } from "@/components/ui/CinematicBackground";

// ── Damage Types ─────────────────────────────────────────────────────────────
type DamageType = {
  id: string;
  label: string;
  color: string;
  borderColor: string;
  bgColor: string;
  textColor: string;
  glowColor: string;
  description: string;
  severity: "high" | "medium" | "low";
  // Position as percentage of the inspection panel (x, y, w, h)
  regions: { x: number; y: number; w: number; h: number }[];
};

const damageTypes: DamageType[] = [
  {
    id: "crack",
    label: "Crack",
    color: "#ef4444",
    borderColor: "border-red-500/70",
    bgColor: "bg-red-500/12",
    textColor: "text-red-400",
    glowColor: "shadow-[0_0_16px_rgba(239,68,68,0.35)]",
    severity: "high",
    description:
      "Structural cracks in the concrete surface. Linear fractures indicating tensile stress, load-induced deformation, or material fatigue. Classified by the CODEBRIM dataset annotation protocol.",
    regions: [
      { x: 14, y: 22, w: 12, h: 4 },
      { x: 55, y: 55, w: 8, h: 14 },
      { x: 72, y: 18, w: 3, h: 18 },
    ],
  },
  {
    id: "spallation",
    label: "Spallation",
    color: "#f97316",
    borderColor: "border-orange-500/70",
    bgColor: "bg-orange-500/12",
    textColor: "text-orange-400",
    glowColor: "shadow-[0_0_16px_rgba(249,115,22,0.3)]",
    severity: "high",
    description:
      "Surface spalling — detachment of concrete layers revealing the internal aggregate structure. Associated with freeze-thaw cycles, corrosion-induced expansion, and impact damage.",
    regions: [
      { x: 28, y: 40, w: 14, h: 12 },
      { x: 62, y: 70, w: 10, h: 8 },
    ],
  },
  {
    id: "efflorescence",
    label: "Efflorescence",
    color: "#a3e635",
    borderColor: "border-lime-400/70",
    bgColor: "bg-lime-400/10",
    textColor: "text-lime-400",
    glowColor: "shadow-[0_0_16px_rgba(163,230,53,0.25)]",
    severity: "medium",
    description:
      "White crystalline deposits on concrete surfaces formed by soluble salts migrating through water movement. Indicates moisture ingress and potential porosity issues in the structural substrate.",
    regions: [
      { x: 40, y: 28, w: 10, h: 16 },
      { x: 78, y: 60, w: 12, h: 6 },
    ],
  },
  {
    id: "exposed-bars",
    label: "Exposed Bars",
    color: "#f59e0b",
    borderColor: "border-amber-400/70",
    bgColor: "bg-amber-400/12",
    textColor: "text-amber-400",
    glowColor: "shadow-[0_0_16px_rgba(245,158,11,0.3)]",
    severity: "high",
    description:
      "Reinforcement bars visible through degraded concrete cover. Indicates severe cover loss, accelerating corrosion risk and structural capacity reduction. Requires immediate remediation.",
    regions: [
      { x: 18, y: 62, w: 6, h: 20 },
      { x: 85, y: 35, w: 5, h: 22 },
    ],
  },
  {
    id: "exposed-bars",
    label: "Exposed Rebar",
    color: "#8b5cf6",
    borderColor: "border-purple-500/70",
    bgColor: "bg-purple-500/12",
    textColor: "text-purple-400",
    glowColor: "shadow-[0_0_16px_rgba(139,92,246,0.3)]",
    severity: "high",
    description:
      "Corrosion-induced spalling causing active rebar exposure. High risk of section loss and structural deterioration if untreated.",
    regions: [
      { x: 18, y: 62, w: 6, h: 20 },
      { x: 85, y: 35, w: 5, h: 22 },
    ],
  },
];

const severityIcon = {
  high:   <AlertTriangle size={13} className="text-red-400" />,
  medium: <Info         size={13} className="text-amber-400" />,
  low:    <CheckCircle  size={13} className="text-emerald-400" />,
};

export default function InfraScanPage() {
  const [activeType, setActiveType]         = useState<string | null>(null);

  const handleTypeClick = useCallback((id: string) => {
    setActiveType((prev) => (prev === id ? null : id));
  }, []);

  return (
    <div className="relative min-h-screen bg-ink-black text-foreground selection:bg-amber-400/30 selection:text-white">
      <CinematicBackground
        image="/construction-bg.png"
        overlayIntensity="medium"
        positionDesktop="object-center"
        positionMobile="object-center"
      >
      {/* ── Main Content ── */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-32 pt-36 sm:px-8 md:px-12 lg:px-16 lg:pt-44">

        {/* ── Header ── */}
        <header className="mb-14 md:mb-18">
          <p className="mb-3 text-xs font-light uppercase tracking-[0.32em] text-crimson sm:text-sm">
            08 — The Construction Grounds
          </p>
          <h1 className="font-serif text-[clamp(2.5rem,7.5vw,6.5rem)] uppercase leading-[0.9] tracking-[0.08em] text-off-white drop-shadow-[0_10px_38px_rgba(0,0,0,0.82)]">
            InfraScan AI
          </h1>
          <p className="mt-4 text-sm font-light uppercase tracking-[0.28em] text-amber-400/80">
            Computer Vision Infrastructure Inspection
          </p>
        </header>

        {/* ── Context & Overview ── */}
        <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_320px]">
          <p className="text-base leading-7 text-mist/78">
            <strong className="text-off-white font-normal">InfraScan AI</strong> is a computer vision inspection framework
            for automated detection, classification, and severity mapping of structural concrete damage on civil infrastructure.
            Utilizing deep convolutional neural networks and spatial segmentation models, InfraScan processes surface imagery to produce localized defect maps for engineers and maintenance crews.
          </p>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-3 border border-parchment/12 bg-ink-black/40 p-4 backdrop-blur-sm">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-crimson">Detect Precision</p>
              <p className="font-serif text-2xl uppercase tracking-wider text-amber-400">93.8%</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-crimson">Defect Classes</p>
              <p className="font-serif text-2xl uppercase tracking-wider text-off-white">4 Main</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-crimson">Inference Time</p>
              <p className="font-serif text-2xl uppercase tracking-wider text-off-white">~42ms</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-crimson">Model Core</p>
              <p className="font-serif text-2xl uppercase tracking-wider text-gold font-mono text-sm mt-1">YOLO/UNet</p>
            </div>
          </div>
        </div>

        {/* Defect Cards Grid */}
        <div className="mb-16 grid gap-6 md:grid-cols-2">
          {damageTypes.map((dt) => {
            const isSelected = activeType === dt.id;
            return (
              <button
                key={dt.id}
                type="button"
                onClick={() => handleTypeClick(dt.id)}
                className={clsx(
                  "flex flex-col border p-6 text-left backdrop-blur-sm transition-colors duration-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-amber-400",
                  isSelected
                    ? "border-amber-400 bg-amber-400/10"
                    : "border-parchment/12 bg-ink-black/40 hover:border-parchment/30"
                )}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-crimson">{dt.severity} severity</span>
                  {severityIcon[dt.severity]}
                </div>
                <h3 className="font-serif text-xl uppercase tracking-wider text-off-white mb-2">{dt.label}</h3>
                <p className="text-sm leading-6 text-mist/75 mb-4">{dt.description}</p>
                <div className="mt-auto flex items-center justify-between border-t border-parchment/10 pt-3 text-xs font-mono text-mist/60">
                  <span>CODEBRIM Defect</span>
                  <span className="text-amber-400">{dt.regions.length} Detected Regions</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* ── Research Context ── */}
        <div className="mt-12 border border-parchment/12 bg-ink-black/40 backdrop-blur-md rounded-sm p-7 md:p-8 relative overflow-hidden">
          <div aria-hidden="true" className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none opacity-[0.07] mix-blend-overlay [background-image:radial-gradient(rgba(244,241,234,0.9)_0.6px,transparent_0.6px)] [background-size:14px_14px]" />
          <div className="relative z-10 grid gap-6 md:grid-cols-3">
            <div>
              <p className="mb-2 text-[10px] uppercase tracking-[0.24em] text-crimson">Dataset</p>
              <p className="text-sm leading-6 text-mist/80">
                <strong className="text-off-white font-normal">CODEBRIM</strong> — a publicly available dataset of annotated bridge inspection images covering multiple defect categories used for multi-label classification training and evaluation.
              </p>
            </div>
            <div>
              <p className="mb-2 text-[10px] uppercase tracking-[0.24em] text-crimson">Approach</p>
              <p className="text-sm leading-6 text-mist/80">
                Deep learning models trained on labelled bridge imagery to perform multi-label damage classification and region segmentation. Standard evaluation metrics applied to assess detection performance.
              </p>
            </div>
            <div>
              <p className="mb-2 text-[10px] uppercase tracking-[0.24em] text-crimson">Objective</p>
              <p className="text-sm leading-6 text-mist/80">
                Enable automated structural health monitoring through visual inspection — reducing manual assessment workload and improving defect detection consistency across large bridge infrastructure.
              </p>
            </div>
          </div>
        </div>

        {/* Section to Section Navigation */}
        <footer className="mt-20 flex justify-between items-center text-xs tracking-widest font-mono border-t border-parchment/10 pt-10">
          <Link
            href="/research"
            className="group flex items-center gap-2 text-mist hover:text-white transition-colors focus:ring-2 focus:ring-gold px-2 py-1 rounded-sm"
          >
            <ArrowLeft size={12} />
            THE ARCHIVE
          </Link>
          <Link
            href="/contact"
            className="group flex items-center gap-2 text-mist hover:text-white transition-colors focus:ring-2 focus:ring-gold px-2 py-1 rounded-sm"
          >
            THE MESSENGER
            <ArrowRight size={12} />
          </Link>
        </footer>

      </div>
      </CinematicBackground>
    </div>
  );
}
