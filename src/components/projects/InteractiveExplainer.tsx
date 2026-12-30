"use client";

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import clsx from "clsx";
import {
  ArrowLeft,
  Box,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FlaskConical,
  Info,
  Layers,
  Maximize2,
  Sparkles,
} from "lucide-react";
import { projectExplainers, type ScatterSamplePoint } from "@/content/projectExplainers";

interface InteractiveExplainerProps {
  projectId: string;
}

const COMPLEMENT: Record<string, string> = { A: "T", T: "A", G: "C", C: "G" };
const SAMPLE_SEQ = ["A", "T", "G", "C", "G", "A", "T", "C", "G", "A", "T", "G"];
const CONCEPTUAL_DLL: Record<number, Record<string, number>> = {
  0: { A: 0, C: -1.4, G: -0.6, T: -1.8 },
  1: { T: 0, A: -1.1, C: -0.8, G: -1.5 },
  2: { G: 0, A: -2.3, C: -2.6, T: -2.1 },
  3: { C: 0, A: -1.9, G: -1.3, T: -0.4 },
  4: { G: 0, A: -0.5, C: -1.7, T: -2.0 },
  5: { A: 0, C: -2.4, G: -0.9, T: -2.2 },
  6: { T: 0, A: -1.6, C: -0.7, G: -1.9 },
  7: { C: 0, A: -2.1, G: -1.8, T: -0.3 },
  8: { G: 0, A: -0.4, C: -1.5, T: -1.7 },
  9: { A: 0, C: -1.2, G: 0.15, T: -1.4 },
  10: { T: 0, A: -1.5, C: -0.9, G: -2.0 },
  11: { G: 0, A: -0.8, C: -1.6, T: -1.3 },
};

function detectWebGL(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (canvas.getContext("webgl2") || canvas.getContext("webgl")));
  } catch {
    return false;
  }
}

