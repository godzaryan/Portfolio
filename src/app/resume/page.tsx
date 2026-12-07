"use client";

import { Printer, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/config/portfolio";
import { LiquidButton } from "@/components/ui/LiquidButton";

export default function ResumePage() {
  const { about, skills, experience, projects, socials } = portfolioData;

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-16 pt-8">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-mono text-xs text-mint">EXECUTIVE CV // PRINT-READY</div>
          <h1 className="text-2xl font-extrabold text-bone">Curriculum Vitae</h1>
        </div>
        <LiquidButton
          variant="glass"
          size="md"
          intensity={8}
          thickness={2}
          icon={<Printer className="h-4 w-4" />}
          onClick={() => window.print()}
        >
          Print / Save as PDF
        </LiquidButton>
      </div>

      <article className="rounded-3xl border border-white/15 bg-[#0C0D12] p-5 text-bone shadow-2xl sm:p-10 print:border-0 print:bg-white print:p-0 print:text-black print:shadow-none">
        {/* Header */}
        <header className="border-b border-white/15 pb-6 print:border-gray-300">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight">{about.name}</h2>
              <p className="mt-1 text-base font-semibold text-mint print:text-emerald-700">{about.role}</p>
              <p className="mt-1 text-xs text-muted print:text-gray-600">
                {about.location} · B.Tech (4th Year) · Status: {about.status.replace(/_/g, " ")}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs">
              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 underline hover:text-mint"
              >
                GitHub <ArrowUpRight className="h-3 w-3" />
              </a>
              {socials.youtube && (
                <a
                  href={socials.youtube}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 underline hover:text-mint"
                >
                  YouTube <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
              <a
                href={socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 underline hover:text-mint"
              >
                Instagram <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={socials.discord}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 underline hover:text-mint"
              >
                Discord <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted print:text-gray-700">
            {about.bio} {about.extendedBio}
          </p>
        </header>

        {/* Skills */}
        <section className="border-b border-white/15 py-5 print:border-gray-300">
          <h3 className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-mint print:text-emerald-700">
            Technical Skills
          </h3>
          <div className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
            <div>
              <strong className="font-semibold">Languages:</strong>{" "}
              <span className="text-muted print:text-gray-700">{skills.languages.join(", ")}</span>
            </div>
            <div>
              <strong className="font-semibold">Frameworks:</strong>{" "}
              <span className="text-muted print:text-gray-700">{skills.frameworks.join(", ")}</span>
            </div>
            <div>
              <strong className="font-semibold">Security &amp; Tools:</strong>{" "}
              <span className="text-muted print:text-gray-700">{skills.tools.join(", ")}</span>
            </div>
            <div>
              <strong className="font-semibold">Design &amp; 3D:</strong>{" "}
              <span className="text-muted print:text-gray-700">{skills.design.join(", ")}</span>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="border-b border-white/15 py-5 print:border-gray-300">
          <h3 className="mb-4 font-mono text-xs font-bold uppercase tracking-wider text-mint print:text-emerald-700">
            Experience
          </h3>
          <div className="space-y-4">
            {experience.map((e) => (
              <div key={e.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-sm font-bold">
                    {e.title} — <span className="font-medium text-muted print:text-gray-600">{e.role}</span>
                  </h4>
                  <span className="font-mono text-xs text-muted print:text-gray-600">{e.period}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted print:text-gray-700">{e.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Key Projects */}
        <section className="pt-5">
          <h3 className="mb-4 font-mono text-xs font-bold uppercase tracking-wider text-mint print:text-emerald-700">
            Selected Projects
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {projects.slice(0, 8).map((p) => (
              <div key={p.id} className="rounded-xl bg-white/[0.03] p-3 print:border print:border-gray-200 print:bg-white">
                <div className="flex items-center justify-between gap-2">
                  <strong className="text-sm">{p.title}</strong>
                  <span className="font-mono text-xs text-mint print:text-emerald-700">{p.status}</span>
                </div>
                <p className="mt-1 text-xs text-muted print:text-gray-700">{p.description}</p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
