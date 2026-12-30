"use client";

import React, { useState } from "react";
import clsx from "clsx";
import Link from "next/link";
import {
  Network,
  Dna,
  Wind,
  Eye,
  Cpu,
  BarChart3,
  ChevronRight,
  X,
  ScrollText,
  FlaskConical,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { CinematicBackground } from "@/components/ui/CinematicBackground";

const cinematicEase = [0.16, 1, 0.3, 1] as const;

// ── Types ────────────────────────────────────────────────────────────────────
type ResearchStatus = "Ongoing" | "Submitted" | "Completed" | "In Review";

type ResearchCard = {
  id: string;
  title: string;
  objective: string;
  approach: string;
  tools: string[];
  dataset: string;
  result: string;
  status: ResearchStatus;
};

type ResearchCategory = {
  id: string;
  number: string;
  label: string;
  icon: React.ElementType;
  cards: ResearchCard[];
};

// ── Data (sourced strictly from resume & supplied portfolio material) ─────────
const categories: ResearchCategory[] = [
  {
    id: "foundation-models",
    number: "I",
    label: "Foundation Models",
    icon: Network,
    cards: [
      {
        id: "evo2-bench",
        title: "Evo2 Variant-Effect Benchmarking",
        objective:
          "Evaluate Evo2, a large-scale genomic foundation model, on zero-shot variant-effect prediction using clinically annotated genomic variants.",
        approach:
          "Designed an end-to-end benchmarking pipeline to compute log-likelihood ratio scores for reference vs. alternate alleles. Compared model predictions against ClinVar ground-truth pathogenicity labels using standard classification metrics.",
        tools: ["Evo2", "PyTorch", "CUDA", "SLURM", "PBS", "DGX", "Python"],
        dataset: "ClinVar — clinically annotated variants including BRCA1 pathogenic and benign mutations.",
        result:
          "Benchmarking pipeline successfully executed on NVIDIA DGX HPC infrastructure at CSIR–IGIB, establishing baseline variant-effect prediction performance.",
        status: "Completed",
      },
    ],
  },
  {
    id: "genomics",
    number: "II",
    label: "Genomics & Computational Biology",
    icon: Dna,
    cards: [
      {
        id: "alphagenome-bench",
        title: "AlphaGenome Comparative Analysis",
        objective:
          "Benchmark AlphaGenome's multi-modal regulatory impact predictions against Evo2's sequence-likelihood approach on the same variant sets to identify agreement and conflict cases.",
        approach:
          "Ran AlphaGenome inference on curated variant datasets to obtain functional impact scores across regulatory tracks (gene expression, chromatin accessibility, transcription factor binding). Compared outputs with Evo2 scores to characterise model agreement and divergence.",
        tools: ["AlphaGenome", "PyTorch", "CUDA", "SLURM", "Python", "HPC"],
        dataset: "ClinVar variants with high-confidence pathogenicity labels; focus on BRCA1 and other well-characterised genes.",
        result:
          "Agreement cases provided high-confidence variant classifications. Conflicting predictions surfaced biologically complex variants highlighting complementary failure modes of sequence-based vs. functional modelling approaches (conducted at CSIR–IGIB).",
        status: "Completed",
      },
    ],
  },
  {
    id: "environmental-ai",
    number: "III",
    label: "Environmental AI",
    icon: Wind,
    cards: [
      {
        id: "airware",
        title: "AirWare — Air Quality Prediction",
        objective:
          "Develop a machine-learning-based system to predict urban air quality indices from environmental sensor data, supporting real-time monitoring and reporting.",
        approach:
          "Built data ingestion and preprocessing pipelines for multi-sensor environmental data. Trained and evaluated ML models for AQI prediction. Developed a FastAPI backend and React-based visualization interface. Research conducted at CSIR–CRRI.",
        tools: ["Python", "Scikit-learn", "Pandas", "FastAPI", "PostgreSQL", "React"],
        dataset: "Environmental sensor data from urban monitoring stations (CSIR–CRRI datasets).",
        result:
          "Functional air quality prediction and monitoring platform. Associated technical work submitted for journal publication (CSIR–CRRI technical review).",
        status: "Submitted",
      },
    ],
  },
  {
    id: "computer-vision",
    number: "IV",
    label: "Computer Vision",
    icon: Eye,
    cards: [
      {
        id: "bridge-damage",
        title: "Bridge Damage Detection",
        objective:
          "Build an automated computer vision pipeline to detect structural damage — cracks, corrosion, and anomalies — in bridge inspection imagery.",
        approach:
          "Worked with bridge inspection image datasets. Trained deep learning models for image classification and damage region segmentation. Implemented evaluation framework with standard classification metrics.",
        tools: ["Python", "PyTorch", "OpenCV", "Deep Learning", "Image Segmentation"],
        dataset: "Bridge inspection images with structural damage annotations.",
        result:
          "Working damage detection pipeline achieving reliable classification and segmentation of structural defects. Completed research project.",
        status: "Completed",
      },
    ],
  },
  {
    id: "hpc",
    number: "V",
    label: "HPC & GPU Computing",
    icon: Cpu,
    cards: [
      {
        id: "hpc-infra",
        title: "Large-Scale Genomic Inference on DGX",
        objective:
          "Design and execute distributed inference workflows for large genomic foundation models on HPC GPU infrastructure.",
        approach:
          "Configured and managed SLURM and PBS job schedulers to orchestrate multi-GPU distributed inference jobs on NVIDIA DGX systems. Optimised job parameters for throughput and reproducibility.",
        tools: ["CUDA", "SLURM", "PBS", "DGX", "Linux", "Multi-GPU Systems", "Python"],
        dataset: "Genomic variant datasets (ClinVar) processed at scale via HPC pipelines.",
        result:
          "Stable, reproducible large-scale inference pipeline on DGX HPC. Enabled systematic benchmarking of Evo2 and AlphaGenome across large variant sets. Conducted at CSIR–IGIB.",
        status: "Completed",
      },
    ],
  },
  {
    id: "benchmarking",
    number: "VI",
    label: "Model Benchmarking",
    icon: BarChart3,
    cards: [
      {
        id: "genomic-benchmark-eval",
        title: "Genomic Foundation Model Evaluation Framework",
        objective:
          "Build a reusable evaluation framework for comparing genomic foundation model performance on variant-effect prediction tasks.",
        approach:
          "Designed a modular pipeline supporting score collection, normalization, comparison against ground-truth labels, and computation of classification metrics.",
        tools: ["Python", "PyTorch", "CUDA", "Scikit-learn", "SLURM", "PBS"],
        dataset: "ClinVar — pathogenic and benign variant labels across multiple gene regions.",
        result:
          "Reusable benchmarking framework successfully applied to Evo2 and AlphaGenome evaluation. Baseline results established.",
        status: "Completed",
      },
    ],
  },
];

const statusStyle: Record<ResearchStatus, string> = {
  Ongoing:   "border-cyan-400/35 text-cyan-300 bg-cyan-400/8",
  Submitted: "border-gold/35 text-gold bg-gold/8",
  Completed: "border-forest/40 text-emerald-400 bg-emerald-400/8",
  "In Review": "border-mist/30 text-mist bg-mist/8",
};

export default function ResearchPage() {
  const [activeCategory, setActiveCategory] = useState<string>("foundation-models");
  const [selectedCard, setSelectedCard] = useState<ResearchCard | null>(null);

  const activeData = categories.find((c) => c.id === activeCategory)!;

  return (
    <div className="relative min-h-screen bg-ink-black text-foreground selection:bg-gold selection:text-ink-black">
      <CinematicBackground
        image="/shrine-bg.png"
        overlayIntensity="medium"
        positionDesktop="object-center"
        positionMobile="object-center"
      >
      {/* ── Main Content ── */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-32 pt-36 sm:px-8 md:px-12 lg:px-16 lg:pt-44">

        {/* ── Header ── */}
        <header className="mb-16 md:mb-20">
          <p className="mb-3 text-xs font-light uppercase tracking-[0.32em] text-crimson sm:text-sm">
            07 — The Archive
          </p>
          <h1 className="font-serif text-[clamp(2.8rem,8.5vw,7rem)] uppercase leading-[0.92] tracking-[0.08em] text-off-white drop-shadow-[0_10px_38px_rgba(0,0,0,0.82)]">
            The Archive
          </h1>
          <p className="mt-4 text-sm font-light uppercase tracking-[0.28em] text-parchment/75">
            Exploration. Experimentation. Evidence.
          </p>
        </header>

        {/* ── Layout: category rail + cards ── */}
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-16 xl:gap-20">

          {/* ── Category Rail ── */}
          <nav
            aria-label="Research categories"
            className="lg:w-[280px] xl:w-[300px] shrink-0"
          >
            {/* Decorative scroll icon */}
            <div className="mb-6 flex items-center gap-3">
              <ScrollText size={16} className="text-gold/70" aria-hidden="true" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-mist/80">Research Areas</span>
            </div>

            {/* Vertical rule */}
            <div className="relative flex flex-col gap-1">
              {categories.map((cat, index) => {
                const Icon = cat.icon;
                const isActive = activeCategory === cat.id;
                const isFirst = index === 0;
                const isLast = index === categories.length - 1;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    aria-pressed={isActive}
                    className={clsx(
                      "group relative flex items-center gap-4 rounded-sm py-4 pl-2 pr-4 text-left transition-colors duration-200",
                      "focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-ink-black",
                      isActive ? "bg-parchment/6" : "hover:bg-parchment/4"
                    )}
                  >
                    {!isFirst && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute left-[26px] -top-0.5 bottom-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-mist/20 to-gold/35 z-0"
                      />
                    )}
                    {!isLast && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute left-[26px] top-1/2 -bottom-0.5 w-px -translate-x-1/2 bg-gradient-to-b from-gold/35 to-mist/20 z-0"
                      />
                    )}
                    {/* Node */}
                    <div className={clsx(
                      "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border transition-colors duration-200",
                      isActive
                        ? "border-gold/55 bg-ink-black bg-[linear-gradient(rgba(197,160,89,0.12),rgba(197,160,89,0.12))] shadow-[0_0_14px_rgba(197,160,89,0.22)]"
                        : "border-parchment/18 bg-ink-black group-hover:border-mist/30"
                    )}>
                      <Icon size={15} className={clsx("transition-colors duration-200", isActive ? "text-gold" : "text-mist/80 group-hover:text-parchment")} aria-hidden="true" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <span className={clsx(
                        "block text-[11px] uppercase tracking-[0.22em] transition-colors duration-200",
                        isActive ? "text-mist/85" : "text-mist/75"
                      )}>
                        {cat.number}
                      </span>
                      <span className={clsx(
                        "block font-serif text-base uppercase tracking-[0.1em] leading-tight mt-0.5 transition-colors duration-200",
                        isActive ? "text-off-white" : "text-mist/85 group-hover:text-parchment"
                      )}>
                        {cat.label}
                      </span>
                    </div>

                    {isActive && (
                      <ChevronRight size={14} className="shrink-0 text-gold" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* ── Cards Area ── */}
          <div className="flex-1 min-w-0">
            <div
              key={activeCategory}
              className="flex flex-col gap-5"
            >
              {/* Category heading */}
              <div className="flex items-center gap-4 mb-2">
                <span className="font-serif text-4xl text-mist/15 leading-none">{activeData.number}</span>
                <div>
                  <h2 className="font-serif text-2xl md:text-3xl uppercase tracking-[0.1em] text-off-white">
                    {activeData.label}
                  </h2>
                  <p className="text-xs text-mist/80 mt-0.5 uppercase tracking-[0.2em]">
                    {activeData.cards.length} {activeData.cards.length === 1 ? "Entry" : "Entries"}
                  </p>
                </div>
              </div>

              {/* Research cards */}
              {activeData.cards.map((card) => (
                <article
                  key={card.id}
                  className="group relative overflow-hidden rounded-sm border border-parchment/14 bg-[linear-gradient(135deg,rgba(244,241,234,0.07),rgba(15,16,17,0.6)_55%,rgba(197,160,89,0.05))] p-7 md:p-8 backdrop-blur-sm shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition-colors duration-200 hover:border-parchment/28"
                >
                  <div aria-hidden="true" className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                  <div aria-hidden="true" className="absolute inset-0 opacity-[0.08] mix-blend-overlay pointer-events-none [background-image:radial-gradient(rgba(244,241,234,0.9)_0.6px,transparent_0.6px)] [background-size:14px_14px]" />

                  <div className="relative z-10 flex flex-col gap-6">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <FlaskConical size={14} className="text-crimson/70 shrink-0" aria-hidden="true" />
                          <span className="text-[10px] uppercase tracking-[0.24em] text-crimson">Research Entry</span>
                        </div>
                        <h3 className="font-serif text-xl md:text-2xl uppercase tracking-[0.1em] text-off-white leading-tight">
                          {card.title}
                        </h3>
                      </div>
                      <span className={clsx(
                        "shrink-0 mt-1 border px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] rounded-sm",
                        statusStyle[card.status]
                      )}>
                        {card.status}
                      </span>
                    </div>

                    <div className="h-px bg-gradient-to-r from-gold/25 via-mist/10 to-transparent" />

                    <div>
                      <p className="mb-2 text-[10px] uppercase tracking-[0.24em] text-crimson">Objective</p>
                      <p className="text-sm leading-7 text-mist/82">{card.objective}</p>
                    </div>

                    <div>
                      <p className="mb-2 text-[10px] uppercase tracking-[0.24em] text-crimson">Approach</p>
                      <p className="text-sm leading-7 text-mist/80">{card.approach}</p>
                    </div>

                    <div>
                      <p className="mb-2 text-[10px] uppercase tracking-[0.24em] text-crimson">Dataset</p>
                      <p className="text-sm leading-6 text-mist/78 italic">{card.dataset}</p>
                    </div>

                    <div>
                      <p className="mb-3 text-[10px] uppercase tracking-[0.24em] text-crimson">Tools & Technologies</p>
                      <div className="flex flex-wrap gap-2">
                        {card.tools.map((tool) => (
                          <span key={tool} className="inline-flex items-center gap-1.5 border border-parchment/14 bg-parchment/6 px-3 py-1.5 text-[11px] text-parchment/80">
                            <span className="h-1 w-1 shrink-0 rotate-45 bg-gold/60" aria-hidden="true" />
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="border border-parchment/10 bg-ink-black/30 rounded-sm p-5">
                      <p className="mb-2 text-[10px] uppercase tracking-[0.24em] text-gold">Result / Status</p>
                      <p className="text-sm leading-7 text-parchment/84">{card.result}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Section to Section Navigation */}
        <footer className="mt-20 flex justify-between items-center text-xs tracking-widest font-mono border-t border-parchment/10 pt-10">
          <Link
            href="/evogenome"
            className="group flex items-center gap-2 text-mist hover:text-white transition-colors focus:ring-2 focus:ring-gold px-2 py-1 rounded-sm"
          >
            <ArrowLeft size={12} />
            THE GENOMICS CHAMBER
          </Link>
          <Link
            href="/infrascan"
            className="group flex items-center gap-2 text-mist hover:text-white transition-colors focus:ring-2 focus:ring-gold px-2 py-1 rounded-sm"
          >
            THE CONSTRUCTION GROUNDS
            <ArrowRight size={12} />
          </Link>
        </footer>
      </div>
      </CinematicBackground>
    </div>
  );
}
