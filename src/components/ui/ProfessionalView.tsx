"use client";

import React from "react";
import Link from "next/link";
import { useUI } from "@/context/UIContext";
import {
  Download,
  GitFork,
  Globe,
  Mail,
  Briefcase,
  Code2,
  FolderGit2,
  Film,
  User,
  FlaskConical,
} from "lucide-react";
import clsx from "clsx";

export function ProfessionalView() {
  const { mode, setMode } = useUI();

  if (mode !== "professional") return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#fafafa] text-slate-900 font-sans selection:bg-rose-800 selection:text-white">
      {/* ── Top Fixed Navigation Bar ── */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md px-6 py-4 shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-rose-800" aria-hidden="true" />
            <div>
              <h1 className="font-serif text-lg font-bold tracking-tight text-slate-900 uppercase">
                Rishabh Raj
              </h1>
              <p className="text-xs text-slate-500 font-medium">AI Researcher & Software Engineer</p>
            </div>
          </div>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold tracking-wider text-slate-600 uppercase">
            <a href="#about" className="hover:text-rose-800 transition-colors">About</a>
            <a href="#experience" className="hover:text-rose-800 transition-colors">Experience</a>
            <a href="#projects" className="hover:text-rose-800 transition-colors">Projects</a>
            <a href="#research" className="hover:text-rose-800 transition-colors">Research</a>
            <a href="#skills" className="hover:text-rose-800 transition-colors">Skills</a>
            <a href="#resume" className="hover:text-rose-800 transition-colors">Resume</a>
            <a href="#contact" className="hover:text-rose-800 transition-colors">Contact</a>
          </nav>

          {/* Action & Mode Switcher */}
          <div className="flex items-center gap-3">
            <Link
              href="/resume.pdf"
              target="_blank"
              download
              className="inline-flex items-center gap-2 border border-rose-800 bg-rose-800 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition hover:bg-rose-900"
            >
              <Download size={14} />
              Download Resume
            </Link>

            <button
              onClick={() => setMode("cinematic")}
              className="inline-flex items-center gap-2 border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-slate-700 shadow-sm transition hover:border-slate-400 hover:text-slate-900"
              title="Switch to Cinematic Mode"
            >
              <Film size={14} className="text-rose-800" />
              Cinematic Mode
            </button>
          </div>
        </div>
      </header>

      {/* ── Main Container ── */}
      <main className="mx-auto max-w-6xl px-6 py-10 space-y-16">
        
        {/* ── HERO SUMMARY ── */}
        <section className="border-b border-slate-200 pb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <span className="inline-block px-2.5 py-1 text-xs font-bold uppercase tracking-widest text-rose-800 bg-rose-50 border border-rose-200 rounded-sm">
                Recruiter & Technical Overview
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                Rishabh Raj
              </h2>
              <p className="text-sm uppercase tracking-widest font-semibold text-rose-800">
                AI Researcher · Machine Learning · Deep Learning · Computer Vision · Scientific AI
              </p>
              <p className="text-base leading-7 text-slate-600">
                Building intelligent systems at the intersection of machine learning, scientific computing, and real-world engineering. Extensive research experience with genomic foundation models (Evo2, AlphaGenome), HPC GPU infrastructure, variant-effect prediction, and full-stack software development.
              </p>
            </div>

            <div className="flex flex-wrap md:flex-col gap-3 shrink-0">
              <a
                href="mailto:rishabh079singh@gmail.com"
                className="inline-flex items-center gap-2 border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-sm hover:border-slate-300 hover:text-slate-900"
              >
                <Mail size={15} className="text-rose-800" /> Email Direct
              </a>
              <a
                href="https://www.linkedin.com/in/rishabh-raj-767b13212/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-sm hover:border-slate-300 hover:text-slate-900"
              >
                <Globe size={15} className="text-rose-800" /> LinkedIn
              </a>
              <a
                href="https://github.com/SinGhRishaBBh"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-sm hover:border-slate-300 hover:text-slate-900"
              >
                <GitFork size={15} className="text-rose-800" /> GitHub
              </a>
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" className="space-y-6 scroll-mt-24">
          <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
            <User size={20} className="text-rose-800" />
            <h3 className="text-xl font-bold uppercase tracking-wider text-slate-900">About & Education</h3>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border border-slate-200 bg-white p-6 shadow-sm space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-rose-800">Profile Summary</h4>
              <p className="text-sm leading-6 text-slate-600">
                AI Researcher specializing in Machine Learning, Computer Vision, Deep Learning, and Scientific AI. Graduate student in AI with institutional research associate experience at premier CSIR research labs in India.
              </p>
              <div className="pt-2">
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2">Research Focus</h5>
                <ul className="grid grid-cols-2 gap-1.5 text-xs font-medium text-slate-600">
                  <li>• Foundation Models & LLMs</li>
                  <li>• Genomics & Computational Bio</li>
                  <li>• Computer Vision & Detection</li>
                  <li>• HPC & Multi-GPU Computing</li>
                </ul>
              </div>
            </div>

            <div className="border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-rose-800">Education</h4>
              
              <div className="space-y-1 border-l-2 border-rose-800 pl-4">
                <div className="flex justify-between items-baseline">
                  <h5 className="font-bold text-sm text-slate-900">M.Sc. in Artificial Intelligence</h5>
                  <span className="text-xs font-semibold text-rose-800">2023 – 2025</span>
                </div>
                <p className="text-xs text-slate-500 font-medium">Central University of South Bihar</p>
              </div>

              <div className="space-y-1 border-l-2 border-slate-300 pl-4">
                <div className="flex justify-between items-baseline">
                  <h5 className="font-bold text-sm text-slate-900">Bachelor of Computer Applications (BCA)</h5>
                  <span className="text-xs text-slate-500 font-semibold">2020 – 2023</span>
                </div>
                <p className="text-xs text-slate-500 font-medium">Arcade Business College</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── EXPERIENCE ── */}
        <section id="experience" className="space-y-6 scroll-mt-24">
          <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
            <Briefcase size={20} className="text-rose-800" />
            <h3 className="text-xl font-bold uppercase tracking-wider text-slate-900">Professional Experience</h3>
          </div>

          <div className="space-y-4">
            {/* CSIR IGIB */}
            <div className="border border-rose-200 bg-rose-50/40 p-6 shadow-sm space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-rose-800">Featured Research</span>
                  <h4 className="text-lg font-bold text-slate-900">CSIR–IGIB · Project Associate-I</h4>
                </div>
                <span className="text-xs font-bold text-rose-800">Mar 2026 – Jun 2026 · New Delhi</span>
              </div>
              <p className="text-sm text-slate-700 leading-6">
                Genomic AI research using Evo2 & AlphaGenome foundation models for variant-effect prediction. Executed multi-GPU inference pipelines on NVIDIA DGX HPC cluster via CUDA, SLURM, and PBS.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {["Evo2", "AlphaGenome", "PyTorch", "CUDA", "SLURM", "PBS", "DGX HPC", "Genomics"].map((tag) => (
                  <span key={tag} className="border border-rose-300 bg-white px-2.5 py-0.5 text-xs font-semibold text-rose-900">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* CSIR CRRI */}
            <div className="border border-slate-200 bg-white p-6 shadow-sm space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h4 className="text-base font-bold text-slate-900">CSIR–CRRI · Research Intern — AI & Environmental Modelling</h4>
                <span className="text-xs font-medium text-slate-500">Jan 2025 – Jun 2025 · New Delhi</span>
              </div>
              <p className="text-sm text-slate-600 leading-6">
                Developed machine learning models for real-time air quality prediction (AirWare) and environmental sensor data processing. Authored research manuscript submitted for journal publication.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {["Python", "Scikit-learn", "FastAPI", "PostgreSQL", "Pandas", "Statistical Analysis"].map((tag) => (
                  <span key={tag} className="border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* SmartBytes & Vinayak */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="border border-slate-200 bg-white p-5 shadow-sm space-y-2">
                <div className="flex justify-between items-baseline">
                  <h4 className="font-bold text-sm text-slate-900">SmartBytes · Backend Engineer</h4>
                  <span className="text-xs font-medium text-slate-500">Jan 2026 – Mar 2026</span>
                </div>
                <p className="text-xs text-slate-600 leading-5">
                  Engineered RESTful backend microservices using FastAPI, Go, PostgreSQL, pgvector, and MongoDB.
                </p>
              </div>

              <div className="border border-slate-200 bg-white p-5 shadow-sm space-y-2">
                <div className="flex justify-between items-baseline">
                  <h4 className="font-bold text-sm text-slate-900">Vinayak Study Centre · Instructor</h4>
                  <span className="text-xs font-medium text-slate-500">Jul 2022 – Jul 2023</span>
                </div>
                <p className="text-xs text-slate-600 leading-5">
                  Instructed students in computer science fundamentals, data structures, and programming.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── PROJECTS ── */}
        <section id="projects" className="space-y-6 scroll-mt-24">
          <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
            <FolderGit2 size={20} className="text-rose-800" />
            <h3 className="text-xl font-bold uppercase tracking-wider text-slate-900">Selected Projects</h3>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Project 1 */}
            <div className="border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-rose-800">Quest 01 · Research</span>
                <h4 className="text-base font-bold text-slate-900">Evo2 Benchmarking Pipeline</h4>
                <p className="text-xs text-slate-500 font-medium">Decoding the Code of Life</p>
                <p className="text-xs text-slate-600 leading-5">
                  Genomic foundation model evaluation pipeline on NVIDIA DGX HPC infrastructure for variant-effect prediction.
                </p>
              </div>
              <div className="flex flex-wrap gap-1">
                {["Evo2", "PyTorch", "CUDA", "SLURM", "DGX"].map((t) => (
                  <span key={t} className="bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">{t}</span>
                ))}
              </div>
            </div>

            {/* Project 2 */}
            <div className="border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-rose-800">Quest 02 · Applied ML</span>
                <h4 className="text-base font-bold text-slate-900">AirWare</h4>
                <p className="text-xs text-slate-500 font-medium">The Breath of the City</p>
                <p className="text-xs text-slate-600 leading-5">
                  Real-time air quality monitoring system with ML-based AQI forecasting & environmental reporting dashboard.
                </p>
              </div>
              <div className="flex flex-wrap gap-1">
                {["Python", "FastAPI", "Scikit-learn", "PostgreSQL", "React"].map((t) => (
                  <span key={t} className="bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">{t}</span>
                ))}
              </div>
            </div>

            {/* Project 3 */}
            <div className="border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-rose-800">Quest 03 · Vision</span>
                <h4 className="text-base font-bold text-slate-900">InfraScan AI</h4>
                <p className="text-xs text-slate-500 font-medium">The Structures We Trust</p>
                <p className="text-xs text-slate-600 leading-5">
                  Structural damage detection pipeline using OpenCV & PyTorch, classifying CODEBRIM defect categories.
                </p>
              </div>
              <div className="flex flex-wrap gap-1">
                {["PyTorch", "OpenCV", "Deep Learning", "CODEBRIM"].map((t) => (
                  <span key={t} className="bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">{t}</span>
                ))}
              </div>
            </div>

            {/* Project 4 */}
            <div className="border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-rose-800">Quest 04 · Applied ML</span>
                <h4 className="text-base font-bold text-slate-900">MediAI</h4>
                <p className="text-xs text-slate-500 font-medium">Multilingual Clinical Lab Explainer</p>
                <p className="text-xs text-slate-600 leading-5">
                  Multilingual clinical lab explainer and triage app (English, Hindi, Hinglish). Informational only and not clinically validated.
                </p>
              </div>
              <div className="flex flex-wrap gap-1">
                {["MedGemma", "LiteRT-LM", "Python", "Gradio", "React Native", "Expo"].map((t) => (
                  <span key={t} className="bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">{t}</span>
                ))}
              </div>
            </div>

            {/* Project 5 */}
            <div className="border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-rose-800">Quest 05 · In Development</span>
                <h4 className="text-base font-bold text-slate-900">Graph Memory</h4>
                <p className="text-xs text-slate-500 font-medium">Cross-Platform AI Memory</p>
                <p className="text-xs text-slate-600 leading-5">
                  Cross-platform AI memory system using a knowledge graph. Currently in development.
                </p>
              </div>
              <div className="flex flex-wrap gap-1">
                {["Python", "KuzuDB", "LiquidAI LFM2-1.2B", "In development"].map((t) => (
                  <span key={t} className="bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-700">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── RESEARCH ── */}
        <section id="research" className="space-y-6 scroll-mt-24">
          <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
            <FlaskConical size={20} className="text-rose-800" />
            <h3 className="text-xl font-bold uppercase tracking-wider text-slate-900">Research Archive</h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Evo2 Variant Benchmarking", area: "Foundation Models", status: "Completed", detail: "Zero-shot LLR scores vs. ClinVar pathogenic/benign variants." },
              { title: "AlphaGenome Analysis", area: "Genomics", status: "Completed", detail: "Regulatory element impact predictions across gene expression tracks." },
              { title: "AirWare Technical Review", area: "Environmental AI", status: "Submitted", detail: "AQI prediction manuscript submitted for journal publication (CSIR–CRRI)." },
              { title: "Bridge Damage Detection", area: "Computer Vision", status: "Completed", detail: "Multi-label damage classification and region segmentation." },
              { title: "Genomic DGX Inference", area: "HPC Computing", status: "Completed", detail: "Multi-GPU SLURM/PBS pipeline for high-throughput genomic inference." },
              { title: "Model Eval Framework", area: "Benchmarking", status: "Completed", detail: "Standardized evaluation metrics (AUC-ROC, PR curves) for genomic models." },
            ].map((r) => (
              <div key={r.title} className="border border-slate-200 bg-white p-4 shadow-sm space-y-2">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-800">{r.area}</span>
                  <span className={clsx(
                    "text-[9px] font-bold uppercase px-2 py-0.5 rounded-xs",
                    r.status === "Submitted" ? "bg-amber-100 text-amber-900" :
                    r.status === "Completed" ? "bg-emerald-100 text-emerald-900" :
                    "bg-rose-100 text-rose-900"
                  )}>
                    {r.status}
                  </span>
                </div>
                <h4 className="font-bold text-sm text-slate-900">{r.title}</h4>
                <p className="text-xs text-slate-600 leading-4">{r.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section id="skills" className="space-y-6 scroll-mt-24">
          <div className="flex items-center gap-3 border-b border-slate-200 pb-3">
            <Code2 size={20} className="text-rose-800" />
            <h3 className="text-xl font-bold uppercase tracking-wider text-slate-900">Technical Skills</h3>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="border border-slate-200 bg-white p-5 shadow-sm space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-rose-800">Machine Learning & Scientific AI</h4>
              <div className="flex flex-wrap gap-1.5">
                {["Python", "PyTorch", "TensorFlow", "Scikit-learn", "XGBoost", "LightGBM", "Foundation Models", "Genomics AI", "Statistical Analysis"].map((s) => (
                  <span key={s} className="border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800">{s}</span>
                ))}
              </div>
            </div>

            <div className="border border-slate-200 bg-white p-5 shadow-sm space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-rose-800">Computer Vision & Systems</h4>
              <div className="flex flex-wrap gap-1.5">
                {["OpenCV", "Image Classification", "Segmentation", "CUDA", "SLURM", "PBS", "DGX HPC", "Linux", "Multi-GPU Systems"].map((s) => (
                  <span key={s} className="border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800">{s}</span>
                ))}
              </div>
            </div>

            <div className="md:col-span-2 border border-slate-200 bg-white p-5 shadow-sm space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-rose-800">Software Engineering</h4>
              <div className="flex flex-wrap gap-1.5">
                {["FastAPI", "React", "Next.js", "Go", "SQL", "MongoDB", "PostgreSQL", "pgvector", "RESTful APIs"].map((s) => (
                  <span key={s} className="border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800">{s}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── RESUME & CONTACT ── */}
        <section id="resume" className="space-y-6 scroll-mt-24">
          <div className="border border-rose-200 bg-rose-50/60 p-8 text-center space-y-4">
            <h3 className="text-2xl font-extrabold text-slate-900">Curriculum Vitae</h3>
            <p className="text-sm text-slate-600 max-w-xl mx-auto">
              Download my PDF resume with work experience, education, projects and technical skills.
            </p>
            <div>
              <Link
                href="/resume.pdf"
                target="_blank"
                download
                className="inline-flex items-center gap-2 border border-rose-800 bg-rose-800 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow transition hover:bg-rose-900"
              >
                <Download size={16} /> Download Official Resume (PDF)
              </Link>
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-slate-200 pt-12 pb-8 text-center space-y-4">
          <h3 className="text-xl font-bold uppercase tracking-wider text-slate-900">Get in Touch</h3>
          <p className="text-sm text-slate-600">Rishabh Raj · AI Researcher | Machine Learning | Deep Learning | Computer Vision | Scientific AI</p>
          <p className="text-xs text-slate-500 font-medium">New Delhi, India</p>
          <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold text-rose-800 uppercase tracking-wider pt-2">
            <a href="tel:+917903065439" className="hover:underline focus:outline-none focus:ring-2 focus:ring-rose-800 p-1" aria-label="Call Rishabh Raj at +91 7903065439">+91 7903065439</a>
            <a href="mailto:rishabh079singh@gmail.com" className="hover:underline focus:outline-none focus:ring-2 focus:ring-rose-800 p-1" aria-label="Send email to rishabh079singh@gmail.com">rishabh079singh@gmail.com</a>
            <a href="https://www.linkedin.com/in/rishabh-raj-767b13212/" target="_blank" rel="noopener noreferrer" className="hover:underline focus:outline-none focus:ring-2 focus:ring-rose-800 p-1" aria-label="Visit Rishabh Raj's LinkedIn profile">LinkedIn</a>
            <a href="https://github.com/SinGhRishaBBh" target="_blank" rel="noopener noreferrer" className="hover:underline focus:outline-none focus:ring-2 focus:ring-rose-800 p-1" aria-label="Visit Rishabh Raj's GitHub profile">GitHub</a>
          </div>
        </section>

      </main>
    </div>
  );
}
