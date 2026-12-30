"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import clsx from "clsx";
import { Microscope, Server, Code2, GraduationCap, ChevronRight, ArrowLeft, ArrowRight } from "lucide-react";
import { CinematicBackground } from "@/components/ui/CinematicBackground";

type Experience = {
  id: string;
  org: string;
  role: string;
  period: string;
  location: string;
  type: "research" | "engineering" | "instruction";
  featured: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
  icon: React.ElementType;
};

const experiences: Experience[] = [
  {
    id: "igib",
    org: "CSIR–IGIB",
    role: "Project Associate-I",
    period: "Mar 2026 – Jun 2026",
    location: "New Delhi, India",
    type: "research",
    featured: true,
    description:
      "Conducted genomic AI research at the Institute of Genomics and Integrative Biology, working with state-of-the-art foundation models for biological sequence understanding.",
    responsibilities: [
      "Worked with Evo2 and AlphaGenome genomic foundation models for variant-effect prediction",
      "Designed and ran large-scale experiments on NVIDIA DGX HPC infrastructure using CUDA",
      "Managed distributed training jobs via SLURM/PBS schedulers",
      "Evaluated model performance on genomic benchmarks and scientific datasets",
      "Contributed to research pipelines involving computational biology workflows",
    ],
    technologies: ["Evo2", "AlphaGenome", "PyTorch", "CUDA", "SLURM", "PBS", "DGX", "Python", "HPC"],
    icon: Microscope,
  },
  {
    id: "smartbytes",
    org: "SmartBytes",
    role: "Backend Engineer",
    period: "Jan 2026 – Mar 2026",
    location: "Remote",
    type: "engineering",
    featured: false,
    description:
      "Designed and built backend services and APIs, applying software engineering principles to real-world product development.",
    responsibilities: [
      "Designed and implemented RESTful APIs using FastAPI",
      "Worked with relational and vector databases including PostgreSQL and pgvector",
      "Developed backend logic and integrated with frontend services",
      "Contributed to system design discussions and code reviews",
    ],
    technologies: ["FastAPI", "Python", "PostgreSQL", "pgvector", "MongoDB", "SQL", "Go"],
    icon: Code2,
  },
  {
    id: "crri",
    org: "CSIR–CRRI",
    role: "Research Intern — AI & Environmental Modelling",
    period: "Jan 2025 – Jun 2025",
    location: "New Delhi, India",
    type: "research",
    featured: false,
    description:
      "Applied machine learning and AI techniques to environmental modelling and transportation research problems at the Central Road Research Institute.",
    responsibilities: [
      "Developed ML models for environmental data analysis and prediction",
      "Conducted statistical analysis on large-scale environmental datasets",
      "Assisted senior researchers with experimental design and result evaluation",
      "Built data pipelines for collection, preprocessing, and visualization",
    ],
    technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Statistical Analysis"],
    icon: Server,
  },
  {
    id: "vinayak",
    org: "Vinayak Study Centre",
    role: "Computer Science Instructor",
    period: "Jul 2022 – Jul 2023",
    location: "India",
    type: "instruction",
    featured: false,
    description:
      "Taught computer science fundamentals and programming concepts, translating technical knowledge into accessible, structured learning material.",
    responsibilities: [
      "Delivered structured lessons on computer science fundamentals",
      "Guided students through programming exercises and assessments",
      "Developed lesson plans aligned with academic curriculum requirements",
    ],
    technologies: ["Computer Science", "Programming Fundamentals", "Teaching"],
    icon: GraduationCap,
  },
];

const typeLabel: Record<Experience["type"], string> = {
  research: "Research",
  engineering: "Engineering",
  instruction: "Education",
};

const typeColor: Record<Experience["type"], string> = {
  research: "text-gold border-gold/30",
  engineering: "text-emerald-400 border-emerald-400/30",
  instruction: "text-mist border-mist/30",
};

