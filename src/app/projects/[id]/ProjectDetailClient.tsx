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
        <div className="relative z-10 mx-auto w-full max-w-4xl px-5 pb-28 pt-32 sm:px-8 md:px-12 lg:pt-36">
          <div className="mb-6">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-md border border-parchment/16 bg-[#141518]/85 px-3.5 py-2 text-xs font-medium tracking-wide text-[#d4cfc6] transition-colors hover:border-gold/55 hover:text-off-white hover:bg-[#1a1b1f] focus:outline-none focus:ring-2 focus:ring-gold"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>BACK TO THE LABORATORY</span>
            </Link>
          </div>

          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-mist/85">
            <Link href="/" className="hover:text-gold transition-colors focus:ring-2 focus:ring-gold rounded-xs px-1">Home</Link>
            <span className="text-mist/50">/</span>
            <Link href="/projects" className="hover:text-gold transition-colors focus:ring-2 focus:ring-gold rounded-xs px-1">Projects</Link>
            <span className="text-mist/50">/</span>
            <span className="text-gold">{project.name}</span>
          </nav>

          {/* Header */}
          <header className="mb-8 max-w-3xl">
            <p className="mb-2 text-xs font-medium tracking-wide text-gold/90">
              {project.quest} · {project.focus === "applied-ml" ? "Applied ML" : project.focus === "research" ? "Research" : "Engineering"}
            </p>
            <h1 className="font-sans text-3xl sm:text-4xl font-semibold tracking-tight text-off-white leading-tight">
              {project.name}
            </h1>
            <p className="mt-2.5 text-base leading-relaxed text-[#d0cbc2] font-normal">
              {project.tagline}
            </p>
          </header>

          {/* Action Links */}
          <div className="flex flex-wrap gap-3 mb-10">
            {projectExplainers[project.id] && (
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-md border border-gold/60 bg-gold/15 px-4 py-2.5 text-xs font-medium tracking-wide text-gold hover:bg-gold hover:text-ink-black transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
              >
                <Sparkles size={14} aria-hidden="true" />
                Explore How It Works
              </a>
            )}
            {project.projectUrl && (
              <a
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-gold/50 bg-gold/10 px-4 py-2.5 text-xs font-medium tracking-wide text-gold hover:bg-gold/20 transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
              >
                <ExternalLink size={14} aria-hidden="true" />
                Live Demo
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-parchment/18 bg-[#151619]/85 px-4 py-2.5 text-xs font-medium tracking-wide text-[#ded9d0] hover:border-parchment/35 hover:text-off-white transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
              >
                <GitFork size={14} aria-hidden="true" />
                Repository
              </a>
            )}
          </div>

          <hr className="border-parchment/12 mb-10" />

          {/* Project Detailed Sections */}
          <div className="space-y-9">
            {/* Description */}
            <section aria-labelledby="desc-sec" className="max-w-3xl space-y-2.5">
              <div className="flex items-center gap-2.5">
                <FlaskConical size={16} className="text-gold/90 shrink-0" aria-hidden="true" />
                <h2 id="desc-sec" className="text-sm font-semibold tracking-wide text-off-white">Overview</h2>
              </div>
              <p className="text-[15px] sm:text-base leading-7 text-[#d2cdc4]">{project.longDescription}</p>
            </section>

            {/* Problem */}
            <section aria-labelledby="problem-sec" className="max-w-3xl space-y-2.5">
              <div className="flex items-center gap-2.5">
                <HelpCircle size={16} className="text-gold/90 shrink-0" aria-hidden="true" />
                <h2 id="problem-sec" className="text-sm font-semibold tracking-wide text-off-white">The Problem</h2>
              </div>
              <p className="text-[15px] sm:text-base leading-7 text-[#d2cdc4]">{project.problem}</p>
            </section>

            {/* Architecture */}
            <section aria-labelledby="arch-sec" className="max-w-3xl space-y-2.5">
              <div className="flex items-center gap-2.5">
                <Cpu size={16} className="text-gold/90 shrink-0" aria-hidden="true" />
                <h2 id="arch-sec" className="text-sm font-semibold tracking-wide text-off-white">Architecture &amp; Pipeline</h2>
              </div>
              <p className="text-[15px] sm:text-base leading-7 text-[#d2cdc4]">{project.architecture}</p>
            </section>

            {/* Technology */}
            <section aria-labelledby="tech-sec" className="max-w-3xl space-y-3">
              <div className="flex items-center gap-2.5">
                <Code size={16} className="text-gold/90 shrink-0" aria-hidden="true" />
                <h2 id="tech-sec" className="text-sm font-semibold tracking-wide text-off-white">Technologies</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center rounded-md border border-parchment/14 bg-[#16171a]/90 px-3 py-1.5 text-xs font-medium text-[#ded9d0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            {/* Results */}
            <section aria-labelledby="results-sec" className="max-w-3xl space-y-2.5">
              <div className="flex items-center gap-2.5">
                <Award size={16} className="text-gold/90 shrink-0" aria-hidden="true" />
                <h2 id="results-sec" className="text-sm font-semibold tracking-wide text-off-white">Results &amp; Performance</h2>
              </div>
              <p className="text-[15px] sm:text-base leading-7 text-[#d2cdc4]">{project.results}</p>
            </section>

            {/* My Contribution */}
            <section aria-labelledby="contribution-sec" className="max-w-3xl space-y-2.5">
              <div className="flex items-center gap-2.5">
                <Cpu size={16} className="text-gold/90 shrink-0" aria-hidden="true" />
                <h2 id="contribution-sec" className="text-sm font-semibold tracking-wide text-off-white">My Contribution</h2>
              </div>
              <p className="text-[15px] sm:text-base leading-7 text-[#d2cdc4]">{project.contribution}</p>
            </section>

            {projectExplainers[project.id] && (
              <>
                <hr className="border-parchment/12" />
                <InteractiveExplainer projectId={project.id} />
              </>
            )}
          </div>

          <hr className="border-parchment/12 my-12" />

          {/* Bottom Neighbor Navigation */}
          <nav aria-label="Project Navigation" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.id}`}
                className="group flex flex-col items-start gap-1 rounded-md border border-parchment/12 bg-[#131416]/75 px-4 py-3 text-left transition-colors hover:border-gold/45 focus:outline-none focus:ring-2 focus:ring-gold"
              >
                <span className="text-[11px] font-medium text-mist/80 flex items-center gap-1.5">
                  <ArrowLeft size={12} aria-hidden="true" /> Previous project
                </span>
                <span className="text-sm font-medium text-off-white group-hover:text-gold transition-colors">
                  {prevProject.name}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextProject ? (
              <Link
                href={`/projects/${nextProject.id}`}
                className="group flex flex-col items-end gap-1 rounded-md border border-parchment/12 bg-[#131416]/75 px-4 py-3 text-right transition-colors hover:border-gold/45 focus:outline-none focus:ring-2 focus:ring-gold"
              >
                <span className="text-[11px] font-medium text-mist/80 flex items-center gap-1.5">
                  Next project <ArrowRight size={12} aria-hidden="true" />
                </span>
                <span className="text-sm font-medium text-off-white group-hover:text-gold transition-colors">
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
