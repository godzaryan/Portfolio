"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GlassSegmented } from "@zakisheriff/liquid-glass";
import { ArrowUpRight, FileText, ShieldCheck } from "lucide-react";
import { portfolioData } from "@/config/portfolio";
import { LiquidButton } from "@/components/ui/LiquidButton";

gsap.registerPlugin(ScrollTrigger);

export default function ExperiencePage() {
  const [lens, setLens] = useState<"executive" | "technical">("executive");
  const spineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !spineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".spine-progress",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: spineRef.current,
            start: "top 75%",
            end: "bottom 75%",
            scrub: true,
          },
        }
      );
    }, spineRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-16 pt-6 sm:pt-10">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 md:flex-row md:items-end">
        <div>
          <div className="font-mono text-xs text-mint">CAREER &amp; RESEARCH TIMELINE · 2020–2026</div>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-bone sm:text-5xl">
            Experience &amp; Security Track Record
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Five years spanning red-team penetration testing, anti-cheat mitigation engineering, AI systems architecture, hackathon leadership, and reverse engineering.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <GlassSegmented
            aria-label="Experience detail view"
            options={["Recruiter Brief", "Technical Stack"]}
            value={lens === "executive" ? 0 : 1}
            onChange={(idx) => setLens(idx === 0 ? "executive" : "technical")}
            size="md"
            intensity={7}
            className="lg-segmented-compact"
          />
          <LiquidButton
            href="/resume"
            variant="clear"
            size="sm"
            intensity={6}
            icon={<FileText className="h-3.5 w-3.5" />}
          >
            Open Printable CV
          </LiquidButton>
        </div>
      </div>

      {/* Scroll-Triggered Vertical Spine */}
      <div ref={spineRef} className="relative space-y-5 pl-6 sm:space-y-6 sm:pl-10">
        <div className="absolute bottom-2 left-2 top-2 w-0.5 bg-white/10 sm:left-3.5" />
        <div className="spine-progress absolute bottom-2 left-2 top-2 w-0.5 origin-top bg-gradient-to-b from-mint to-violet sm:left-3.5" />

        {portfolioData.experience.map((exp, idx) => (
          <article key={exp.id} className="glass-surface relative rounded-3xl p-5 sm:p-6">
            <span className="absolute -left-[22px] top-7 h-3.5 w-3.5 rounded-full border-2 border-obsidian bg-mint shadow-[0_0_12px_#2DD4BF] sm:-left-[31px]" />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-xs text-mint">
                <span>0{idx + 1}</span>
                <span className="text-white/25">·</span>
                <span>{exp.type}</span>
              </div>
              <span className="rounded-full bg-white/5 px-3 py-1 font-mono text-xs text-bone">
                {exp.period}
              </span>
            </div>

            <h2 className="mt-2 text-xl font-bold text-bone sm:text-2xl">{exp.title}</h2>
            <div className="mt-1 text-sm font-medium text-violet">{exp.role}</div>

            <p className="mt-3 text-sm leading-relaxed text-muted">{exp.description}</p>

            {lens === "technical" && (
              <div className="mt-4 rounded-2xl bg-black/40 p-3.5 text-xs text-bone">
                <div className="mb-2 flex items-center gap-1.5 font-mono text-mint">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>VERIFIED SCOPE &amp; TOOLING</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {exp.tech.map((t) => (
                    <span key={t} className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-xs text-bone">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {lens === "executive" && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {exp.tech.map((t) => (
                  <span key={t} className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-xs text-bone/90">
                    {t}
                  </span>
                ))}
              </div>
            )}

            {exp.link && (
              <div className="mt-4 border-t border-white/10 pt-4">
                <a
                  href={exp.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-mint hover:underline"
                >
                  <span>Watch Reverse-Engineering Demo on YouTube</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