export function InteractiveExplainer({ projectId }: InteractiveExplainerProps) {
  const data = projectExplainers[projectId];
  const [activeStage, setActiveStage] = useState(0);
  const [showTechnical, setShowTechnical] = useState(false);
  const [expanded3D, setExpanded3D] = useState(false);
  const [stageDrawerOpen, setStageDrawerOpen] = useState(false);
  const [iframeFailed, setIframeFailed] = useState(false);
  const expandBtnRef = useRef<HTMLButtonElement>(null);
  const backBtnRef = useRef<HTMLButtonElement>(null);
  const savedScrollYRef = useRef(0);
  const webglOk = useSyncExternalStore(
    () => () => {},
    () => detectWebGL(),
    () => true
  );

  // Stage 1 interactive DNA state
  const [posIndex, setPosIndex] = useState(5);
  const [altBase, setAltBase] = useState("C");

  // Stage 4 interactive scatter point state (Evo2)
  const [selectedPoint, setSelectedPoint] = useState<ScatterSamplePoint | null>(
    data?.scatterSample?.[2] ?? null
  );

  // Stage 3 multilingual example state (MediAI)
  const [langKey, setLangKey] = useState<"en" | "hi" | "hinglish">("en");

  // Stage 2 / 5 interactive graph node state (Graph Memory)
  const [selectedGraphNodeId, setSelectedGraphNodeId] = useState<string>("graph-memory");

  // AirWare interactive state (Stage 2 timeline, Stage 3 LSTM gate, Stage 4 XGB node)
  const [aqiStepIdx, setAqiStepIdx] = useState(5);
  const [lstmGate, setLstmGate] = useState<"forget" | "input" | "cell" | "output" | "hidden">("input");
  const [xgbNode, setXgbNode] = useState<"root" | "branch" | "leaf" | "boost">("root");

  // InfraScan interactive state (Stage 2 defect input, Stage 4 model/explainability)
  const [defectClass, setDefectClass] = useState<"crack" | "spallation" | "efflorescence" | "exposed-bars">("crack");
  const [infraModel, setInfraModel] = useState<"swin" | "segformer" | "gradcam">("swin");

  const openExpanded = useCallback(() => {
    savedScrollYRef.current = window.scrollY;
    setStageDrawerOpen(false);
    setExpanded3D(true);
    if (!window.history.state?.labExpanded) {
      window.history.pushState({ ...window.history.state, labExpanded: true }, "");
    }
  }, []);

  const closeExpanded = useCallback((fromPopState = false) => {
    setExpanded3D(false);
    if (!fromPopState && window.history.state?.labExpanded) {
      window.history.back();
    }
    requestAnimationFrame(() => {
      window.scrollTo({ top: savedScrollYRef.current, behavior: "instant" as ScrollBehavior });
      expandBtnRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!expanded3D) {
      delete document.body.dataset.labExpanded;
      document.body.style.overflow = "";
      return;
    }
    document.body.dataset.labExpanded = "true";
    document.body.style.overflow = "hidden";
    const t = requestAnimationFrame(() => backBtnRef.current?.focus());

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeExpanded();
      }
    };
    const onPopState = () => {
      closeExpanded(true);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("popstate", onPopState);
    return () => {
      cancelAnimationFrame(t);
      delete document.body.dataset.labExpanded;
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("popstate", onPopState);
    };
  }, [expanded3D, closeExpanded]);

  if (!data) return null;

  const stage = data.stages[activeStage];
  const refBase = SAMPLE_SEQ[posIndex];
  const deltaLL = altBase === refBase ? 0 : (CONCEPTUAL_DLL[posIndex]?.[altBase] ?? -1.2);

  return (
    <section id="how-it-works" aria-labelledby="how-it-works-heading" className="space-y-6 sm:space-y-8 scroll-mt-28">
      {/* Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between border-b border-parchment/12 pb-4 sm:pb-5">
        <div className="min-w-0">
          <p className="mb-1.5 flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.28em] text-gold">
            <Box size={13} className="shrink-0" aria-hidden="true" />
            Explore How It Works · Teardown 3D
          </p>
          <h2 id="how-it-works-heading" className="font-serif text-xl sm:text-3xl uppercase tracking-[0.08em] leading-tight text-off-white">
            Interactive Walkthrough
          </h2>
        </div>
        <span className="inline-flex w-fit max-w-full items-center gap-1.5 rounded-sm border border-parchment/15 bg-ink-black/65 px-2.5 py-1 text-[10px] sm:text-[11px] font-mono text-parchment/85">
          <Info size={12} className="text-gold shrink-0" aria-hidden="true" />
          <span className="truncate sm:whitespace-normal">{data.disclaimer}</span>
        </span>
      </div>

      {/* Teardown 3D Simulation & Expanded Laboratory Dialog (single mounted iframe preserves all 3D state) */}
      <div
        onClick={expanded3D ? (e) => { if (e.target === e.currentTarget) closeExpanded(); } : undefined}
        className={clsx(
          expanded3D
            ? "fixed inset-0 z-50 flex items-center justify-center bg-[#060708]/60 backdrop-blur-[8px] p-2 sm:p-6 lg:p-10 transition-all duration-200 motion-reduce:transition-none"
            : "space-y-6 sm:space-y-8"
        )}
      >
        <div
          role={expanded3D ? "dialog" : undefined}
          aria-modal={expanded3D ? true : undefined}
          aria-labelledby={expanded3D ? "expanded-lab-title" : undefined}
          className={clsx(
            expanded3D
              ? "flex h-full w-full max-w-[1440px] max-h-[96dvh] sm:max-h-[90dvh] flex-col overflow-hidden rounded-sm border border-gold/40 bg-[#0d0e10] shadow-[0_28px_90px_rgba(0,0,0,0.85)]"
              : "space-y-6 sm:space-y-8"
          )}
        >
          {/* 3D Viewport Container */}
          <div
            className={clsx(
              "relative flex flex-col overflow-hidden bg-ink-black/80",
              expanded3D
                ? "flex-1 min-h-0"
                : "rounded-sm border border-gold/25 shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
            )}
          >
            {expanded3D ? (
              <div className="flex items-center justify-between gap-2 sm:gap-4 border-b border-parchment/14 bg-[#101113] px-3 sm:px-4 py-2.5 shrink-0">
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  <button
                    ref={backBtnRef}
                    type="button"
                    onClick={() => closeExpanded()}
                    className="inline-flex shrink-0 items-center gap-1.5 border border-parchment/25 bg-ink-black px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-parchment hover:border-gold hover:text-gold focus:outline-none focus:ring-2 focus:ring-gold rounded-sm transition-colors motion-reduce:transition-none"
                  >
                    <ArrowLeft size={14} aria-hidden="true" />
                    <span>Back</span>
                  </button>
                  <h3
                    id="expanded-lab-title"
                    className="truncate font-serif text-sm sm:text-base uppercase tracking-[0.08em] text-off-white"
                  >
                    {data.title}
                  </h3>
                </div>
                <span className="hidden md:inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-parchment/15 bg-ink-black/75 px-2.5 py-1 text-[10px] font-mono text-parchment/85">
                  <Info size={11} className="text-gold shrink-0" aria-hidden="true" />
                  <span className="max-w-[340px] truncate">{data.disclaimer}</span>
                </span>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-2 border-b border-parchment/12 px-3 sm:px-4 py-2 text-[11px] font-mono text-mist/85">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-400/90" aria-hidden="true" />
                  <span className="truncate text-parchment/95">{data.teardownTitle}</span>
                  <span className="hidden md:inline shrink-0 whitespace-nowrap text-mist/75">
                    · Drag to orbit · Scroll to zoom
                  </span>
                </div>
                <button
                  ref={expandBtnRef}
                  type="button"
                  aria-label="Expand 3D laboratory view"
                  onClick={openExpanded}
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border border-parchment/20 px-2.5 py-1 text-[10px] uppercase tracking-wider text-parchment/90 hover:border-gold/60 hover:text-gold focus:outline-none focus:ring-2 focus:ring-gold rounded-sm transition-colors motion-reduce:transition-none"
                >
                  <Maximize2 size={12} aria-hidden="true" />
                  Expand
                </button>
              </div>
            )}

            {webglOk === false || iframeFailed ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 py-12 sm:py-16 text-center">
                <FlaskConical size={28} className="text-gold/70" aria-hidden="true" />
                <p className="font-serif text-lg uppercase tracking-wider text-off-white">
                  3D WebGL View Unavailable
                </p>
                <p className="max-w-md text-xs leading-6 text-mist/75">
                  Your browser or environment does not support WebGL rendering. Use the interactive 6-stage walkthrough below to explore the conceptual pipeline and verified research results.
                </p>
              </div>
            ) : (
              <iframe
                src={data.teardownSrc}
                title={data.teardownTitle}
                loading="lazy"
                onError={() => setIframeFailed(true)}
                className={clsx(
                  "w-full border-0 bg-[#0f1011]",
                  expanded3D
                    ? "flex-1 min-h-0 h-full"
                    : "h-[340px] sm:h-[440px] lg:h-[500px]"
                )}
              />
            )}
          </div>

          {/* 6-Stage Progressive Stepper (inline below 3D or collapsible bottom bar in Expanded mode) */}
          <div
            className={clsx(
              "bg-ink-black/55 backdrop-blur-md",
              expanded3D
                ? "shrink-0 border-t border-parchment/14 px-3 sm:px-4 py-2.5 space-y-3"
                : "rounded-sm border border-parchment/14 p-4 sm:p-6 lg:p-7 space-y-5"
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <div
                className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible lg:pb-0"
                role="tablist"
                aria-label="Learning stages"
              >
                {data.stages.map((s, idx) => (
                  <button
                    key={s.number}
                    type="button"
                    role="tab"
                    aria-selected={activeStage === idx}
                    onClick={(e) => {
                      setActiveStage(idx);
                      if (expanded3D) setStageDrawerOpen(true);
                      e.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
                    }}
                    className={clsx(
                      "shrink-0 whitespace-nowrap px-3.5 py-2 box-border text-[11px] font-mono uppercase tracking-wider border transition-colors motion-reduce:transition-none text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                      activeStage === idx
                        ? "border-gold bg-gold/20 text-off-white font-medium"
                        : "border-parchment/22 bg-[#141518]/85 text-[#d4cfc6] hover:border-parchment/45 hover:text-off-white"
                    )}
                  >
                    0{s.number} · {s.shortLabel}
                  </button>
                ))}
              </div>
              {expanded3D && (
                <button
                  type="button"
                  onClick={() => setStageDrawerOpen((v) => !v)}
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border border-parchment/20 bg-ink-black px-2.5 py-2 text-[10px] font-mono uppercase tracking-wider text-gold hover:border-gold rounded-sm"
                >
                  {stageDrawerOpen ? <ChevronDown size={13} /> : <ChevronUp size={13} />}
                  <span className="hidden sm:inline">{stageDrawerOpen ? "Hide Guide" : "Stage Guide"}</span>
                </button>
              )}
            </div>

            {/* Active Stage Content (always shown inline; collapsible drawer in Expanded mode) */}
            {(!expanded3D || stageDrawerOpen) && (
              <div
                className={clsx(
                  "space-y-4 border-t border-parchment/10 pt-4 sm:pt-5",
                  expanded3D && "max-h-[34dvh] overflow-y-auto pr-1"
                )}
              >
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <h3 className="font-serif text-lg sm:text-xl uppercase tracking-[0.08em] text-off-white">
              Stage {stage.number}: {stage.title}
            </h3>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={clsx(
                  "inline-flex items-center gap-1.5 whitespace-nowrap border px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider",
                  stage.kind === "verified"
                    ? "border-emerald-400/35 bg-emerald-400/10 text-emerald-300"
                    : "border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                )}
              >
                {stage.kind === "verified" ? <CheckCircle2 size={11} /> : <Sparkles size={11} />}
                {stage.badge}
              </span>
              <button
                type="button"
                onClick={() => setShowTechnical((v) => !v)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap border border-parchment/18 bg-parchment/5 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-gold hover:border-gold/50"
              >
                <Layers size={12} aria-hidden="true" />
                {showTechnical ? "Hide Technical Detail" : "Show Technical Detail"}
              </button>
            </div>
          </div>

          <p className="text-sm sm:text-base leading-6 sm:leading-7 text-parchment/90">{stage.simpleSummary}</p>

          {showTechnical && (
            <div className="border-l-2 border-gold/60 bg-parchment/5 px-4 py-3 text-sm leading-6 text-mist/85">
              {stage.technicalDetail}
            </div>
          )}

          {/* Stage 1 Interactive DNA Variant Explorer (Evo2) */}
          {projectId === "evo2" && stage.number === 1 && (
            <div className="mt-4 space-y-3 rounded-sm border border-parchment/12 bg-ink-black/60 p-3.5 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider text-gold">
                <span>12-bp Sequence Explorer</span>
                <span>
                  Pos {posIndex + 1}: Ref {refBase} ({COMPLEMENT[refBase]}) → Alt {altBase}
                </span>
              </div>
              <div className="flex flex-nowrap gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                {SAMPLE_SEQ.map((base, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setPosIndex(idx);
                      setAltBase(base);
                    }}
                    className={clsx(
                      "flex h-9 w-9 shrink-0 flex-col items-center justify-center border font-mono text-xs font-bold transition",
                      posIndex === idx
                        ? "border-cyan-400 bg-cyan-400/15 text-cyan-300"
                        : "border-parchment/15 bg-parchment/5 text-parchment/80 hover:border-parchment/35"
                    )}
                  >
                    <span>{base}</span>
                    <span className="text-[8px] font-normal text-mist/80">{idx + 1}</span>
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-mist/80">
                <span className="shrink-0">Substitution:</span>
                {["A", "T", "G", "C"].map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setAltBase(b)}
                    className={clsx(
                      "shrink-0 whitespace-nowrap border px-2.5 py-1 font-mono text-xs",
                      altBase === b
                        ? "border-gold bg-gold/15 text-gold"
                        : "border-parchment/15 text-mist/75 hover:border-parchment/35"
                    )}
                  >
                    {b === refBase ? `${b} (Ref)` : b}
                  </button>
                ))}
                <span className="sm:ml-auto font-mono text-xs text-cyan-300 whitespace-nowrap">
                  Conceptual ΔLL: {deltaLL >= 0 ? `+${deltaLL.toFixed(2)}` : deltaLL.toFixed(2)}
                </span>
              </div>
            </div>
          )}

          {/* Stage 1 Fictional Sample Lab Report (MediAI) */}
          {projectId === "mediai" && stage.number === 1 && data.sampleLabs && (
            <div className="mt-4 overflow-x-auto rounded-sm border border-parchment/12 bg-ink-black/60 p-3.5 sm:p-4">
              <p className="mb-3 text-[10px] font-mono uppercase tracking-wider text-gold">
                Sample Lab Report (Fictional Values)
              </p>
              <table className="w-full min-w-[440px] text-left text-xs">
                <thead>
                  <tr className="border-b border-parchment/15 font-mono text-[10px] uppercase tracking-wider text-mist/85">
                    <th className="py-2 pr-4 whitespace-nowrap">Parameter</th>
                    <th className="py-2 pr-4 whitespace-nowrap">Measured</th>
                    <th className="py-2 pr-4 whitespace-nowrap">Reference Range</th>
                    <th className="py-2 whitespace-nowrap">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-parchment/10">
                  {data.sampleLabs.map((row) => (
                    <tr key={row.parameter}>
                      <td className="py-2 pr-4 text-off-white font-medium whitespace-nowrap">{row.parameter}</td>
                      <td className="py-2 pr-4 font-mono text-cyan-300 whitespace-nowrap">{row.value}</td>
                      <td className="py-2 pr-4 font-mono text-mist/75 whitespace-nowrap">{row.referenceRange}</td>
                      <td className="py-2 font-mono text-gold whitespace-nowrap">{row.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Stage 3 Multilingual Switcher (MediAI) */}
          {projectId === "mediai" && stage.number === 3 && data.multilingualExamples && (
            <div className="mt-4 space-y-4 rounded-sm border border-parchment/12 bg-ink-black/60 p-3.5 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300">
                  Multilingual Output Preview
                </span>
                <div className="flex flex-nowrap gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                  {data.multilingualExamples.map((ex) => (
                    <button
                      key={ex.key}
                      type="button"
                      onClick={() => setLangKey(ex.key)}
                      className={clsx(
                        "shrink-0 whitespace-nowrap border px-2.5 py-1 font-mono text-[11px] uppercase",
                        langKey === ex.key
                          ? "border-gold bg-gold/15 text-gold"
                          : "border-parchment/15 text-mist/75 hover:border-parchment/35"
                      )}
                    >
                      {ex.label}
                    </button>
                  ))}
                </div>
              </div>
              {(() => {
                const ex = data.multilingualExamples.find((m) => m.key === langKey) ?? data.multilingualExamples[0];
                return (
                  <div className="grid gap-3 sm:grid-cols-2 text-xs leading-6">
                    <div className="border border-parchment/10 bg-ink-black/70 p-3">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-gold mb-1">Findings</p>
                      <p className="text-parchment/90">{ex.findings}</p>
                    </div>
                    <div className="border border-parchment/10 bg-ink-black/70 p-3">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-gold mb-1">Possible Interpretations</p>
                      <p className="text-parchment/90">{ex.interpretations}</p>
                    </div>
                    <div className="border border-parchment/10 bg-ink-black/70 p-3">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-gold mb-1">Context</p>
                      <p className="text-mist/85">{ex.context}</p>
                    </div>
                    <div className="border border-crimson/30 bg-crimson/5 p-3">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-crimson mb-1">Suggested Follow-up</p>
                      <p className="text-parchment/90">{ex.followUp}</p>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* Stage 4 Structured Clinical Explanation Card (MediAI) */}
          {projectId === "mediai" && stage.number === 4 && (
            <div className="mt-4 grid gap-3 sm:grid-cols-2 text-xs">
              {[
                { title: "1. Findings", desc: "Summarizes which parameters are above, below, or within reference intervals." },
                { title: "2. Possible Interpretations", desc: "Provides educational background on common reasons a value may shift." },
                { title: "3. Context", desc: "Explains why symptoms, history, and repeat tests matter alongside numbers." },
                { title: "4. Suggested Follow-up", desc: "Recommends clinician consultation and states clearly: not a medical diagnosis." },
              ].map((item) => (
                <div key={item.title} className="border border-parchment/12 bg-ink-black/60 p-3.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-gold">{item.title}</p>
                  <p className="mt-1 text-mist/80 leading-5">{item.desc}</p>
                </div>
              ))}
            </div>
          )}

          {/* Stage 1 Unstructured vs Structured Comparison (Graph Memory) */}
          {projectId === "graph-memory" && stage.number === 1 && (
            <div className="mt-4 grid gap-3 sm:grid-cols-2 text-xs">
              <div className="border border-parchment/12 bg-ink-black/60 p-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-mist/85 mb-2">Unstructured Information</p>
                <p className="text-mist/80 italic leading-5">
                  &ldquo;Rishabh is building Graph Memory in Python and using KuzuDB while exploring LiquidAI LFM2-1.2B.&rdquo;
                </p>
              </div>
              <div className="border border-gold/30 bg-gold/5 p-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-gold mb-2">Structured Knowledge (Illustrative)</p>
                <ul className="space-y-1 font-mono text-[11px] text-parchment/90">
                  <li>Rishabh → works_on → Graph Memory</li>
                  <li>Graph Memory → uses → KuzuDB</li>
                  <li>Graph Memory → explores → LiquidAI LFM2-1.2B</li>
                </ul>
              </div>
            </div>
          )}

          {/* Stage 2 / Stage 5 Interactive Entity & Neighborhood Explorer (Graph Memory) */}
          {projectId === "graph-memory" && (stage.number === 2 || stage.number === 5) && data.graphSample && (
            <div className="mt-4 space-y-4 rounded-sm border border-parchment/12 bg-ink-black/60 p-3.5 sm:p-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300">
                  Entity Neighborhood Explorer
                </span>
                <div className="flex flex-nowrap gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                  {data.graphSample.map((node) => (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedGraphNodeId(node.id)}
                      className={clsx(
                        "shrink-0 whitespace-nowrap border px-2.5 py-1 font-mono text-[11px]",
                        selectedGraphNodeId === node.id
                          ? "border-gold bg-gold/15 text-gold"
                          : "border-parchment/15 text-mist/75 hover:border-parchment/35"
                      )}
                    >
                      {node.label}
                    </button>
                  ))}
                </div>
              </div>
              {(() => {
                const node = data.graphSample.find((n) => n.id === selectedGraphNodeId) ?? data.graphSample[0];
                return (
                  <div className="border border-parchment/10 bg-ink-black/75 p-3.5 space-y-2 text-xs">
                    <div className="flex items-center justify-between font-mono">
                      <span className="text-off-white font-semibold">{node.label}</span>
                      <span className="text-[10px] uppercase tracking-wider text-gold">{node.category}</span>
                    </div>
                    <div className="space-y-1">
                      {node.connections.map((c) => (
                        <div key={`${c.relation}-${c.target}`} className="font-mono text-[11px] text-mist/85">
                          {node.label} <span className="text-cyan-300">→ {c.relation} →</span> {c.target}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* Stage 3 Conceptual Flow (Graph Memory) */}
          {projectId === "graph-memory" && stage.number === 3 && (
            <div className="mt-4 grid gap-2 sm:grid-cols-4 text-xs">
              {[
                { step: "01 · Information", desc: "Raw text or context note (conceptual input)" },
                { step: "02 · Entity", desc: "Key subjects identified as graph nodes" },
                { step: "03 · Relationship", desc: "Typed link connecting two entities" },
                { step: "04 · Knowledge Graph", desc: "Connected node-edge structure" },
              ].map((item) => (
                <div key={item.step} className="border border-parchment/12 bg-ink-black/60 p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-gold">{item.step}</p>
                  <p className="mt-1 text-mist/80 leading-5">{item.desc}</p>
                </div>
              ))}
            </div>
          )}

          {/* Stage 4 Conceptual KuzuDB Representation (Graph Memory) */}
          {projectId === "graph-memory" && stage.number === 4 && (
            <div className="mt-4 grid gap-3 sm:grid-cols-2 text-xs">
              <div className="border border-parchment/12 bg-ink-black/60 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-300 mb-2">Conceptual Node Table (Illustrative)</p>
                <div className="space-y-1 font-mono text-[11px] text-mist/85">
                  <div>id: &quot;rishabh&quot; · type: Person</div>
                  <div>id: &quot;graph-memory&quot; · type: Project</div>
                  <div>id: &quot;kuzudb&quot; · type: GraphDB</div>
                </div>
              </div>
              <div className="border border-parchment/12 bg-ink-black/60 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-gold mb-2">Conceptual Edge Table (Illustrative)</p>
                <div className="space-y-1 font-mono text-[11px] text-mist/85">
                  <div>rishabh —[works_on]→ graph-memory</div>
                  <div>graph-memory —[uses]→ kuzudb</div>
                  <div>graph-memory —[explores]→ lfm2</div>
                </div>
              </div>
            </div>
          )}

          {/* Stage 2 Interactive Time-Series Timeline (AirWare) */}
          {projectId === "airware" && stage.number === 2 && data.aqiSample && (
            <div className="mt-4 space-y-3 rounded-sm border border-parchment/12 bg-ink-black/60 p-3.5 sm:p-4">
              <p className="text-[10px] font-mono uppercase tracking-wider text-cyan-300">
                Time-Series Sequence Explorer
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {data.aqiSample.map((pt, idx) => (
                  <button
                    key={pt.step}
                    type="button"
                    onClick={() => setAqiStepIdx(idx)}
                    className={clsx(
                      "border p-2.5 text-left font-mono transition",
                      aqiStepIdx === idx
                        ? "border-gold bg-gold/15 text-off-white"
                        : "border-parchment/15 bg-ink-black/50 text-mist/75 hover:border-parchment/35"
                    )}
                  >
                    <div className="text-[10px] text-gold">{pt.step} · {pt.time}</div>
                    <div className="mt-1 text-base font-bold text-cyan-300">{pt.aqi}</div>
                  </button>
                ))}
              </div>
              <p className="text-xs text-mist/85">
                <strong className="text-off-white font-normal">{data.aqiSample[aqiStepIdx].step}:</strong>{" "}
                {data.aqiSample[aqiStepIdx].note}
              </p>
            </div>
          )}

          {/* Stage 3 Interactive LSTM Cell (AirWare) */}
          {projectId === "airware" && stage.number === 3 && (
            <div className="mt-4 space-y-3 rounded-sm border border-parchment/12 bg-ink-black/60 p-3.5 sm:p-4">
              <p className="text-[10px] font-mono uppercase tracking-wider text-gold">
                LSTM Cell Gate Explorer
              </p>
              <div className="flex flex-nowrap gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                {(
                  [
                    ["forget", "Forget Gate"],
                    ["input", "Input Gate"],
                    ["cell", "Cell State"],
                    ["output", "Output Gate"],
                    ["hidden", "Hidden State"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setLstmGate(key)}
                    className={clsx(
                      "shrink-0 whitespace-nowrap border px-2.5 py-1 font-mono text-[11px]",
                      lstmGate === key
                        ? "border-cyan-400 bg-cyan-400/15 text-cyan-300"
                        : "border-parchment/15 text-mist/75 hover:border-parchment/35"
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="border border-parchment/10 bg-ink-black/75 p-3 text-xs leading-6 text-parchment/90">
                {lstmGate === "forget" && "Forget Gate: Removes outdated or noisy past details from the Cell State."}
                {lstmGate === "input" && "Input Gate: Selects which new time-step signals should be stored in the Cell State."}
                {lstmGate === "cell" && "Cell State: Long-term memory conveyor belt carrying sequential context across steps."}
                {lstmGate === "output" && "Output Gate: Filters the Cell State to produce the current Hidden State."}
                {lstmGate === "hidden" && "Hidden State: Short-term sequential representation passed to the next step and output."}
              </div>
            </div>
          )}

          {/* Stage 4 Interactive Illustrative XGBoost Tree (AirWare) */}
          {projectId === "airware" && stage.number === 4 && (
            <div className="mt-4 space-y-3 rounded-sm border border-parchment/12 bg-ink-black/60 p-3.5 sm:p-4">
              <p className="text-[10px] font-mono uppercase tracking-wider text-gold">
                Decision-Tree & Boosting Explorer
              </p>
              <div className="flex flex-nowrap gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                {(
                  [
                    ["root", "Root Split"],
                    ["branch", "Branches"],
                    ["leaf", "Leaf Output"],
                    ["boost", "Gradient Boosting"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setXgbNode(key)}
                    className={clsx(
                      "shrink-0 whitespace-nowrap border px-2.5 py-1 font-mono text-[11px]",
                      xgbNode === key
                        ? "border-gold bg-gold/15 text-gold"
                        : "border-parchment/15 text-mist/75 hover:border-parchment/35"
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="border border-parchment/10 bg-ink-black/75 p-3 text-xs leading-6 text-parchment/90">
                {xgbNode === "root" && "Root Split: Evaluates a primary feature condition to start routing the input."}
                {xgbNode === "branch" && "Branches: Directs the sample left or right based on threshold comparisons."}
                {xgbNode === "leaf" && "Leaf Output: Assigns the tree's numeric contribution at the end of a path."}
                {xgbNode === "boost" && "Gradient Boosting: Builds trees sequentially so later trees correct remaining errors from earlier trees."}
              </div>
            </div>
          )}

          {/* Stage 5 Conceptual Ensemble Diagram (AirWare) */}
          {projectId === "airware" && stage.number === 5 && (
            <div className="mt-4 grid gap-3 sm:grid-cols-3 text-xs">
              <div className="border border-cyan-400/25 bg-cyan-400/5 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">LSTM Branch</p>
                <p className="mt-1 text-mist/85 leading-5">Models sequential temporal patterns (LSTM R²: 0.88).</p>
              </div>
              <div className="border border-gold/25 bg-gold/5 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-gold">XGBoost Branch</p>
                <p className="mt-1 text-mist/85 leading-5">Gradient-boosted decision trees contributing to the ensemble.</p>
              </div>
              <div className="border border-emerald-400/25 bg-emerald-400/5 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">Ensemble Output</p>
                <p className="mt-1 text-mist/85 leading-5">MAE 23.71 · MAPE 11.90% (exact combination formula not in this repo).</p>
              </div>
            </div>
          )}

          {/* Stage 2 Illustrative Defect Input Selector (InfraScan) */}
          {projectId === "infrascan" && stage.number === 2 && (
            <div className="mt-4 space-y-3 rounded-sm border border-parchment/12 bg-ink-black/60 p-3.5 sm:p-4">
              <p className="text-[10px] font-mono uppercase tracking-wider text-gold">
                Concrete Defect Categories (dacl10k / CODEBRIM)
              </p>
              <div className="flex flex-nowrap gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                {(
                  [
                    ["crack", "Crack"],
                    ["spallation", "Spallation"],
                    ["efflorescence", "Efflorescence"],
                    ["exposed-bars", "Exposed Bars"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setDefectClass(key)}
                    className={clsx(
                      "shrink-0 whitespace-nowrap border px-2.5 py-1 font-mono text-[11px]",
                      defectClass === key
                        ? "border-crimson bg-crimson/15 text-off-white"
                        : "border-parchment/15 text-mist/75 hover:border-parchment/35"
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="border border-parchment/10 bg-ink-black/75 p-3 text-xs leading-6 text-parchment/90">
                {defectClass === "crack" && "Crack (Illustrative): Linear concrete fracture indicating tensile stress or fatigue."}
                {defectClass === "spallation" && "Spallation (Illustrative): Detachment of surface concrete layers exposing aggregate."}
                {defectClass === "efflorescence" && "Efflorescence (Illustrative): Crystalline salt deposits left by moisture migration."}
                {defectClass === "exposed-bars" && "Exposed Bars (Illustrative): Reinforcement steel visible due to degraded concrete cover."}
              </div>
            </div>
          )}

          {/* Stage 3 Conceptual Image Preparation (InfraScan) */}
          {projectId === "infrascan" && stage.number === 3 && (
            <div className="mt-4 grid gap-2 sm:grid-cols-3 text-xs">
              {[
                { step: "01 · Raw Photograph", desc: "Bridge concrete surface photo from inspection imagery" },
                { step: "02 · PyTorch Formatting", desc: "Prepared into consistent tensor inputs (exact thresholds not in this repo)" },
                { step: "03 · Model Input", desc: "Fed to Swin-B or SegFormer-B4 backbone" },
              ].map((item) => (
                <div key={item.step} className="border border-parchment/12 bg-ink-black/60 p-3">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-gold">{item.step}</p>
                  <p className="mt-1 text-mist/80 leading-5">{item.desc}</p>
                </div>
              ))}
            </div>
          )}

          {/* Stage 4 Model & Grad-CAM Explorer (InfraScan) */}
          {projectId === "infrascan" && stage.number === 4 && (
            <div className="mt-4 space-y-3 rounded-sm border border-parchment/12 bg-ink-black/60 p-3.5 sm:p-4">
              <p className="text-[10px] font-mono uppercase tracking-wider text-cyan-300">
                InfraScan Model & Explainability Stack
              </p>
              <div className="flex flex-nowrap gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                {(
                  [
                    ["swin", "Swin-B (dacl10k)"],
                    ["segformer", "SegFormer-B4 (Earlier)"],
                    ["gradcam", "Grad-CAM"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setInfraModel(key)}
                    className={clsx(
                      "shrink-0 whitespace-nowrap border px-2.5 py-1 font-mono text-[11px]",
                      infraModel === key
                        ? "border-gold bg-gold/15 text-gold"
                        : "border-parchment/15 text-mist/75 hover:border-parchment/35"
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="border border-parchment/10 bg-ink-black/75 p-3 text-xs leading-6 text-parchment/90">
                {infraModel === "swin" && "Swin-B: Hierarchical Vision Transformer used for bridge defect detection on the dacl10k dataset."}
                {infraModel === "segformer" && "SegFormer-B4: Earlier semantic segmentation work on a 6-class imbalanced structural damage dataset."}
                {infraModel === "gradcam" && "Grad-CAM: Generates spatial saliency heatmaps showing which concrete regions influenced the prediction."}
              </div>
            </div>
          )}

          {/* Stage 4 Illustrative Scatter Plot (Evo2) */}
          {stage.number === 4 && data.scatterSample && (
            <div className="mt-4 grid gap-4 md:grid-cols-[1.2fr_1fr] rounded-sm border border-parchment/12 bg-ink-black/60 p-3.5 sm:p-4">
              <div>
                <p className="mb-2 text-[10px] font-mono uppercase tracking-wider text-cyan-300">
                  Model Rank Comparison (Sample Data)
                </p>
                <svg viewBox="0 0 260 180" className="w-full max-w-sm border border-parchment/10 bg-[#0b0c0d]">
                  <line x1="28" y1="155" x2="245" y2="155" stroke="#4b5563" strokeWidth="1" />
                  <line x1="28" y1="15" x2="28" y2="155" stroke="#4b5563" strokeWidth="1" />
                  <line x1="28" y1="155" x2="240" y2="20" stroke="#c5a059" strokeDasharray="3 3" strokeOpacity="0.45" />
                  <text x="135" y="172" fill="#a9aeb1" fontSize="8" textAnchor="middle">
                    Evo2 Conceptual Rank →
                  </text>
                  <text x="12" y="88" fill="#a9aeb1" fontSize="8" textAnchor="middle" transform="rotate(-90 12 88)">
                    AlphaGenome Rank →
                  </text>
                  {data.scatterSample.map((pt) => {
                    const cx = 28 + pt.evo2Rank * 210;
                    const cy = 155 - pt.alphaRank * 135;
                    const isSel = selectedPoint?.id === pt.id;
                    return (
                      <circle
                        key={pt.id}
                        cx={cx}
                        cy={cy}
                        r={isSel ? 6 : 4.5}
                        fill={pt.status === "concordant" ? "#22d3ee" : "#e05368"}
                        stroke={isSel ? "#f4f1ea" : "none"}
                        strokeWidth="1.5"
                        className="cursor-pointer"
                        onClick={() => setSelectedPoint(pt)}
                      />
                    );
                  })}
                </svg>
              </div>
              <div className="flex flex-col justify-center space-y-2">
                <p className="text-[10px] font-mono uppercase tracking-wider text-gold">
                  Click a point to inspect
                </p>
                {selectedPoint && (
                  <div className="border border-parchment/15 bg-ink-black/80 p-3 space-y-1">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-off-white">{selectedPoint.label}</span>
                      <span className={selectedPoint.status === "concordant" ? "text-cyan-300" : "text-crimson"}>
                        {selectedPoint.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-mist/80 leading-5">{selectedPoint.note}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Stage 5 Verified Workflow */}
          {stage.number === 5 && (
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {data.workflowSteps.map((step, i) => (
                <div key={step.label} className="border border-parchment/12 bg-ink-black/60 p-3">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-gold">
                    0{i + 1} · {step.label}
                  </p>
                  <p className="mt-1 text-xs text-mist/80 leading-5">{step.detail}</p>
                </div>
              ))}
            </div>
          )}

          {/* Stage 6 Verified Research Results */}
          {stage.number === 6 && (
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {data.verifiedMetrics.map((m) => (
                <div key={m.label} className="border border-emerald-400/25 bg-emerald-400/5 p-4">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-emerald-300">{m.label}</p>
                  <p className="mt-1 font-serif text-2xl text-off-white">{m.value}</p>
                  <p className="mt-1 text-xs text-mist/80 leading-5">{m.detail}</p>
                </div>
              ))}
            </div>
          )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
