"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, Shield, Cpu, Layers, Code2 } from "lucide-react";
import { GlassSegmented } from "@zakisheriff/liquid-glass";
import { portfolioData } from "@/config/portfolio";
import { LiquidBlobScene, type BlobMode } from "@/components/three/LiquidBlobScene";
import { GithubActivity } from "@/components/modules/GithubActivity";
import { LiquidButton } from "@/components/ui/LiquidButton";
import { ArchitecturePreview, type ArchitectureKind } from "@/components/ui/ArchitecturePreview";
import {
  DEFAULT_METRICS,
  fetchGithubLanguages,
  fetchGithubMetrics,
  type GithubMetrics,
} from "@/lib/github";
import type { PortfolioSkills } from "@/types/portfolio";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const MODE_OPTIONS: Array<{ id: BlobMode; label: string; hint: string }> = [
  { id: "liquid", label: "Liquid AI", hint: "Agentic Systems & Multimodal Apps" },
  { id: "spike", label: "Security Spike", hint: "Red Teaming & Binary Reverse Engineering" },
  { id: "silk", label: "Design Silk", hint: "30+ Brand Logos & Product UIs" },
];

const FLAGSHIP_HIGHLIGHTS: Array<{
  id: string;
  kind: ArchitectureKind;
  tag: string;
  specLabel: string;
  title: string;
  description: string;
  modules: string[];
  tech: string[];
  href: string;
}> = [
  {
    id: "igi2-mef-viewer",
    kind: "re",
    tag: "OPENGL 3D · BINARY RE",
    specLabel: "godzaryan/igi2-mef-viewer",
    title: "IGI 2 MEF Viewer & Library",
    description:
      "OpenGL-based 3D model viewer and Python parsing specification for reverse-engineered IGI 2 binary .mef skeletal, collision, and lightmap meshes.",
    modules: ["Bone Hierarchy", "Collision Mesh", "Lightmap Parser"],
    tech: ["Python", "OpenGL", "Binary Parsing", "3D Rendering"],
    href: "/projects",
  },
  {
    id: "igotyou",
    kind: "ai",
    tag: "GEMINI 2.0 · COMPUTER VISION",
    specLabel: "godzaryan/IGOTYOU",
    title: "IGOTYOU Accessibility Suite",
    description:
      "Hands-free multi-modal Windows desktop suite enabling full OS control via Gemini 2.0 voice commands, hand gestures, facial expressions, and eye gaze.",
    modules: ["Voice Pipeline", "Hand Landmarks", "Gaze Tracker"],
    tech: ["Python", "Gemini 2.0 API", "Computer Vision"],
    href: "/projects",
  },
  {
    id: "makaut-sec",
    kind: "security",
    tag: "RED TEAM · ZERO-DAY RESEARCH",
    specLabel: "MAKAUT // ANTI-CHEAT AUDIT",
    title: "MAKAUT Security & Anti-Cheat",
    description:
      "Identified critical enterprise university infrastructure vulnerabilities via AI-assisted penetration testing, plus C#/C/Lua server anti-cheat mitigations.",
    modules: ["Auth Bypass Audit", "AI Pentest Suite", "Server Mitigation"],
    tech: ["Red Teaming", "Burp Suite", "C#", "Lua"],
    href: "/experience",
  },
  {
    id: "igi-net",
    kind: "server",
    tag: "C# · SERVER ARCHITECTURE",
    specLabel: "godzaryan/IGI.NET",
    title: "IGI.NET Server Interaction",
    description:
      "Comprehensive C# library offering live server querying, RCON command pipelines, real-time event listeners, and low-level memory tools.",
    modules: ["RCON Protocol", "Memory Hooks", "Event Listeners"],
    tech: ["C#", "RCON", "Memory Manipulation"],
    href: "/projects",
  },
];

const MARQUEE_TAGS = [
  "TYPESCRIPT",
  "PYTHON",
  "NEXT.JS",
  "C# / C / LUA",
  "OPENGL 3D",
  "GEMINI 2.0",
  "RED TEAMING",
  "REVERSE ENGINEERING",
  "FIGMA UI SYSTEMS",
  "THREE.JS & WEBGL",
];

