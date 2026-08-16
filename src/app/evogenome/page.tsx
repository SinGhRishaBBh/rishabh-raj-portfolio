"use client";

import React, { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { Dna, FlaskConical, GitCompareArrows, ChevronDown, ChevronRight, X, Microscope, Database, BarChart3, BookOpen, ArrowLeft, ArrowRight } from "lucide-react";
import { CinematicBackground } from "@/components/ui/CinematicBackground";

// ── Pipeline Step Types ──────────────────────────────────────────────────────
type PipelineStep = {
  id: string;
  label: string;
  sublabel: string;
  icon: React.ElementType;
  color: "cyan" | "gold" | "crimson" | "mist";
  description: string;
};

const pipelineSteps: PipelineStep[] = [
  {
    id: "variant",
    label: "Genomic Variant",
    sublabel: "Input",
    icon: Dna,
    color: "mist",
    description:
      "A genomic variant — a single nucleotide change in a DNA sequence — is submitted as input. Variants sourced from ClinVar, a public archive of clinically relevant variants, including pathogenic mutations in genes such as BRCA1.",
  },
  {
    id: "evo2",
    label: "Evo2",
    sublabel: "Genomic Foundation Model",
    icon: FlaskConical,
    color: "cyan",
    description:
      "Evo2 is a large-scale genomic sequence foundation model trained on DNA from across the tree of life. It assigns a variant-effect score by comparing the likelihood of the reference versus the alternate sequence — a zero-shot approach requiring no task-specific fine-tuning.",
  },
  {
    id: "alphagenome",
    label: "AlphaGenome",
    sublabel: "Multi-Modal Genomic Model",
    icon: Microscope,
    color: "cyan",
    description:
      "AlphaGenome is a multi-modal model that predicts the functional impact of variants on regulatory elements: gene expression, chromatin accessibility, and transcription factor binding. It provides a complementary perspective to sequence-likelihood-based models.",
  },
  {
    id: "scores",
    label: "Variant Effect Scores",
    sublabel: "Independent Outputs",
    icon: BarChart3,
    color: "gold",
    description:
      "Both models independently generate variant-effect scores. Evo2 produces a log-likelihood ratio; AlphaGenome produces functional impact predictions across regulatory tracks. These scores are collected and normalized for comparison.",
  },
  {
    id: "analysis",
    label: "Comparative Analysis",
    sublabel: "Benchmarking",
    icon: GitCompareArrows,
    color: "gold",
    description:
      "Model scores are evaluated against ClinVar ground-truth labels (pathogenic vs. benign). Standard metrics — AUC-ROC, precision-recall — are computed to assess each model's ability to correctly classify variant pathogenicity.",
  },
  {
    id: "outcome",
    label: "Agreement / Conflict",
    sublabel: "Interpretation",
    icon: Database,
    color: "crimson",
    description:
      "Cases where both models agree provide high-confidence predictions. Conflicts — where Evo2 and AlphaGenome diverge — surface biologically interesting variants and highlight complementary failure modes of sequence-based versus functional modelling approaches.",
  },
];

const researchSections = [
  {
    id: "objective",
    title: "Objective",
    icon: BookOpen,
    content:
      "To systematically benchmark the Evo2 and AlphaGenome genomic foundation models on variant-effect prediction tasks, evaluating their ability to classify genomic variants as pathogenic or benign without task-specific fine-tuning.",
  },
  {
    id: "method",
    title: "Method",
    icon: FlaskConical,
    content:
      "A benchmarking pipeline was designed and executed to run both models over curated genomic variant datasets. Each variant was scored independently by Evo2 (log-likelihood ratio) and AlphaGenome (functional impact predictions). Scores were evaluated against ClinVar ground truth labels using standard classification metrics.",
  },
  {
    id: "models",
    title: "Models",
    icon: Dna,
    content:
      "Evo2 — a large-scale autoregressive genomic foundation model trained on DNA sequences spanning the tree of life. AlphaGenome — a multi-modal model predicting regulatory impact of genomic variants on gene expression, chromatin accessibility, and transcription factor binding.",
  },
  {
    id: "datasets",
    title: "Datasets",
    icon: Database,
    content:
      "ClinVar — a public database of human genomic variants and their clinical significance, including pathogenic and benign classifications. Specific focus on high-confidence variants in well-studied genes including BRCA1, which has a large, clinically validated set of pathogenic and benign variants.",
  },
  {
    id: "evaluation",
    title: "Evaluation",
    icon: BarChart3,
    content:
      "Model performance was measured using AUC-ROC and precision-recall curves for the binary classification of pathogenic versus benign variants. The pipeline was designed to enable systematic comparison across both models and to identify variants of agreement and conflict.",
  },
  {
    id: "results",
    title: "Results",
    icon: GitCompareArrows,
    content:
      "The benchmarking pipeline was successfully executed on NVIDIA DGX HPC infrastructure at CSIR–IGIB, managed through SLURM and PBS job schedulers. Results established baseline variant-effect prediction performance for both models on the evaluated datasets. Specific numerical results are part of ongoing institutional research.",
  },
  {
    id: "interpretation",
    title: "Interpretation",
    icon: Microscope,
    content:
      "Agreement between Evo2 and AlphaGenome provides stronger evidence of variant pathogenicity. Conflicts between models highlight fundamentally different modelling paradigms — sequence likelihood versus functional regulatory impact — and identify biologically complex variants warranting further investigation. This work contributes to the evaluation of genomic foundation models for clinical variant interpretation.",
  },
];

const colorMap = {
  cyan: {
    border: "border-cyan-400/30",
    bg: "bg-cyan-400/8",
    text: "text-cyan-300",
    glow: "shadow-[0_0_24px_rgba(34,211,238,0.18)]",
    dot: "bg-cyan-400",
    line: "from-cyan-400/50",
  },
  gold: {
    border: "border-gold/30",
    bg: "bg-gold/8",
    text: "text-gold",
    glow: "shadow-[0_0_24px_rgba(197,160,89,0.18)]",
    dot: "bg-gold",
    line: "from-gold/50",
  },
  crimson: {
    border: "border-crimson/30",
    bg: "bg-crimson/8",
    text: "text-crimson",
    glow: "shadow-[0_0_24px_rgba(139,38,53,0.25)]",
    dot: "bg-crimson",
    line: "from-crimson/50",
  },
  mist: {
    border: "border-mist/25",
    bg: "bg-mist/6",
    text: "text-mist",
    glow: "shadow-[0_0_16px_rgba(169,174,177,0.12)]",
    dot: "bg-mist",
    line: "from-mist/40",
  },
};

export default function EvoGenomePage() {
  const [activeStep, setActiveStep] = useState<string | null>(null);
  const [researchOpen, setResearchOpen] = useState(false);
  const [openResearchSection, setOpenResearchSection] = useState<string | null>("objective");

  const activeStepData = pipelineSteps.find((s) => s.id === activeStep);

  return (
    <div className="relative min-h-screen bg-ink-black text-foreground selection:bg-cyan-400/30 selection:text-white">
      <CinematicBackground
        image="/genomics-bg.png"
        overlayIntensity="medium"
        positionDesktop="object-center"
        positionMobile="object-center"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(34,211,238,0.07)_0%,transparent_65%)] pointer-events-none" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-32 pt-36 sm:px-8 md:px-12 lg:px-16 lg:pt-44">

        <header className="mb-16 md:mb-20">
          <p className="mb-3 text-xs font-light uppercase tracking-[0.32em] text-crimson sm:text-sm">
            06 — The Genomics Chamber
          </p>
          <h1 className="font-serif text-[clamp(2.2rem,7vw,6rem)] uppercase leading-[0.9] tracking-[0.08em] text-off-white drop-shadow-[0_10px_38px_rgba(0,0,0,0.82)]">
            Evo2 <span className="text-cyan-300/80">×</span> AlphaGenome
          </h1>
          <p className="mt-4 text-sm font-light uppercase tracking-[0.28em] text-parchment/70">
            Two Models. One Biological Question.
          </p>
        </header>

        <div className="mb-16 max-w-3xl">
          <p className="text-base leading-7 text-mist/76">
            At <strong className="text-off-white font-normal">CSIR–IGIB</strong>, a systematic benchmarking study was conducted
            to evaluate two state-of-the-art genomic foundation models —{" "}
            <strong className="text-cyan-300 font-normal">Evo2</strong> and{" "}
            <strong className="text-cyan-300 font-normal">AlphaGenome</strong> — on the task of{" "}
            <em className="text-parchment/90">variant-effect prediction</em>: determining whether a genomic variant
            is likely pathogenic or benign. The pipeline was executed on{" "}
            <strong className="text-gold font-normal">NVIDIA DGX HPC infrastructure</strong> using CUDA, SLURM, and PBS schedulers.
          </p>
        </div>

        <div className="mb-16">
          <p className="mb-8 text-[11px] uppercase tracking-[0.28em] text-crimson">
            Benchmarking Pipeline
          </p>

          <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-start lg:gap-0">
            {pipelineSteps.map((step, index) => {
              const Icon = step.icon;
              const colors = colorMap[step.color];
              const isActive = activeStep === step.id;
              const isLast = index === pipelineSteps.length - 1;

              return (
                <React.Fragment key={step.id}>
                  <button
                    type="button"
                    onClick={() => setActiveStep(isActive ? null : step.id)}
                    aria-pressed={isActive}
                    className={clsx(
                      "group relative flex flex-row lg:flex-col items-center gap-4 lg:gap-3 rounded-sm border p-4 lg:p-5 text-left backdrop-blur-sm transition-colors duration-200",
                      "flex-1 min-w-0 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-offset-2 focus:ring-offset-ink-black",
                      isActive
                        ? clsx(colors.border, colors.bg, colors.glow)
                        : "border-parchment/12 bg-ink-black/40 hover:border-parchment/25 hover:bg-parchment/5"
                    )}
                  >
                    <div className={clsx(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border transition-colors duration-200",
                      isActive ? clsx(colors.border, colors.bg) : "border-parchment/15 bg-ink-black/60"
                    )}>
                      <Icon size={18} className={clsx("transition-colors duration-200", isActive ? colors.text : "text-mist/50 group-hover:text-mist")} aria-hidden="true" />
                    </div>

                    <div className="flex flex-col gap-0.5 lg:items-center lg:text-center min-w-0">
                      <span className={clsx("text-[10px] uppercase tracking-[0.2em] transition-colors duration-200", isActive ? colors.text : "text-mist/45")}>
                        {step.sublabel}
                      </span>
                      <span className={clsx(
                        "font-serif text-sm uppercase tracking-[0.1em] leading-tight transition-colors duration-200",
                        isActive ? "text-off-white" : "text-mist/80 group-hover:text-parchment"
                      )}>
                        {step.label}
                      </span>
                    </div>
                  </button>

                  {/* Connector Arrow */}
                  {!isLast && (
                    <div className="flex items-center justify-center text-mist/25 lg:px-1 lg:pt-8">
                      <svg className="hidden lg:block" width="20" height="12" viewBox="0 0 20 12" fill="none">
                        <path d="M0 6H16M16 6L11 1M16 6L11 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <svg className="block lg:hidden" width="12" height="20" viewBox="0 0 12 20" fill="none">
                        <path d="M6 0V16M6 16L1 11M6 16L11 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* ── Step Detail Panel ── */}
          {activeStepData && (
            <div className="overflow-hidden">
              <div className={clsx(
                "mt-4 rounded-sm border p-6 md:p-8 backdrop-blur-md relative overflow-hidden",
                colorMap[activeStepData.color].border,
                colorMap[activeStepData.color].bg
              )}>
                <div aria-hidden="true" className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-current to-transparent opacity-30" />
                <div aria-hidden="true" className="absolute inset-0 opacity-[0.08] mix-blend-overlay [background-image:radial-gradient(rgba(244,241,234,0.9)_0.6px,transparent_0.6px)] [background-size:14px_14px] pointer-events-none" />
                <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-6">
                  <span className={clsx("mt-0.5 h-2 w-2 shrink-0 rotate-45", colorMap[activeStepData.color].dot)} aria-hidden="true" />
                  <div>
                    <h3 className={clsx("mb-2 font-serif text-lg uppercase tracking-[0.12em]", colorMap[activeStepData.color].text)}>
                      {activeStepData.label}
                    </h3>
                    <p className="text-sm leading-7 text-mist/82">{activeStepData.description}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── Model Cards Side-by-Side ── */}
        <div className="mb-16 grid gap-5 md:grid-cols-2">

          {/* Evo2 */}
          <div className="relative overflow-hidden rounded-sm border border-cyan-400/25 bg-[linear-gradient(135deg,rgba(34,211,238,0.08),rgba(15,16,17,0.6))] p-7 backdrop-blur-md shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
            <div aria-hidden="true" className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none opacity-[0.09] mix-blend-overlay [background-image:radial-gradient(rgba(34,211,238,0.9)_0.5px,transparent_0.5px)] [background-size:12px_12px]" />
            <div className="relative z-10 flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <Dna size={20} className="text-cyan-300" aria-hidden="true" />
                <span className="text-[10px] uppercase tracking-[0.26em] text-cyan-300/70">Foundation Model</span>
              </div>
              <h2 className="font-serif text-3xl uppercase tracking-[0.12em] text-off-white">Evo2</h2>
              <p className="text-sm leading-7 text-mist/80">
                A large-scale autoregressive DNA language model trained on genomic sequences across the tree of life.
                Evo2 assigns variant-effect scores through <em className="text-parchment/90">log-likelihood ratios</em> — comparing
                the probability of a reference base versus an alternate base at a given genomic position, requiring no
                task-specific fine-tuning.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {["Autoregressive LM", "Zero-Shot", "Log-Likelihood Ratio", "DNA Sequences"].map((tag) => (
                  <span key={tag} className="border border-cyan-400/20 bg-cyan-400/6 px-2.5 py-1 text-[11px] text-cyan-300/80">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          {/* AlphaGenome */}
          <div className="relative overflow-hidden rounded-sm border border-gold/25 bg-[linear-gradient(135deg,rgba(197,160,89,0.08),rgba(15,16,17,0.6))] p-7 backdrop-blur-md shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
            <div aria-hidden="true" className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none opacity-[0.09] mix-blend-overlay [background-image:radial-gradient(rgba(197,160,89,0.9)_0.5px,transparent_0.5px)] [background-size:12px_12px]" />
            <div className="relative z-10 flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <Microscope size={20} className="text-gold" aria-hidden="true" />
                <span className="text-[10px] uppercase tracking-[0.26em] text-gold/70">Multi-Modal Model</span>
              </div>
              <h2 className="font-serif text-3xl uppercase tracking-[0.12em] text-off-white">AlphaGenome</h2>
              <p className="text-sm leading-7 text-mist/80">
                A multi-modal genomic model developed to predict the functional impact of variants on regulatory
                genomic elements. AlphaGenome forecasts changes in{" "}
                <em className="text-parchment/90">gene expression, chromatin accessibility, and transcription
                factor binding</em> — providing complementary, functionally grounded variant interpretation.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {["Multi-Modal", "Regulatory Elements", "Gene Expression", "Chromatin Accessibility"].map((tag) => (
                  <span key={tag} className="border border-gold/20 bg-gold/6 px-2.5 py-1 text-[11px] text-gold/80">{tag}</span>
                ))}
              </div>
            </div>
          </div>

        {/* ── Infrastructure strip ── */}
        <div className="mb-12 border border-parchment/12 bg-ink-black/40 backdrop-blur-md p-6 rounded-sm">
          <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-crimson">HPC Infrastructure</p>
          <div className="flex flex-wrap gap-3">
            {["NVIDIA DGX", "CUDA", "SLURM", "PBS", "Multi-GPU Training", "CSIR–IGIB"].map((item) => (
              <span key={item} className="inline-flex items-center gap-2 border border-parchment/14 bg-parchment/5 px-3.5 py-2 text-xs text-parchment/80">
                <span className="h-1 w-1 shrink-0 rotate-45 bg-gold/70" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Section to Section Navigation */}
        <footer className="mt-20 flex justify-between items-center text-xs tracking-widest font-mono border-t border-parchment/10 pt-10">
          <Link
            href="/projects"
            className="group flex items-center gap-2 text-mist hover:text-white transition-colors focus:ring-2 focus:ring-gold px-2 py-1 rounded-sm"
          >
            <ArrowLeft size={12} />
            THE LABORATORY
          </Link>
          <Link
            href="/research"
            className="group flex items-center gap-2 text-mist hover:text-white transition-colors focus:ring-2 focus:ring-gold px-2 py-1 rounded-sm"
          >
            THE ARCHIVE
            <ArrowRight size={12} />
          </Link>
        </footer>
        </div>
      </div>
      </CinematicBackground>
    </div>
  );
}
