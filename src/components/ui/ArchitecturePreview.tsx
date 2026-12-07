"use client";

import { Box, Cpu, Shield, Server, Globe, Terminal } from "lucide-react";

export type ArchitectureKind = "re" | "ai" | "security" | "server" | "fullstack" | "automation";

interface ArchitecturePreviewProps {
  kind: ArchitectureKind;
  title: string;
  label: string;
  nodes: string[];
  compact?: boolean;
}

const DOMAIN_ICONS: Record<ArchitectureKind, typeof Box> = {
  re: Box,
  ai: Cpu,
  security: Shield,
  server: Server,
  fullstack: Globe,
  automation: Terminal,
};

function BlueprintSvg({ kind }: { kind: ArchitectureKind }) {
  if (kind === "re") {
    return (
      <svg viewBox="0 0 320 150" className="h-full w-full" aria-hidden="true">
        <defs>
          <pattern id="grid-re" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.9" fill="rgba(255,255,255,0.12)" />
          </pattern>
        </defs>
        <rect width="320" height="150" fill="url(#grid-re)" />
        <g stroke="#2DD4BF" strokeOpacity="0.55" fill="none" strokeWidth="1.2">
          <polygon points="160,22 222,55 202,118 118,118 98,55" />
          <polygon points="160,42 198,64 184,104 136,104 122,64" stroke="#A78BFA" strokeOpacity="0.6" />
          <line x1="160" y1="22" x2="160" y2="42" />
          <line x1="222" y1="55" x2="198" y2="64" />
          <line x1="202" y1="118" x2="184" y2="104" />
          <line x1="118" y1="118" x2="136" y2="104" />
          <line x1="98" y1="55" x2="122" y2="64" />
          <line x1="98" y1="55" x2="202" y2="118" strokeOpacity="0.25" />
          <line x1="222" y1="55" x2="118" y2="118" strokeOpacity="0.25" />
        </g>
        <g fill="#FAFAFA">
          <circle cx="160" cy="22" r="2.5" />
          <circle cx="222" cy="55" r="2.5" />
          <circle cx="202" cy="118" r="2.5" />
          <circle cx="118" cy="118" r="2.5" />
          <circle cx="98" cy="55" r="2.5" />
        </g>
      </svg>
    );
  }

  if (kind === "ai" || kind === "automation") {
    return (
      <svg viewBox="0 0 320 150" className="h-full w-full" aria-hidden="true">
        <defs>
          <pattern id="grid-ai" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.9" fill="rgba(255,255,255,0.12)" />
          </pattern>
        </defs>
        <rect width="320" height="150" fill="url(#grid-ai)" />
        <g stroke="#2DD4BF" strokeOpacity="0.45" strokeWidth="1.2" fill="none">
          <circle cx="160" cy="75" r="38" strokeDasharray="4 4" />
          <circle cx="160" cy="75" r="20" stroke="#A78BFA" strokeOpacity="0.7" />
          <line x1="68" y1="38" x2="142" y2="66" />
          <line x1="68" y1="112" x2="142" y2="84" />
          <line x1="252" y1="38" x2="178" y2="66" />
          <line x1="252" y1="112" x2="178" y2="84" />
        </g>
        <g fill="#2DD4BF">
          <circle cx="68" cy="38" r="4" />
          <circle cx="68" cy="112" r="4" />
          <circle cx="252" cy="38" r="4" fill="#A78BFA" />
          <circle cx="252" cy="112" r="4" fill="#A78BFA" />
          <circle cx="160" cy="75" r="6" fill="#FAFAFA" />
        </g>
      </svg>
    );
  }

  if (kind === "security") {
    return (
      <svg viewBox="0 0 320 150" className="h-full w-full" aria-hidden="true">
        <defs>
          <pattern id="grid-sec" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.9" fill="rgba(255,255,255,0.12)" />
          </pattern>
        </defs>
        <rect width="320" height="150" fill="url(#grid-sec)" />
        <g fill="none" strokeWidth="1.2">
          <circle cx="160" cy="75" r="52" stroke="rgba(45,212,191,0.32)" strokeDasharray="3 5" />
          <circle cx="160" cy="75" r="34" stroke="rgba(167,139,250,0.45)" />
          <path d="M160 40 L188 52 V76 C188 94 176 106 160 112 C144 106 132 94 132 76 V52 Z" stroke="#2DD4BF" fill="rgba(45,212,191,0.08)" />
          <path d="M148 75 L157 84 L174 66" stroke="#FAFAFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 150" className="h-full w-full" aria-hidden="true">
      <defs>
        <pattern id="grid-sys" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.9" fill="rgba(255,255,255,0.12)" />
        </pattern>
      </defs>
      <rect width="320" height="150" fill="url(#grid-sys)" />
      <g fill="rgba(255,255,255,0.03)" stroke="rgba(45,212,191,0.5)" strokeWidth="1.2">
        <rect x="44" y="48" width="64" height="54" rx="10" />
        <rect x="128" y="34" width="64" height="82" rx="10" stroke="#A78BFA" />
        <rect x="212" y="48" width="64" height="54" rx="10" />
      </g>
      <g stroke="#2DD4BF" strokeOpacity="0.7" strokeWidth="1.3">
        <line x1="108" y1="75" x2="128" y2="75" />
        <line x1="192" y1="75" x2="212" y2="75" />
      </g>
    </svg>
  );
}

/**
 * Clean architectural blueprint preview for code, systems, and security
 * projects that do not have standalone UI design screenshots.
 */
export function ArchitecturePreview({
  kind,
  title,
  label,
  nodes,
  compact = false,
}: ArchitecturePreviewProps) {
  const Icon = DOMAIN_ICONS[kind];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl bg-[#07090E] p-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(45,212,191,0.12),transparent_55%),radial-gradient(circle_at_75%_80%,rgba(167,139,250,0.12),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-90">
        <BlueprintSvg kind={kind} />
      </div>

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-xs text-mint">
          <Icon className="h-3.5 w-3.5" />
          <span className="truncate">{label}</span>
        </span>
        {!compact && (
          <span className="rounded-full border border-white/10 bg-black/55 px-2.5 py-1 font-mono text-xs text-muted">
            SYSTEM SPEC
          </span>
        )}
      </div>

      <div className="relative z-10 mt-auto flex flex-col gap-2 pt-3">
        {!compact && <div className="text-base font-bold text-bone">{title}</div>}
        <div className="flex flex-wrap gap-1.5">
          {nodes.map((node) => (
            <span
              key={node}
              className="rounded-md border border-white/10 bg-black/65 px-2 py-0.5 font-mono text-xs text-bone/90"
            >
              {node}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
