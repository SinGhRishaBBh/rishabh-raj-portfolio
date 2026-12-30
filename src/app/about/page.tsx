"use client";

import React from "react";
import Link from "next/link";
import { GraduationCap, Leaf, ScrollText, ArrowLeft, ArrowRight } from "lucide-react";
import { CinematicBackground } from "@/components/ui/CinematicBackground";

const education = [
  {
    degree: "M.Sc. in Artificial Intelligence",
    institution: "Central University of South Bihar",
    years: "2023–2025",
  },
  {
    degree: "Bachelor of Computer Applications",
    institution: "Arcade Business College",
    years: "2020–2023",
  },
];

const researchInterests = [
  "Foundation Models & LLMs",
  "Genomics & Computational Biology",
  "Deep Learning",
  "HPC & Distributed Training",
  "Applied Machine Learning for Scientific Data",
];

export default function AboutPage() {
  return (
    <section
      aria-labelledby="shrine-title"
      className="relative isolate min-h-screen overflow-hidden bg-ink-black text-foreground selection:bg-gold selection:text-ink-black"
    >
      <CinematicBackground
        image="/shrine-bg.png"
        overlayIntensity="medium"
        positionDesktop="object-center"
        positionMobile="object-left"
      >
        <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-start px-5 pb-20 pt-36 sm:px-8 md:px-12 lg:px-16 lg:pb-24 lg:pt-44">
          <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] xl:gap-16">
            <div className="pb-0 lg:pb-10">
              <p className="mb-4 text-xs font-light uppercase tracking-[0.32em] text-crimson sm:text-sm">
                02 - The Shrine
              </p>
              <h1
                id="shrine-title"
                className="font-serif text-[clamp(3.25rem,9vw,8rem)] uppercase leading-[0.92] tracking-[0.08em] text-off-white drop-shadow-[0_10px_38px_rgba(0,0,0,0.82)]"
              >
                The Shrine
              </h1>
              <p className="mt-5 max-w-xl text-sm font-light uppercase tracking-[0.24em] text-parchment/82 sm:text-base">
                The Person Behind the Work
              </p>
            </div>

            <div className="relative overflow-hidden border border-parchment/18 bg-[linear-gradient(135deg,rgba(244,241,234,0.13),rgba(15,16,17,0.46)_44%,rgba(197,160,89,0.08))] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.52)] backdrop-blur-md sm:p-7 md:p-9">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.18] mix-blend-overlay [background-image:radial-gradient(rgba(244,241,234,0.8)_0.6px,transparent_0.6px),linear-gradient(115deg,transparent,rgba(197,160,89,0.2),transparent)] [background-size:16px_16px,100%_100%]"
              />
              <div aria-hidden="true" className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

              <div className="relative grid gap-8 text-mist">
                <section aria-label="Professional introduction" className="space-y-5">
                  <div className="flex items-center gap-3 text-gold">
                    <ScrollText size={18} aria-hidden="true" />
                    <h2 className="text-xs uppercase tracking-[0.26em]">About</h2>
                  </div>
                  <p className="text-base font-light leading-8 text-parchment/88 sm:text-lg">
                    Rishabh Raj is an <strong className="font-normal text-off-white">AI Researcher</strong> focused on{" "}
                    <strong className="font-normal text-off-white">Machine Learning</strong>,{" "}
                    <strong className="font-normal text-off-white">Deep Learning</strong>, and{" "}
                    <strong className="font-normal text-off-white">Computer Vision</strong>. His work is grounded in{" "}
                    <strong className="font-normal text-off-white">Scientific AI</strong>, with interests spanning foundation models,
                    computational biology, distributed training, and applied machine learning for scientific data.
                  </p>
                </section>

                <div className="h-px bg-gradient-to-r from-transparent via-parchment/18 to-transparent" />

                <section aria-labelledby="education-heading" className="space-y-5">
                  <div className="flex items-center gap-3 text-gold">
                    <GraduationCap size={18} aria-hidden="true" />
                    <h2 id="education-heading" className="text-xs uppercase tracking-[0.26em]">
                      Education
                    </h2>
                  </div>
                  <div className="grid gap-5">
                    {education.map((item) => (
                      <article key={item.degree} className="grid gap-1 border-l border-gold/42 pl-4 sm:grid-cols-[1fr_auto] sm:gap-x-6">
                        <div>
                          <h3 className="text-base font-medium text-off-white">{item.degree}</h3>
                          <p className="mt-1 text-sm text-mist/76">{item.institution}</p>
                        </div>
                        <p className="font-serif text-sm tracking-[0.12em] text-parchment/62 sm:text-right">{item.years}</p>
                      </article>
                    ))}
                  </div>
                </section>

                <div className="h-px bg-gradient-to-r from-transparent via-parchment/18 to-transparent" />

                <section aria-labelledby="research-heading" className="space-y-5">
                  <div className="flex items-center gap-3 text-gold">
                    <Leaf size={18} aria-hidden="true" />
                    <h2 id="research-heading" className="text-xs uppercase tracking-[0.26em]">
                      Research Interests
                    </h2>
                  </div>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {researchInterests.map((interest) => (
                      <li key={interest} className="flex items-start gap-3 text-sm leading-6 text-parchment/82">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold/85" aria-hidden="true" />
                        <span>{interest}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          </div>

          {/* Section to Section Navigation */}
          <footer className="mt-20 flex justify-between items-center text-xs tracking-widest font-mono border-t border-parchment/10 pt-10">
            <Link
              href="/"
              className="group flex items-center gap-2 text-mist hover:text-white transition-colors focus:ring-2 focus:ring-gold px-2 py-1 rounded-sm"
            >
              <ArrowLeft size={12} />
              THE FIELDS
            </Link>
            <Link
              href="/skills"
              className="group flex items-center gap-2 text-mist hover:text-white transition-colors focus:ring-2 focus:ring-gold px-2 py-1 rounded-sm"
            >
              THE DOJO
              <ArrowRight size={12} />
            </Link>
          </footer>
        </div>
      </CinematicBackground>
    </section>
  );
}
