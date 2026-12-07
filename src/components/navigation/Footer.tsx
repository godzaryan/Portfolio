"use client";

import { ArrowUpRight, FileText } from "lucide-react";
import { portfolioData } from "@/config/portfolio";
import { AkashLogo } from "@/components/brand/AkashLogo";
import { LiquidButton } from "@/components/ui/LiquidButton";

export function Footer() {
  const { socials, about } = portfolioData;
  const links = [
    { label: "GitHub", href: socials.github },
    ...(socials.youtube ? [{ label: "YouTube", href: socials.youtube }] : []),
    { label: "Instagram", href: socials.instagram },
    { label: "Discord", href: socials.discord },
  ];

  return (
    <footer className="no-print relative z-10 mx-auto mt-14 w-full max-w-6xl border-t border-white/10 px-4 pb-28 pt-8 md:mt-20 md:pb-12 md:pt-10">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <AkashLogo className="h-7 w-7" />
            <span className="text-base font-bold text-bone">{about.name}</span>
          </div>
          <p className="max-w-md text-sm text-muted">
            {about.role} · {about.location}. Available for full-stack engineering, AI systems, and security architecture.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {links.map((item) => (
            <LiquidButton
              key={item.label}
              href={item.href}
              external
              variant="clear"
              size="sm"
              intensity={6}
            >
              <span className="inline-flex items-center gap-1">
                <span>{item.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </LiquidButton>
          ))}
          <LiquidButton
            href="/resume"
            variant="glass"
            size="sm"
            intensity={8}
            thickness={2}
            icon={<FileText className="h-3.5 w-3.5" />}
          >
            Printable Resume
          </LiquidButton>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-white/5 pt-6 text-xs text-muted">
        <span>© {new Date().getFullYear()} Akash Kumar. Built with Next.js, Three.js, Lenis &amp; GSAP.</span>
        <span className="font-mono text-mint">STATUS: {about.status.replace(/_/g, " ")}</span>
      </div>
    </footer>
  );
}
