"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, Globe, GitFork, MapPin, ArrowLeft, ArrowRight } from "lucide-react";

// ── Contact Links — Sourced directly from CV ─────────────────────────
const contactItems = [
  {
    id: "phone",
    label: "Phone",
    value: "+91 7903065439",
    href: "tel:+917903065439",
    icon: Phone,
    description: "Direct call",
    ariaLabel: "Call Rishabh Raj at +91 7903065439",
    isLink: true,
  },
  {
    id: "email",
    label: "Email",
    value: "rishabh079singh@gmail.com",
    href: "mailto:rishabh079singh@gmail.com",
    icon: Mail,
    description: "Direct email",
    ariaLabel: "Send email to rishabh079singh@gmail.com",
    isLink: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/rishabh-raj-767b13212",
    href: "https://www.linkedin.com/in/rishabh-raj-767b13212/",
    icon: Globe,
    description: "Professional network",
    ariaLabel: "Visit Rishabh Raj's LinkedIn profile",
    isLink: true,
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/SinGhRishaBBh",
    href: "https://github.com/SinGhRishaBBh",
    icon: GitFork,
    description: "Code & repositories",
    ariaLabel: "Visit Rishabh Raj's GitHub profile",
    isLink: true,
  },
  {
    id: "location",
    label: "Location",
    value: "New Delhi, India",
    icon: MapPin,
    description: "Base location",
    ariaLabel: "Location: New Delhi, India",
    isLink: false,
  },
];

