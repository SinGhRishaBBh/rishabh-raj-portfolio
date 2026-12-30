"use client";

import React from "react";
import Link from "next/link";
import {
  Download,
  FileText,
  GraduationCap,
  Briefcase,
  Code2,
  Dna,
  FolderGit2,
  Sparkles,
  BookOpen,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { CinematicBackground } from "@/components/ui/CinematicBackground";

export default function ResumePage() {
  return (
    <div className="relative min-h-screen bg-ink-black text-foreground selection:bg-gold selection:text-ink-black">
      <CinematicBackground
        image="/dojo-bg.png"
        overlayIntensity="medium"
        positionDesktop="object-center"
        positionMobile="object-center"
      >
        {/* Soft candlelight warm overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_25%,rgba(197,160,89,0.12)_0%,transparent_60%)] pointer-events-none" />

      {/* ── Main Content ── */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-5 pb-32 pt-36 sm:px-8 md:px-12 lg:pt-44">
        {/* Header */}
        <header className="mb-14 text-center md:mb-18">
          <p className="mb-3 text-xs font-light uppercase tracking-[0.32em] text-crimson sm:text-sm">
            10 — The Scroll
          </p>
          <h1 className="font-serif text-[clamp(2.8rem,7.5vw,6rem)] uppercase leading-[0.92] tracking-[0.08em] text-off-white drop-shadow-lg">
            The Scroll
          </h1>
          <p className="mt-4 text-sm font-light uppercase tracking-[0.28em] text-parchment/75">
            A Record of the Journey
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/resume.pdf"
              target="_blank"
              download
              className="group inline-flex items-center gap-3 border border-gold/60 bg-gold/12 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-gold transition-colors duration-200 hover:bg-gold hover:text-ink-black focus:outline-none focus:ring-2 focus:ring-gold"
            >
              <Download size={15} />
              Download Resume
            </Link>
          </div>
        </header>

        {/* 📜 Japanese Parchment Scroll Container */}
        <div
          className="relative overflow-hidden rounded-sm border border-parchment/25 bg-[linear-gradient(145deg,rgba(244,241,234,0.09),rgba(15,16,17,0.72)_55%,rgba(197,160,89,0.06))] p-8 md:p-14 backdrop-blur-md shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
        >
          {/* Gold top and bottom rules (Japanese Scroll Bars) */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold/30 via-gold to-gold/30" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-gold/30 via-gold to-gold/30" />

          {/* Hanko / Red Seal simulation */}
          <div className="absolute right-8 top-10 flex h-16 w-16 items-center justify-center rounded-sm border-2 border-crimson/80 bg-crimson/10 p-2 text-center opacity-85 rotate-[-6deg] pointer-events-none select-none">
            <span className="font-serif text-[10px] uppercase font-bold tracking-widest text-crimson leading-tight">
              RISHABH<br />RAJ
            </span>
          </div>

          {/* Parchment Noise Texture */}
          <div aria-hidden="true" className="absolute inset-0 opacity-[0.12] mix-blend-overlay pointer-events-none [background-image:radial-gradient(rgba(244,241,234,0.9)_0.6px,transparent_0.6px)] [background-size:14px_14px]" />

          <div className="relative z-10 flex flex-col gap-12 text-parchment/85">
            {/* 1. PROFILE */}
            <section>
              <h2 className="mb-4 flex items-center gap-3 font-serif text-xl uppercase tracking-widest text-off-white">
                <FileText size={18} className="text-gold" />
                Profile
              </h2>
              <p className="text-sm leading-7 text-mist/85">
                AI Researcher specializing in Machine Learning, Deep Learning, Computer Vision, and Scientific AI. Dedicated to advancing genomic foundation models and scalable intelligent systems on HPC infrastructure.
              </p>
            </section>

            <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

            {/* 2. RESEARCH EXPERIENCE */}
            <section>
              <h2 className="mb-6 flex items-center gap-3 font-serif text-xl uppercase tracking-widest text-off-white">
                <Dna size={18} className="text-gold" />
                Research Experience
              </h2>
              <div className="flex flex-col gap-8">
                <div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <h3 className="font-serif text-lg text-off-white">CSIR–IGIB · Project Associate-I</h3>
                    <span className="text-xs uppercase tracking-widest text-gold font-sans">Mar 2026 – Jun 2026</span>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-mist/80">
                    Executed genomic AI research using Evo2 & AlphaGenome foundation models for zero-shot variant-effect prediction. Orchestrated distributed multi-GPU training & inference workloads on NVIDIA DGX HPC clusters.
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <h3 className="font-serif text-lg text-off-white">CSIR–CRRI · Research Intern</h3>
                    <span className="text-xs uppercase tracking-widest text-mist font-sans">Jan 2025 – Jun 2025</span>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-mist/80">
                    Developed machine learning models (XGBoost, Random Forests) for spatial-temporal environmental and air-quality prediction. Conducted multi-variate statistical analysis on real-world sensor data.
                  </p>
                </div>
              </div>
            </section>

            <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

            {/* 3. PROFESSIONAL EXPERIENCE */}
            <section>
              <h2 className="mb-6 flex items-center gap-3 font-serif text-xl uppercase tracking-widest text-off-white">
                <Briefcase size={18} className="text-gold" />
                Professional Experience
              </h2>
              <div className="flex flex-col gap-8">
                <div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <h3 className="font-serif text-lg text-off-white">SmartBytes · Backend Engineer</h3>
                    <span className="text-xs uppercase tracking-widest text-mist/85 font-sans">Jan 2026 – Mar 2026</span>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-mist/80">
                    Engineered robust RESTful backend microservices using FastAPI, Go, PostgreSQL, pgvector, and MongoDB.
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <h3 className="font-serif text-lg text-off-white">Vinayak Study Centre · Computer Science Instructor</h3>
                    <span className="text-xs uppercase tracking-widest text-mist/85 font-sans">Jul 2022 – Jul 2023</span>
                  </div>
                  <p className="mt-2 text-sm leading-7 text-mist/80">
                    Instructed students in computer science principles, data structures, and foundational programming.
                  </p>
                </div>
              </div>
            </section>

            <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

            {/* 4. SELECTED PROJECTS */}
            <section>
              <h2 className="mb-6 flex items-center gap-3 font-serif text-xl uppercase tracking-widest text-off-white">
                <FolderGit2 size={18} className="text-gold" />
                Selected Projects
              </h2>
              <div className="grid gap-6 sm:grid-cols-3">
                <div className="border border-parchment/12 bg-ink-black/40 p-5 rounded-sm">
                  <h3 className="font-serif text-base uppercase text-off-white mb-2">Evo2 Benchmarking</h3>
                  <p className="text-xs leading-5 text-parchment/85">Genomic foundation model evaluation pipeline on DGX HPC cluster.</p>
                </div>
                <div className="border border-parchment/12 bg-ink-black/40 p-5 rounded-sm">
                  <h3 className="font-serif text-base uppercase text-off-white mb-2">AirWare</h3>
                  <p className="text-xs leading-5 text-parchment/85">Real-time air quality monitoring and environmental ML system.</p>
                </div>
                <div className="border border-parchment/12 bg-ink-black/40 p-5 rounded-sm">
                  <h3 className="font-serif text-base uppercase text-off-white mb-2">InfraScan AI</h3>
                  <p className="text-xs leading-5 text-parchment/85">Structural damage detection using PyTorch, OpenCV & CODEBRIM.</p>
                </div>
              </div>
            </section>

            <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

            {/* 5. TECHNICAL SKILLS */}
            <section>
              <h2 className="mb-6 flex items-center gap-3 font-serif text-xl uppercase tracking-widest text-off-white">
                <Code2 size={18} className="text-gold" />
                Technical Skills
              </h2>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-crimson mb-2">Machine Learning & Scientific AI</h4>
                  <p className="text-sm text-mist/80 leading-6">Python, PyTorch, TensorFlow, Scikit-learn, XGBoost, LightGBM, Genomic Foundation Models</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-crimson mb-2">Computer Vision & Systems</h4>
                  <p className="text-sm text-mist/80 leading-6">OpenCV, Image Classification, Segmentation, CUDA, SLURM, PBS, DGX HPC, Linux</p>
                </div>
                <div className="sm:col-span-2">
                  <h4 className="text-xs uppercase tracking-widest text-crimson mb-2">Software Engineering</h4>
                  <p className="text-sm text-mist/80 leading-6">FastAPI, React, Next.js, Go, SQL, MongoDB, PostgreSQL, pgvector</p>
                </div>
              </div>
            </section>

            <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

            {/* 6. EDUCATION */}
            <section>
              <h2 className="mb-6 flex items-center gap-3 font-serif text-xl uppercase tracking-widest text-off-white">
                <GraduationCap size={18} className="text-gold" />
                Education
              </h2>
              <div className="flex flex-col gap-6">
                <div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <h3 className="font-serif text-lg text-off-white">M.Sc. in Artificial Intelligence</h3>
                    <span className="text-xs uppercase tracking-widest text-gold font-sans">2023 – 2025</span>
                  </div>
                  <p className="text-xs text-mist/85 uppercase tracking-wider mt-0.5">Central University of South Bihar</p>
                </div>
                <div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <h3 className="font-serif text-lg text-off-white">Bachelor of Computer Applications (BCA)</h3>
                    <span className="text-xs uppercase tracking-widest text-mist/85 font-sans">2020 – 2023</span>
                  </div>
                  <p className="text-xs text-mist/85 uppercase tracking-wider mt-0.5">Arcade Business College</p>
                </div>
              </div>
            </section>

            <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

            {/* 7. RESEARCH INTERESTS */}
            <section>
              <h2 className="mb-4 flex items-center gap-3 font-serif text-xl uppercase tracking-widest text-off-white">
                <BookOpen size={18} className="text-gold" />
                Research Interests
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {[
                  "Foundation Models & LLMs",
                  "Genomics & Computational Biology",
                  "Computer Vision",
                  "HPC & Distributed Training",
                  "Applied Machine Learning",
                  "Scientific Computing",
                ].map((interest) => (
                  <span key={interest} className="inline-flex items-center gap-2 border border-parchment/14 bg-parchment/6 px-3.5 py-1.5 text-xs text-parchment/84">
                    <Sparkles size={13} className="text-gold/80" aria-hidden="true" />
                    {interest}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>

          {/* Section to Section Navigation */}
          <footer className="mt-20 flex justify-between items-center text-xs tracking-widest font-mono border-t border-parchment/10 pt-10">
            <Link
              href="/contact"
              className="group flex items-center gap-2 text-mist hover:text-white transition-colors focus:ring-2 focus:ring-gold px-2 py-1 rounded-sm"
            >
              <ArrowLeft size={12} className="transition-transform group-hover:-translate-x-1" />
              THE MESSENGER
            </Link>
            <Link
              href="/"
              className="group flex items-center gap-2 text-mist hover:text-white transition-colors focus:ring-2 focus:ring-gold px-2 py-1 rounded-sm"
            >
              START OVER (THE FIELDS)
              <ArrowRight size={12} className="transition-transform group-hover:translate-x-1" />
            </Link>
        </footer>

      </div>
      </CinematicBackground>
    </div>
  );
}