export default function HomePage() {
  const [blobMode, setBlobMode] = useState<BlobMode>("liquid");
  const [portraitWipe, setPortraitWipe] = useState(32);
  const [activeSpotlight, setActiveSpotlight] = useState(0);
  const [metrics, setMetrics] = useState<GithubMetrics>(DEFAULT_METRICS);
  const [skills, setSkills] = useState<PortfolioSkills>(portfolioData.skills);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    fetchGithubMetrics().then((data) => {
      if (active) setMetrics(data);
    });
    fetchGithubLanguages().then((languages) => {
      if (active && languages) {
        setSkills((prev) => ({ ...prev, languages }));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".gsap-reveal", {
        y: 26,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".gsap-reveal-group",
          start: "top 86%",
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const currentModeMeta = MODE_OPTIONS.find((m) => m.id === blobMode) ?? MODE_OPTIONS[0];
  const currentHighlight = FLAGSHIP_HIGHLIGHTS[activeSpotlight] ?? FLAGSHIP_HIGHLIGHTS[0];

  const handlePortraitPointer = (clientX: number, rect: DOMRect) => {
    const pct = Math.max(8, Math.min(92, ((clientX - rect.left) / rect.width) * 100));
    setPortraitWipe(pct);
  };

  const handlePortraitKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setPortraitWipe((prev) => Math.min(92, prev + 12));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPortraitWipe((prev) => Math.max(8, prev - 12));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setPortraitWipe((prev) => (prev > 55 ? 24 : 86));
    }
  };

  return (
    <div ref={pageRef} className="relative">
      <LiquidBlobScene mode={blobMode} />

      <div className="relative z-10">
        {/* 1. HERO: 18 · Liquid Blob 3D + Layered Kinetic Type */}
        <section className="mx-auto flex min-h-[calc(100svh-164px)] w-full max-w-6xl flex-col justify-between px-4 pb-6 pt-3 md:min-h-[calc(100vh-88px)] md:pb-12 md:pt-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3.5 py-1.5 text-xs font-medium text-mint">
            <span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_10px_#2DD4BF]" />
            <span>{portfolioData.about.status.replace(/_/g, " ")} · {portfolioData.about.location}</span>
          </div>

          {/* 3D Blob Morph Switcher */}
          <GlassSegmented
            aria-label="3D Sculpture Mode"
            options={MODE_OPTIONS.map((opt) => opt.label)}
            value={Math.max(0, MODE_OPTIONS.findIndex((opt) => opt.id === blobMode))}
            onChange={(idx) => setBlobMode(MODE_OPTIONS[idx]?.id ?? "liquid")}
            size="md"
            intensity={7}
            className="lg-segmented-compact"
          />
        </div>

        {/* Layered Display Typography over 3D WebGL Sculpture */}
        <div className="my-auto py-3 md:py-8">
          <p className="mb-3 font-mono text-xs tracking-wider text-mint uppercase">
            {currentModeMeta.hint}
          </p>
          <h1 className="select-none text-[clamp(48px,11vw,132px)] font-black uppercase leading-[0.88] tracking-[-0.055em]">
            <span className="block text-bone">AKASH</span>
            <span className="outline-display block">KUMAR</span>
            <span className="mt-2 block bg-gradient-to-r from-mint to-violet bg-clip-text text-[clamp(24px,4.5vw,56px)] text-transparent">
              SYSTEMS &amp; CRAFT
            </span>
          </h1>
        </div>

        {/* Bottom Hero Bar: Interactive Portrait Lens + Rich Quick Dossier */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-4 md:gap-6 md:pt-6 lg:flex-row lg:items-end">
          <div className="glass-surface flex max-w-xl flex-row items-start gap-3 rounded-2xl p-3.5 sm:items-center sm:p-4">
            <div
              onPointerMove={(e) => handlePortraitPointer(e.clientX, e.currentTarget.getBoundingClientRect())}
              onPointerDown={(e) => handlePortraitPointer(e.clientX, e.currentTarget.getBoundingClientRect())}
              onClick={() => setPortraitWipe((prev) => (prev > 55 ? 24 : 86))}
              onKeyDown={handlePortraitKeyDown}
              role="slider"
              tabIndex={0}
              aria-label="Slide or press Enter to reveal cyber emblem portrait"
              aria-valuemin={8}
              aria-valuemax={92}
              aria-valuenow={Math.round(portraitWipe)}
              className="relative h-14 w-14 shrink-0 cursor-ew-resize overflow-hidden rounded-xl touch-none focus:outline-none focus:ring-2 focus:ring-mint sm:h-20 sm:w-20"
              title="Slide or tap portrait to reveal cyber emblem"
            >
              <Image
                src="/images/avatars/real-avatar.jpg"
                alt="Akash Kumar"
                fill
                sizes="80px"
                priority
                className="object-cover"
              />
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - portraitWipe}% 0 0)` }}
              >
                <Image
                  src="/images/avatars/matrix-avatar.png"
                  alt="Akash Kumar cyber emblem"
                  fill
                  sizes="80px"
                  priority
                  className="object-cover"
                />
              </div>
              <div
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-mint shadow-[0_0_8px_#2DD4BF]"
                style={{ left: `${portraitWipe}%` }}
              />
            </div>

            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold text-bone">{portfolioData.about.role}</span>
                <span className="rounded-md bg-mint/15 px-2 py-0.5 font-mono text-xs text-mint">
                  B.Tech 4th Year
                </span>
              </div>
              <p className="text-xs leading-relaxed text-muted">
                {portfolioData.about.bio}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 pt-0.5 font-mono text-xs text-bone/80">
                <span>Workspace: VS Code / Windows</span>
                <span>Focus: Agentic AI &amp; Security</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <LiquidButton href="/projects" variant="glass" size="md" intensity={8} thickness={2}>
              <span className="inline-flex items-center gap-2">
                <span>Explore 11 Projects</span>
                <ArrowRight className="h-4 w-4" />
              </span>
            </LiquidButton>
            <LiquidButton href="/designs" variant="clear" size="md" intensity={7}>
              Design Studio (30+)
            </LiquidButton>
            <LiquidButton href="/resume" variant="clear" size="md" intensity={7}>
              CV / Resume
            </LiquidButton>
          </div>
        </div>
      </section>

      {/* 2. KINETIC MARQUEE + LIVE TELEMETRY METRICS */}
      <div className="overflow-hidden border-y border-white/10 bg-black/50 py-3.5 backdrop-blur-md">
        <div className="animate-marquee gap-8 font-mono text-xs tracking-wider text-mint">
          {[...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, idx) => (
            <span key={`${tag}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
              <span>{tag}</span>
              <span className="text-white/25">·</span>
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto w-full max-w-6xl px-4 pt-10 sm:pt-12">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          <div className="glass-surface rounded-2xl p-5">
            <div className="font-mono text-2xl font-extrabold text-bone sm:text-3xl">{metrics.projects}</div>
            <div className="mt-1 text-xs text-muted">Public Repositories</div>
          </div>
          <div className="glass-surface rounded-2xl p-5">
            <div className="font-mono text-2xl font-extrabold text-mint sm:text-3xl">{metrics.commits}</div>
            <div className="mt-1 text-xs text-muted">Commits This Year</div>
          </div>
          <div className="glass-surface rounded-2xl p-5">
            <div className="font-mono text-2xl font-extrabold text-bone sm:text-3xl">30+</div>
            <div className="mt-1 text-xs text-muted">UI &amp; Logo Assets</div>
          </div>
          <div className="glass-surface rounded-2xl p-5">
            <div className="font-mono text-2xl font-extrabold text-violet sm:text-3xl">5 yrs</div>
            <div className="mt-1 text-xs text-muted">Systems &amp; Design</div>
          </div>
        </div>
      </section>

      {/* 3. STICKY FEATURED SPOTLIGHT (No Static 3-Card Row!) */}
      <section className="gsap-reveal-group mx-auto w-full max-w-6xl px-4 pt-14 sm:pt-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs text-mint">SELECTED WORK</div>
            <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-bone sm:text-4xl">
              Flagship Engineering &amp; Research
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-mint hover:underline"
          >
            <span>See all 11 projects</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Sticky Architecture Preview Frame (No UI Design Mockups Mixed In) */}
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0B0D14]/92 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)] lg:sticky lg:top-24 lg:col-span-6">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-[#07090E]">
              {FLAGSHIP_HIGHLIGHTS.map((item, idx) => (
                <div
                  key={item.id}
                  className={cn(
                    "absolute inset-0 transition-opacity duration-200",
                    idx === activeSpotlight ? "opacity-100" : "pointer-events-none opacity-0"
                  )}
                >
                  <ArchitecturePreview
                    kind={item.kind}
                    title={item.title}
                    label={item.specLabel}
                    nodes={item.modules}
                  />
                </div>
              ))}
            </div>
            <div className="mt-4 flex min-h-[168px] flex-col justify-between gap-2 p-2">
              <div className="space-y-2">
                <div className="font-mono text-xs text-mint">{currentHighlight.tag}</div>
                <h3 className="text-xl font-bold text-bone">{currentHighlight.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{currentHighlight.description}</p>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                {currentHighlight.tech.map((t) => (
                  <span key={t} className="rounded-lg bg-white/5 px-2.5 py-1 font-mono text-xs text-bone">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Selector List */}
          <div className="gsap-reveal flex flex-col gap-3 lg:col-span-6">
            {FLAGSHIP_HIGHLIGHTS.map((item, idx) => {
              const selected = idx === activeSpotlight;
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setActiveSpotlight(idx)}
                  className={cn(
                    "flex flex-col gap-2 rounded-2xl border p-4 text-left transition-[border-color,background-color,box-shadow] duration-150 sm:p-5",
                    selected
                      ? "border-mint/65 bg-[#101824]/95 shadow-[0_12px_32px_rgba(45,212,191,0.14)]"
                      : "border-white/10 bg-[#0B0D14]/90 hover:border-white/25 hover:bg-[#0F131E]/95"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveSpotlight(idx)}
                      onFocus={() => setActiveSpotlight(idx)}
                      aria-pressed={selected}
                      className="font-mono text-xs text-mint text-left hover:underline focus:outline-none"
                    >
                      0{idx + 1} · {item.tag}
                    </button>
                    <LiquidButton href={item.href} variant="clear" size="sm" intensity={6}>
                      <span className="inline-flex items-center gap-1">
                        <span>Inspect</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </LiquidButton>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSpotlight(idx)}
                    onFocus={() => setActiveSpotlight(idx)}
                    className="flex flex-col gap-1.5 text-left focus:outline-none"
                  >
                    <span className="text-lg font-bold text-bone">{item.title}</span>
                    <span className="text-sm text-muted">{item.description}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. COMPLETE CAREER & LEADERSHIP SNAPSHOT (All 6 Roles at a Glance) */}
      <section className="mx-auto w-full max-w-6xl px-4 pt-14 sm:pt-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs text-mint">TRACK RECORD · 2020–2026</div>
            <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-bone sm:text-4xl">
              Experience &amp; Security Leadership
            </h2>
          </div>
          <Link
            href="/experience"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-mint hover:underline"
          >
            <span>Open full interactive timeline</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {portfolioData.experience.map((exp) => (
            <article key={exp.id} className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-[#0B0D14]/90 p-5">
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-mint">{exp.type}</span>
                  <span className="text-muted">{exp.period}</span>
                </div>
                <h3 className="mt-2 text-base font-bold text-bone">{exp.title}</h3>
                <div className="mt-0.5 text-xs font-medium text-violet">{exp.role}</div>
                <p className="mt-2.5 text-xs leading-relaxed text-muted">{exp.description}</p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {exp.tech.slice(0, 3).map((t) => (
                    <span key={t} className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-xs text-bone/90">
                      {t}
                    </span>
                  ))}
                </div>
                {exp.link && (
                  <a
                    href={exp.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-mint hover:underline"
                  >
                    Demo <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. CAPABILITY MATRIX & LIVE GITHUB UPLINK */}
      <section className="mx-auto w-full max-w-6xl px-4 pt-14 sm:pt-20">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="glass-surface flex flex-col justify-between gap-6 rounded-3xl p-6 lg:col-span-6">
            <div>
              <div className="font-mono text-xs text-violet">TECHNICAL CAPABILITIES</div>
              <h2 className="mt-1 text-2xl font-bold text-bone">Core Stack &amp; Tooling</h2>
              <p className="mt-2 text-sm text-muted">{portfolioData.about.extendedBio}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { key: "languages" as const, label: "Languages", icon: Code2 },
                { key: "frameworks" as const, label: "Frameworks", icon: Cpu },
                { key: "tools" as const, label: "Security & Infra", icon: Shield },
                { key: "design" as const, label: "Design & 3D", icon: Layers },
              ].map(({ key, label, icon: Icon }) => (
                <div key={key} className="rounded-2xl bg-white/[0.03] p-4">
                  <div className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-mint">
                    <Icon className="h-3.5 w-3.5" />
                    <span>{label}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {skills[key].map((skill) => (
                      <Link
                        key={skill}
                        href={`/projects?q=${encodeURIComponent(skill)}`}
                        className="rounded-md bg-white/5 px-2 py-1 font-mono text-xs text-bone transition-colors hover:bg-mint/20 hover:text-mint"
                      >
                        {skill}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <GithubActivity />
          </div>
        </div>
      </section>

      {/* 5. DESIGN STUDIO HORIZONTAL FILMSTRIP */}
      <section className="mx-auto w-full max-w-6xl px-4 pt-14 sm:pt-20">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs text-violet">DESIGN STUDIO</div>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-bone sm:text-3xl">
              Brand Logos &amp; UI Systems (30+ Assets)
            </h2>
          </div>
          <Link
            href="/designs"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet hover:underline"
          >
            <span>Open full gallery</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0">
          {portfolioData.designs.map((collection) => (
            <Link
              key={collection.id}
              href={`/designs#${collection.id}`}
              className="beam-card w-[78vw] max-w-[320px] shrink-0 snap-start"
            >
              <div className="flex h-full flex-col gap-3 rounded-[21px] bg-surface p-4">
                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
                  <Image
                    src={collection.images[0]}
                    alt={collection.title}
                    fill
                    sizes="320px"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-bone">{collection.title}</h3>
                  <span className="font-mono text-xs text-mint">{collection.images.length} screens</span>
                </div>
                <p className="text-xs leading-relaxed text-muted">{collection.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      </div>
    </div>
  );
}