export default function ContactPage() {
  return (
    <div className="relative min-h-screen bg-ink-black text-foreground">

      {/* ── Cinematic Background — Sunset Torii ── */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
      >
        {/* Try background image first; CSS scene renders beneath as fallback */}
        <Image
          src="/shrine-bg.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          onError={() => {}}
        />

        {/* ── CSS Sunset Scene (always present as atmosphere) ── */}
        {/* Sky gradient */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#0f0810_0%,#1a0c18_12%,#2d1020_24%,#5c1e2a_38%,#8b2635_52%,#c5503a_64%,#d4702a_74%,#e8943c_82%,#c5a059_88%,#0f1011_100%)]" />

        {/* Sun disc */}
        <div className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 h-24 w-24 rounded-full bg-[#e8943c] opacity-80 blur-[2px]"
          style={{ boxShadow: "0 0 60px 30px rgba(232,148,60,0.5), 0 0 120px 60px rgba(197,80,58,0.3)" }} />

        {/* Water reflection */}
        <div className="absolute bottom-0 left-0 right-0 h-[35%] bg-[linear-gradient(180deg,rgba(139,38,53,0.3)_0%,rgba(15,16,17,0.95)_100%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-[35%] opacity-30 [background-image:repeating-linear-gradient(0deg,transparent,transparent_3px,rgba(197,160,89,0.08)_3px,rgba(197,160,89,0.08)_4px)]" />

        {/* Distant mountains */}
        <svg className="absolute bottom-[30%] left-0 right-0 w-full" viewBox="0 0 1440 200" preserveAspectRatio="none" fill="none">
          <path d="M0 200L120 80L240 130L360 40L480 100L600 20L720 90L840 30L960 110L1080 50L1200 120L1320 60L1440 100V200H0Z" fill="#1a0c18" fillOpacity="0.7" />
          <path d="M0 200L180 120L360 160L540 80L720 140L900 70L1080 130L1260 90L1440 150V200H0Z" fill="#0f1011" fillOpacity="0.8" />
        </svg>

        {/* Torii Gate — SVG */}
        <svg
          className="absolute bottom-[28%] left-1/2 -translate-x-1/2"
          width="160" height="220"
          viewBox="0 0 160 220"
          fill="none"
        >
          {/* Top beam (kasagi) */}
          <rect x="-10" y="18" width="180" height="12" rx="2" fill="#1a0408" />
          {/* Second beam (nuki) */}
          <rect x="4" y="44" width="152" height="8" rx="1" fill="#1a0408" />
          {/* Left pillar */}
          <rect x="14" y="52" width="16" height="168" rx="2" fill="#1a0408" />
          {/* Right pillar */}
          <rect x="130" y="52" width="16" height="168" rx="2" fill="#1a0408" />
          {/* Kasagi upturned ends */}
          <path d="M-10 18 Q-22 10 -18 6" stroke="#1a0408" strokeWidth="6" strokeLinecap="round" />
          <path d="M170 18 Q182 10 178 6" stroke="#1a0408" strokeWidth="6" strokeLinecap="round" />

          {/* Reflection */}
          <g transform="translate(0,220) scale(1,-1)" opacity="0.18">
            <rect x="-10" y="18" width="180" height="12" rx="2" fill="#8b2635" />
            <rect x="4" y="44" width="152" height="8" rx="1" fill="#8b2635" />
            <rect x="14" y="52" width="16" height="80" rx="2" fill="#8b2635" />
            <rect x="130" y="52" width="16" height="80" rx="2" fill="#8b2635" />
          </g>
        </svg>

        {/* Stone lantern silhouette */}
        <svg className="absolute bottom-[28%] left-[28%]" width="32" height="80" viewBox="0 0 32 80" fill="none">
          <rect x="8" y="0" width="16" height="4" rx="1" fill="#1a0408" />
          <rect x="6" y="4" width="20" height="18" rx="2" fill="#1a0408" />
          <rect x="10" y="7" width="12" height="12" rx="1" fill="#c5503a" fillOpacity="0.6" />
          <rect x="4" y="22" width="24" height="6" rx="1" fill="#1a0408" />
          <rect x="12" y="28" width="8" height="30" fill="#1a0408" />
          <rect x="6" y="58" width="20" height="8" rx="1" fill="#1a0408" />
          <rect x="4" y="66" width="24" height="4" rx="1" fill="#1a0408" />
        </svg>

        {/* Crow silhouette (static) */}
        <svg className="absolute top-[18vh] left-[22vw]" width="28" height="16" viewBox="0 0 28 16" fill="none">
          <path d="M14 8 C10 2 2 1 0 4 C4 4 8 6 10 10 C10 6 12 5 14 8 Z" fill="#0f1011" />
          <path d="M14 8 C18 2 26 1 28 4 C24 4 20 6 18 10 C18 6 16 5 14 8 Z" fill="#0f1011" />
        </svg>

        {/* Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,transparent_30%,rgba(15,16,17,0.55)_70%,rgba(15,16,17,0.85)_100%)]" />
        {/* Bottom fade to black */}
        <div className="absolute bottom-0 left-0 right-0 h-[30%] bg-gradient-to-t from-ink-black to-transparent" />
      </div>

      {/* ── Content ── */}
      <div
        className="relative z-10 mx-auto flex min-h-screen w-full max-w-2xl flex-col items-center justify-center px-5 py-32 text-center sm:px-8"
      >
        {/* Section label */}
        <p className="mb-6 text-xs font-light uppercase tracking-[0.36em] text-crimson sm:text-sm">
          09 — The Messenger
        </p>

        {/* Name */}
        <h1 className="mb-3 font-serif text-[clamp(2.8rem,8vw,6rem)] uppercase leading-[0.9] tracking-[0.1em] text-off-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.8)]">
          Rishabh Raj
        </h1>

        {/* Subtitle */}
        <p className="mb-2 text-sm font-light uppercase tracking-[0.28em] text-parchment/85">
          Let&apos;s Connect
        </p>

        {/* Roles & Title from CV */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 max-w-xl text-center px-2">
          {[
            "AI Researcher",
            "Machine Learning",
            "Deep Learning",
            "Computer Vision",
            "Scientific AI",
          ].map((role, i) => (
            <React.Fragment key={role}>
              <span className="text-xs uppercase tracking-[0.2em] text-mist/85 font-medium">{role}</span>
              {i < 4 && <span className="text-mist/30" aria-hidden="true">·</span>}
            </React.Fragment>
          ))}
        </div>

        {/* Ink stroke divider */}
        <div className="mb-12 h-px w-20 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

        {/* Contact Items List */}
        <div className="flex w-full flex-col gap-3.5 max-w-md">
          {contactItems.map((item) => {
            const Icon = item.icon;
            const content = (
              <>
                <div className="flex items-center gap-4 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-parchment/15 bg-parchment/5 transition-colors duration-200 group-hover:border-gold/45 group-hover:bg-gold/10">
                    <Icon size={17} className="text-mist/85 transition-colors duration-200 group-hover:text-gold" aria-hidden="true" />
                  </div>
                  <div className="text-left min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.24em] font-medium text-crimson">{item.label}</p>
                    <p className="mt-0.5 text-sm sm:text-base font-normal text-parchment/90 transition-colors duration-200 group-hover:text-off-white truncate">{item.value}</p>
                  </div>
                </div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-mist/75 transition-colors duration-200 group-hover:text-parchment shrink-0 hidden sm:block">
                  {item.description}
                </p>
              </>
            );

            return (
              <div key={item.id}>
                {item.isLink && item.href ? (
                  <a
                    href={item.href}
                    target={item.id === "linkedin" || item.id === "github" ? "_blank" : undefined}
                    rel={item.id === "linkedin" || item.id === "github" ? "noopener noreferrer" : undefined}
                    aria-label={item.ariaLabel}
                    className="group flex w-full min-h-[56px] items-center justify-between gap-4 border border-parchment/14 bg-ink-black/60 px-5 py-3.5 backdrop-blur-sm transition-colors duration-200 hover:border-gold/45 hover:bg-parchment/8 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2 focus:ring-offset-ink-black"
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    aria-label={item.ariaLabel}
                    className="group flex w-full min-h-[56px] items-center justify-between gap-4 border border-parchment/10 bg-ink-black/40 px-5 py-3.5 backdrop-blur-sm"
                  >
                    {content}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Journey End message */}
        <div className="mt-24 flex flex-col items-center gap-4 text-center max-w-md">
          <div className="h-px w-16 bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
          <p className="text-xs uppercase tracking-[0.36em] text-gold font-mono">
            The Journey Continues
          </p>
          <p className="text-xs font-light leading-6 text-mist/85 italic">
            &ldquo;Building intelligent systems, exploring new ideas, and turning research into useful technology.&rdquo;
          </p>
          <div className="h-px w-16 bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        </div>

        {/* Section to Section Navigation */}
        <footer className="mt-20 flex justify-between items-center text-xs tracking-widest font-mono border-t border-parchment/10 pt-10 w-full max-w-md mx-auto">
          <Link
            href="/infrascan"
            className="group flex items-center gap-2 text-mist hover:text-white transition-colors focus:ring-2 focus:ring-gold px-2 py-1 rounded-sm"
          >
            <ArrowLeft size={12} />
            THE CONSTRUCTION GROUNDS
          </Link>
          <Link
            href="/resume"
            className="group flex items-center gap-2 text-mist hover:text-white transition-colors focus:ring-2 focus:ring-gold px-2 py-1 rounded-sm"
          >
            THE SCROLL
            <ArrowRight size={12} />
          </Link>
        </footer>

      </div>

      {/* ── Final fade to darkness ── */}
      <div className="relative z-10 h-[40vh] bg-gradient-to-b from-transparent to-ink-black" />
    </div>
  );
}
