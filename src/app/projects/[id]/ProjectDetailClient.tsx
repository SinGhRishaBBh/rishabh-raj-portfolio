"use client";

import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, GitFork, FlaskConical, HelpCircle, Code, Cpu, Award, Sparkles } from "lucide-react";
import { projectsData } from "@/content/projects";
import { projectExplainers } from "@/content/projectExplainers";
import { InteractiveExplainer } from "@/components/projects/InteractiveExplainer";
import { CinematicBackground } from "@/components/ui/CinematicBackground";

interface ProjectDetailClientProps {
  id: string;
}

export default function ProjectDetailClient({ id }: ProjectDetailClientProps) {
  const project = projectsData.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  // Find neighbors for bottom nav
  const index = projectsData.findIndex((p) => p.id === id);
  const prevProject = index > 0 ? projectsData[index - 1] : null;
  const nextProject = index < projectsData.length - 1 ? projectsData[index + 1] : null;

  return (
    <div className="relative min-h-screen bg-ink-black text-foreground selection:bg-gold selection:text-ink-black">
      <CinematicBackground
        image={project.previewImage}
        overlayIntensity="heavy"
        positionDesktop="object-center"
        positionMobile="object-center"
      >
        <div className="relative z-10 mx-auto w-full max-w-4xl px-5 pb-32 pt-36 sm:px-8 md:px-12 lg:pt-44">
          <div className="mb-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 border border-parchment/20 bg-ink-black/60 px-4 py-2 text-xs font-mono uppercase tracking-[0.2em] text-mist backdrop-blur-sm transition-colors hover:border-gold hover:text-white hover:bg-parchment/10 focus:outline-none focus:ring-2 focus:ring-gold rounded-sm"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>BACK TO THE LABORATORY</span>
            </Link>
          </div>

          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-mono tracking-widest text-mist/60">
            <Link href="/" className="hover:text-gold transition-colors focus:ring-2 focus:ring-gold rounded-xs px-1">HOME</Link>
            <span>/</span>
            <Link href="/projects" className="hover:text-gold transition-colors focus:ring-2 focus:ring-gold rounded-xs px-1">PROJECTS</Link>
            <span>/</span>
            <span className="text-gold">{project.name.toUpperCase()}</span>
          </nav>

          {/* Header */}
          <header className="mb-10">
            <p className="mb-2 text-xs font-light uppercase tracking-[0.32em] text-crimson">
              {project.quest} · {project.focus.toUpperCase()}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl uppercase tracking-[0.08em] text-off-white leading-tight">
              {project.name}
            </h1>
            <p className="mt-3 text-sm tracking-wide text-parchment/70 font-light">
              {project.tagline}
            </p>
          </header>

          {/* Action Links */}
          <div className="flex flex-wrap gap-4 mb-12">
            {projectExplainers[project.id] && (
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2.5 border border-gold bg-gold/15 px-5 py-2.5 text-xs uppercase tracking-wider text-gold hover:bg-gold hover:text-ink-black transition-colors focus:ring-2 focus:ring-gold"
              >
                <Sparkles size={14} />
                Explore How It Works
              </a>
            )}
            {project.projectUrl && (
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-gold bg-gold/10 px-5 py-2.5 text-xs uppercase tracking-wider text-gold hover:bg-gold/20 transition-colors focus:ring-2 focus:ring-gold"
              >
                <ExternalLink size={14} />
                Live Demo
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-parchment/20 bg-parchment/5 px-5 py-2.5 text-xs uppercase tracking-wider text-parchment/80 hover:bg-parchment/10 transition-colors focus:ring-2 focus:ring-gold"
              >
                <GitFork size={14} />
                Repository
              </a>
            )}
          </div>

          <hr className="border-parchment/10 mb-12" />

          {/* Project Detailed Sections */}
          <div className="space-y-12">
            {/* Description */}
            <section aria-labelledby="desc-sec" className="space-y-4">
              <div className="flex items-center gap-3 text-gold">
                <FlaskConical size={18} />
                <h2 id="desc-sec" className="text-xs uppercase tracking-[0.24em] font-mono">Overview</h2>
              </div>
              <p className="text-base leading-8 text-mist/80 font-light">{project.longDescription}</p>
            </section>

            {/* Problem */}
            <section aria-labelledby="problem-sec" className="space-y-4">
              <div className="flex items-center gap-3 text-crimson">
                <HelpCircle size={18} />
                <h2 id="problem-sec" className="text-xs uppercase tracking-[0.24em] font-mono">The Problem</h2>
              </div>
              <p className="text-base leading-8 text-mist/80 font-light">{project.problem}</p>
            </section>

            {/* Architecture */}
            <section aria-labelledby="arch-sec" className="space-y-4">
              <div className="flex items-center gap-3 text-gold">
                <Cpu size={18} />
                <h2 id="arch-sec" className="text-xs uppercase tracking-[0.24em] font-mono">Architecture & Pipeline</h2>
              </div>
              <p className="text-base leading-8 text-mist/80 font-light">{project.architecture}</p>
            </section>

            {/* Technology */}
            <section aria-labelledby="tech-sec" className="space-y-4">
              <div className="flex items-center gap-3 text-gold">
                <Code size={18} />
                <h2 id="tech-sec" className="text-xs uppercase tracking-[0.24em] font-mono">Technologies</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 border border-parchment/12 bg-parchment/5 px-3 py-1.5 text-xs text-parchment/80"
                  >
                    <span className="h-1 w-1 shrink-0 rotate-45 bg-gold/60" />
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            {/* Results */}
            <section aria-labelledby="results-sec" className="space-y-4">
              <div className="flex items-center gap-3 text-gold">
                <Award size={18} />
                <h2 id="results-sec" className="text-xs uppercase tracking-[0.24em] font-mono">Results & Performance</h2>
              </div>
              <p className="text-base leading-8 text-mist/80 font-light">{project.results}</p>
            </section>

            {/* My Contribution */}
            <section aria-labelledby="contribution-sec" className="space-y-4">
              <div className="flex items-center gap-3 text-gold">
                <Cpu size={18} />
                <h2 id="contribution-sec" className="text-xs uppercase tracking-[0.24em] font-mono">My Contribution</h2>
              </div>
              <p className="text-base leading-8 text-mist/80 font-light">{project.contribution}</p>
            </section>

            {projectExplainers[project.id] && (
              <>
                <hr className="border-parchment/10" />
                <InteractiveExplainer projectId={project.id} />
              </>
            )}
          </div>

          <hr className="border-parchment/10 my-16" />

          {/* Bottom Neighbor Navigation */}
          <nav aria-label="Project Navigation" className="flex items-center justify-between gap-6">
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.id}`}
                className="group flex flex-col items-start gap-1 text-left focus:ring-2 focus:ring-gold p-2"
              >
                <span className="text-[10px] uppercase tracking-widest text-mist/40 flex items-center gap-1">
                  <ArrowLeft size={10} /> PREVIOUS
                </span>
                <span className="text-sm font-serif uppercase tracking-wider text-mist group-hover:text-gold transition-colors">
                  {prevProject.name}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextProject ? (
              <Link
                href={`/projects/${nextProject.id}`}
                className="group flex flex-col items-end gap-1 text-right focus:ring-2 focus:ring-gold p-2"
              >
                <span className="text-[10px] uppercase tracking-widest text-mist/40 flex items-center gap-1">
                  NEXT <ArrowRight size={10} />
                </span>
                <span className="text-sm font-serif uppercase tracking-wider text-mist group-hover:text-gold transition-colors">
                  {nextProject.name}
                </span>
              </Link>
            ) : (
              <div />
            )}
          </nav>

        </div>
      </CinematicBackground>
    </div>
  );
}
