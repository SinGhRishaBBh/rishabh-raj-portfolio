"use client";

import Link from "next/link";
import Image from "next/image";
import { Braces, ChevronDown, Cpu, Eye, FlaskConical, Network, Sparkles, ArrowLeft, ArrowRight, type LucideIcon } from "lucide-react";
import { useState } from "react";

type Discipline = {
  number: string;
  title: string;
  summary: string;
  icon: LucideIcon;
  skills: string[];
};

const disciplines: Discipline[] = [
  {
    number: "01",
    title: "Machine Learning",
    summary: "Modeling, training, evaluation, and applied learning workflows.",
    icon: Network,
    skills: ["Python", "PyTorch", "TensorFlow", "Scikit-learn", "XGBoost", "LightGBM"],
  },
  {
    number: "02",
    title: "Computer Vision",
    summary: "Image understanding pipelines for classification, processing, and segmentation.",
    icon: Eye,
    skills: ["OpenCV", "Image Classification", "Image Processing", "Segmentation"],
  },
  {
    number: "03",
    title: "Scientific AI",
    summary: "Research-focused AI for scientific data and foundation model evaluation.",
    icon: FlaskConical,
    skills: ["Genomics AI", "Foundation Models", "Model Evaluation", "Statistical Analysis"],
  },
  {
    number: "04",
    title: "HPC & Systems",
    summary: "Accelerated computing environments and distributed research infrastructure.",
    icon: Cpu,
    skills: ["CUDA", "SLURM", "DGX / Multi-GPU Systems", "Linux"],
  },
];

const engineeringSkills = ["FastAPI", "React", "Next.js", "Go", "SQL", "MongoDB", "PostgreSQL", "pgvector"];