export default function ExperiencePage() {
  const [activeId, setActiveId] = useState<string>("igib");
  const active = useMemo(() => experiences.find((e) => e.id === activeId)!, [activeId]);

  return (
    <div className="relative min-h-screen bg-ink-black text-foreground selection:bg-gold selection:text-ink-black">
      <CinematicBackground
        image="/stronghold-bg.png"
        overlayIntensity="medium"
        positionDesktop="object-center"
        positionMobile="object-center"
      >
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-24 pt-36 sm:px-8 md:px-12 lg:px-16 lg:pt-44">
          <header className="mb-16 md:mb-24">
            <p className="mb-3 text-xs font-light uppercase tracking-[0.32em] text-crimson sm:text-sm">
              04 — The Stronghold
            </p>
            <h1 className="font-serif text-[clamp(3rem,9vw,7.5rem)] uppercase leading-[0.92] tracking-[0.08em] text-off-white drop-shadow-[0_10px_38px_rgba(0,0,0,0.82)]">
              The Stronghold
            </h1>
            <p className="mt-4 text-sm font-light uppercase tracking-[0.28em] text-parchment/80">
              The Professional Journey
            </p>
          </header>

          <div className="flex flex-col gap-10 lg:flex-row lg:gap-16 xl:gap-24">
            <div className="lg:w-[340px] xl:w-[380px] shrink-0">
              <div className="relative flex flex-col gap-0">
                {experiences.map((exp, index) => {
                  const Icon = exp.icon;
                  const isActive = activeId === exp.id;
                  const isFirst = index === 0;
                  const isLast = index === experiences.length - 1;

                  return (
                    <button
                      key={exp.id}
                      type="button"
                      onClick={() => setActiveId(exp.id)}
                      aria-pressed={isActive}
                      className={clsx(
                        "group relative flex items-start gap-5 py-6 pl-2 pr-4 text-left transition-colors duration-200",
                        "focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-ink-black",
                        "hover:bg-parchment/5 rounded-sm"
                      )}
                    >
                      {!isFirst && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute left-[26px] top-0 h-[46px] w-px -translate-x-1/2 bg-gradient-to-b from-mist/25 to-gold/40 z-0"
                        />
                      )}
                      {!isLast && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute left-[26px] top-[46px] bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-gold/40 to-mist/25 z-0"
                        />
                      )}
                      <div
                        className="relative z-10 mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border transition-colors duration-200"
                        style={{
                          borderColor: isActive ? "rgba(197,160,89,0.7)" : "rgba(169,174,177,0.2)",
                          background: isActive
                            ? "linear-gradient(rgba(197,160,89,0.12), rgba(197,160,89,0.12)), #0f1011"
                            : "#0f1011",
                          boxShadow: isActive ? "0 0 18px rgba(197,160,89,0.25)" : "none",
                        }}
                      >
                        <Icon
                          size={16}
                          className={clsx("transition-colors duration-200", isActive ? "text-gold" : "text-mist/80 group-hover:text-parchment")}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        {exp.featured && (
                          <span className="mb-1.5 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-crimson">
                            ◆ Featured Research
                          </span>
                        )}
                        <p className="block text-[11px] uppercase tracking-[0.22em] text-mist/80">{exp.period}</p>
                        <p className={clsx(
                          "mt-1.5 font-serif uppercase tracking-[0.12em] transition-colors duration-200",
                          isActive ? "text-off-white text-lg" : "text-mist text-base group-hover:text-parchment"
                        )}>
                          {exp.org}
                        </p>
                        <p className="mt-0.5 text-xs text-mist/85 transition-colors duration-200 group-hover:text-parchment">
                          {exp.role}
                        </p>
                      </div>

                      <ChevronRight
                        size={16}
                        className={clsx(
                          "mt-2 shrink-0 transition-colors duration-200",
                          isActive ? "opacity-100 text-gold" : "opacity-0 text-mist"
                        )}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex-1 min-h-[520px] lg:sticky lg:top-32 lg:self-start">
              <div
                key={active.id}
                className={clsx(
                  "relative overflow-hidden rounded-sm border p-7 sm:p-10 md:p-12",
                  "backdrop-blur-md shadow-[0_24px_80px_rgba(0,0,0,0.65)]",
                  active.featured
                    ? "border-gold/28 bg-[linear-gradient(135deg,rgba(197,160,89,0.1),rgba(244,241,234,0.07)_50%,rgba(15,16,17,0.62))]"
                    : "border-parchment/14 bg-[linear-gradient(135deg,rgba(244,241,234,0.08),rgba(15,16,17,0.58)_52%,rgba(197,160,89,0.05))]"
                )}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-[0.12] mix-blend-overlay [background-image:radial-gradient(rgba(244,241,234,0.9)_0.6px,transparent_0.6px)] [background-size:14px_14px]"
                />

                <div className="relative z-10 flex flex-col gap-8">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-3 flex-wrap">
                        {active.featured && (
                          <span className="inline-flex items-center gap-1.5 border border-crimson/40 bg-crimson/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-crimson">
                            ◆ Featured Research
                          </span>
                        )}
                        <span className={clsx("border px-2.5 py-1 text-[10px] uppercase tracking-[0.2em]", typeColor[active.type])}>
                          {typeLabel[active.type]}
                        </span>
                      </div>
                      <h2 className="font-serif text-3xl md:text-4xl uppercase tracking-[0.1em] text-off-white leading-tight">
                        {active.org}
                      </h2>
                      <p className="text-base text-parchment/80">{active.role}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-sm font-light tracking-wider text-parchment/85">{active.period}</p>
                      <p className="mt-0.5 text-xs text-mist/80">{active.location}</p>
                    </div>
                  </div>

                  <div className="h-px bg-gradient-to-r from-gold/30 via-mist/10 to-transparent" />

                  <p className="text-base leading-7 text-mist/82">{active.description}</p>

                  <div>
                    <h3 className="mb-4 text-[11px] uppercase tracking-[0.26em] text-crimson">
                      Key Responsibilities
                    </h3>
                    <ul className="flex flex-col gap-3">
                      {active.responsibilities.map((r) => (
                        <li key={r} className="flex items-start gap-3 text-sm leading-6 text-parchment/82">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold/80" aria-hidden="true" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="mb-4 text-[11px] uppercase tracking-[0.26em] text-crimson">
                      Technologies
                    </h3>
                    <ul className="flex flex-wrap gap-2">
                      {active.technologies.map((tech) => (
                        <li
                          key={tech}
                          className={clsx(
                            "inline-flex min-h-9 items-center gap-2 border px-3.5 py-1.5 text-xs tracking-wide",
                            active.featured
                              ? "border-gold/25 bg-gold/8 text-parchment/88"
                              : "border-parchment/14 bg-parchment/6 text-parchment/80"
                          )}
                        >
                          <span className="h-1 w-1 shrink-0 rotate-45 bg-gold/70" aria-hidden="true" />
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section to Section Navigation */}
          <footer className="mt-20 flex justify-between items-center text-xs tracking-widest font-mono border-t border-parchment/10 pt-10">
            <Link
              href="/skills"
              className="group flex items-center gap-2 text-mist hover:text-white transition-colors focus:ring-2 focus:ring-gold px-2 py-1 rounded-sm"
            >
              <ArrowLeft size={12} />
              THE DOJO
            </Link>
            <Link
              href="/projects"
              className="group flex items-center gap-2 text-mist hover:text-white transition-colors focus:ring-2 focus:ring-gold px-2 py-1 rounded-sm"
            >
              THE LABORATORY
              <ArrowRight size={12} />
            </Link>
          </footer>

        </div>
      </CinematicBackground>
    </div>
  );
}