export default function SkillsPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeDiscipline = disciplines[activeIndex];
  const ActiveIcon = activeDiscipline.icon;

  return (
    <section
      aria-labelledby="dojo-title"
      className="relative isolate min-h-screen overflow-x-hidden bg-ink-black text-foreground selection:bg-gold selection:text-ink-black"
    >
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
      >
        <div className="absolute inset-0">
          <Image
            src="/dojo-bg.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,16,17,0.86)_0%,rgba(15,16,17,0.52)_36%,rgba(15,16,17,0.54)_68%,rgba(15,16,17,0.86)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,16,17,0.84)_0%,rgba(15,16,17,0.18)_28%,rgba(15,16,17,0.46)_72%,rgba(15,16,17,0.94)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_56%_42%,transparent_0%,rgba(15,16,17,0.18)_42%,rgba(15,16,17,0.72)_100%)]" />
      </div>

      <div
        className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-start px-5 pb-16 pt-36 sm:px-8 md:px-12 lg:px-16 lg:pb-24 lg:pt-44"
      >
        <div className="grid gap-8 xl:grid-cols-[0.78fr_1.22fr] xl:items-start">
          <header className="max-w-3xl">
            <p
              className="mb-4 text-xs font-light uppercase tracking-[0.32em] text-crimson sm:text-sm"
            >
              03 - The Dojo
            </p>
            <h1
              id="dojo-title"
              className="font-serif text-[clamp(3.4rem,10vw,8rem)] uppercase leading-[0.92] tracking-[0.08em] text-off-white drop-shadow-[0_10px_38px_rgba(0,0,0,0.82)]"
            >
              The Dojo
            </h1>
            <p
              className="mt-5 text-sm font-light uppercase tracking-[0.28em] text-parchment/84 sm:text-base"
            >
              Disciplines
            </p>
          </header>

          <div
            className="hidden gap-5 lg:grid lg:grid-cols-[0.92fr_1.08fr]"
          >
            <div className="grid gap-3" role="tablist" aria-label="Skill disciplines">
              {disciplines.map((discipline, index) => {
                const Icon = discipline.icon;
                const isActive = activeIndex === index;

                return (
                  <button
                    key={discipline.title}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="dojo-skill-panel"
                    onClick={() => setActiveIndex(index)}
                    className="group relative overflow-hidden border border-parchment/16 bg-ink-black/30 p-5 text-left shadow-[0_18px_48px_rgba(0,0,0,0.28)] backdrop-blur-md transition-colors duration-200 hover:border-gold/45 hover:bg-parchment/8 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-ink-black"
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-4 bottom-0 h-px bg-gradient-to-r from-gold via-parchment/70 to-transparent"
                      />
                    )}
                    <span className="relative flex items-start gap-4">
                      <span className={isActive ? "text-gold" : "text-mist/68 group-hover:text-gold"}>
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <span className="grid gap-2">
                        <span className="text-xs uppercase tracking-[0.28em] text-crimson">{discipline.number}</span>
                        <span className="font-serif text-xl uppercase tracking-[0.16em] text-off-white">{discipline.title}</span>
                        <span className="text-sm leading-6 text-mist/72">{discipline.summary}</span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              id="dojo-skill-panel"
              role="tabpanel"
              className="relative overflow-hidden border border-parchment/18 bg-[linear-gradient(135deg,rgba(244,241,234,0.12),rgba(15,16,17,0.55)_50%,rgba(197,160,89,0.08))] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.54)] backdrop-blur-md"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.16] mix-blend-overlay [background-image:radial-gradient(rgba(244,241,234,0.8)_0.6px,transparent_0.6px),linear-gradient(115deg,transparent,rgba(197,160,89,0.2),transparent)] [background-size:16px_16px,100%_100%]"
              />
              <div aria-hidden="true" className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold/65 to-transparent" />

              <div
                key={activeDiscipline.title}
                className="relative grid min-h-[27rem] content-between gap-10"
              >
                <div>
                  <div className="mb-7 flex items-center gap-4 text-gold">
                    <ActiveIcon size={24} aria-hidden="true" />
                    <p className="text-xs uppercase tracking-[0.3em]">Selected Discipline</p>
                  </div>
                  <h2 className="font-serif text-4xl uppercase tracking-[0.12em] text-off-white">
                    {activeDiscipline.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-base leading-7 text-mist/78">{activeDiscipline.summary}</p>
                  <div className="mt-8 h-[3px] w-44 bg-[linear-gradient(90deg,transparent,rgba(197,160,89,0.92),rgba(244,241,234,0.38),transparent)] blur-[0.2px]" />
                </div>

                <div>
                  <h3 className="mb-5 text-xs uppercase tracking-[0.28em] text-crimson">Skills</h3>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {activeDiscipline.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex min-h-11 items-center gap-3 border border-parchment/12 bg-ink-black/24 px-4 py-3 text-sm text-parchment/86 shadow-[0_10px_28px_rgba(0,0,0,0.18)]"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div
            className="grid gap-3 lg:hidden"
          >
            {disciplines.map((discipline, index) => {
              const Icon = discipline.icon;
              const isActive = activeIndex === index;

              return (
                <article
                  key={discipline.title}
                  className="overflow-hidden border border-parchment/16 bg-[linear-gradient(135deg,rgba(244,241,234,0.12),rgba(15,16,17,0.52)_52%,rgba(197,160,89,0.08))] shadow-[0_18px_50px_rgba(0,0,0,0.38)] backdrop-blur-md"
                >
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => setActiveIndex(isActive && index !== 0 ? 0 : index)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-ink-black"
                  >
                    <span className="flex items-center gap-4">
                      <span className={isActive ? "text-gold" : "text-mist/70"}>
                        <Icon size={19} aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-xs uppercase tracking-[0.26em] text-crimson">{discipline.number}</span>
                        <span className="mt-2 block font-serif text-lg uppercase tracking-[0.14em] text-off-white">
                          {discipline.title}
                        </span>
                      </span>
                    </span>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={`shrink-0 text-gold transition-transform duration-200 ${isActive ? "rotate-180" : ""}`}
                    />
                  </button>

                  {isActive && (
                    <div className="border-t border-parchment/12 px-5 pb-5 pt-4">
                      <p className="mb-4 text-sm leading-6 text-mist/76">{discipline.summary}</p>
                      <ul className="grid gap-2">
                        {discipline.skills.map((skill) => (
                          <li key={skill} className="flex items-center gap-3 text-sm leading-6 text-parchment/86">
                            <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-gold/90" aria-hidden="true" />
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        <section
          aria-labelledby="engineering-heading"
          className="mt-6 border border-parchment/14 bg-ink-black/34 p-5 shadow-[0_18px_56px_rgba(0,0,0,0.34)] backdrop-blur-md sm:mt-8 sm:p-6"
        >
          <div className="mb-5 flex items-center gap-3 text-gold">
            <Braces size={18} aria-hidden="true" />
            <h2 id="engineering-heading" className="text-xs uppercase tracking-[0.28em]">
              Software Engineering
            </h2>
          </div>
          <ul className="flex flex-wrap gap-2.5">
            {engineeringSkills.map((skill) => (
              <li
                key={skill}
                className="inline-flex min-h-10 items-center gap-2 border border-parchment/14 bg-parchment/7 px-3.5 py-2 text-sm text-parchment/84"
              >
                <Sparkles size={13} className="text-gold/80" aria-hidden="true" />
                {skill}
              </li>
            ))}
          </ul>
        </section>

        {/* Section to Section Navigation */}
        <footer className="mt-20 flex justify-between items-center text-xs tracking-widest font-mono border-t border-parchment/10 pt-10">
          <Link
            href="/about"
            className="group flex items-center gap-2 text-mist hover:text-white transition-colors focus:ring-2 focus:ring-gold px-2 py-1 rounded-sm"
          >
            <ArrowLeft size={12} />
            THE SHRINE
          </Link>
          <Link
            href="/experience"
            className="group flex items-center gap-2 text-mist hover:text-white transition-colors focus:ring-2 focus:ring-gold px-2 py-1 rounded-sm"
          >
            THE STRONGHOLD
            <ArrowRight size={12} />
          </Link>
        </footer>

      </div>
    </section>
  );
}
