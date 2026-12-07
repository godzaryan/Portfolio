"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search, X, Sparkles } from "lucide-react";
import { portfolioData } from "@/config/portfolio";
import { useModalBehavior } from "@/lib/hooks/useModalBehavior";
import { LiquidButton } from "@/components/ui/LiquidButton";
import { ArchitecturePreview, type ArchitectureKind } from "@/components/ui/ArchitecturePreview";
import type { ProjectItem } from "@/types/portfolio";

const CATEGORIES = ["All", "AI & Agents", "Security & RE", "Full Stack", "Automation"] as const;
type Category = (typeof CATEGORIES)[number];

function projectKind(project: ProjectItem): ArchitectureKind {
  const hay = `${project.id} ${project.description} ${project.tech.join(" ")}`.toLowerCase();
  if (hay.match(/opengl|binary|mef/)) return "re";
  if (hay.match(/rcon|server|memory/)) return "server";
  if (hay.match(/selenium|clipboard|pyautogui|pyqt6/)) return "automation";
  if (hay.match(/ai|gemini|nlp|vision/)) return "ai";
  return "fullstack";
}

function repoSlug(link: string): string {
  return link.replace(/^https?:\/\/github\.com\//, "");
}

function categorize(project: ProjectItem): Category[] {
  const hay = `${project.title} ${project.description} ${project.tech.join(" ")}`.toLowerCase();
  const cats: Category[] = ["All"];
  if (hay.match(/ai|gemini|nlp/)) cats.push("AI & Agents");
  if (hay.match(/reverse|binary|memory|rcon|opengl|server/)) cats.push("Security & RE");
  if (hay.match(/next|react|flask|socket|web|node/)) cats.push("Full Stack");
  if (hay.match(/automation|selenium|clipboard|pyautogui|pyqt6/)) cats.push("Automation");
  return cats;
}

function ProjectsDirectory() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQ);
  const [category, setCategory] = useState<Category>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useModalBehavior(Boolean(selected), () => setSelected(null));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return portfolioData.projects.filter((proj) => {
      const catMatch = category === "All" || categorize(proj).includes(category);
      const qMatch =
        !q ||
        `${proj.title} ${proj.description} ${proj.tech.join(" ")} ${proj.status}`
          .toLowerCase()
          .includes(q);
      return catMatch && qMatch;
    });
  }, [query, category]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6 sm:pt-10">
      <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-8 md:flex-row md:items-end">
        <div>
          <div className="font-mono text-xs text-mint">ENGINEERING ARCHIVE · {portfolioData.projects.length} PROJECTS</div>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-bone sm:text-5xl">
            Projects &amp; Systems
          </h1>
          <p className="mt-2 max-w-xl text-sm text-muted">
            Production web applications, Gemini multimodal AI assistants, OpenGL 3D engines, and reverse-engineering libraries.
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by stack or keyword..."
            aria-label="Filter projects"
            className="w-full rounded-full border border-white/15 bg-surface py-2.5 pl-10 pr-10 text-base text-bone placeholder:text-muted focus:border-mint focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear filter"
              className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:text-bone"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mb-8 flex flex-wrap gap-2.5">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <LiquidButton
              key={cat}
              variant={active ? "glass" : "clear"}
              size="sm"
              intensity={active ? 8 : 6}
              thickness={active ? 2 : 1}
              active={active}
              ariaPressed={active}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </LiquidButton>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="glass-surface rounded-3xl p-12 text-center">
          <p className="mb-4 text-base font-semibold text-bone">No projects match &ldquo;{query}&rdquo;.</p>
          <LiquidButton
            variant="glass"
            size="sm"
            intensity={7}
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
          >
            Reset Filters
          </LiquidButton>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => {
            return (
              <article key={project.id} className="beam-card">
                <div className="flex h-full flex-col gap-3 rounded-[21px] bg-surface p-5">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    aria-label={`Inspect ${project.title} details`}
                    className="group relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-[#07090E] text-left focus:outline-none focus:ring-2 focus:ring-mint"
                  >
                    <ArchitecturePreview
                      compact
                      kind={projectKind(project)}
                      title={project.title}
                      label={repoSlug(project.link)}
                      nodes={[]}
                    />
                  </button>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-mint">{project.status}</span>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[28px] items-center gap-1 text-xs font-semibold text-muted hover:text-mint"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="flex flex-1 flex-col gap-2 text-left focus:outline-none"
                  >
                    <h2 className="text-lg font-bold text-bone hover:text-mint">{project.title}</h2>
                    <p className="flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.tech.map((t) => (
                        <span key={t} className="rounded-md bg-white/5 px-2 py-1 font-mono text-xs text-bone/90">
                          {t}
                        </span>
                      ))}
                    </div>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.14 } }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-3 backdrop-blur-md sm:items-center sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96, transition: { duration: 0.14 } }}
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
              className="glass-surface flex max-h-[88dvh] w-full max-w-xl flex-col gap-4 overflow-y-auto overscroll-contain rounded-3xl p-5 sm:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-mint">
                  <Sparkles className="h-3.5 w-3.5" />
                  {selected.status}
                </span>
                <LiquidButton
                  onClick={() => setSelected(null)}
                  variant="clear"
                  size="sm"
                  icon={<X className="h-4 w-4" />}
                  ariaLabel="Close project details"
                />
              </div>

              <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-[#07090E]">
                <ArchitecturePreview
                  kind={projectKind(selected)}
                  title={selected.title}
                  label={repoSlug(selected.link)}
                  nodes={selected.tech.slice(0, 3)}
                />
              </div>

              <h2 className="text-2xl font-bold text-bone">{selected.title}</h2>
              <p className="text-sm leading-relaxed text-muted">{selected.description}</p>

              <div className="flex flex-wrap gap-2">
                {selected.tech.map((t) => (
                  <span key={t} className="rounded-lg bg-white/5 px-2.5 py-1 font-mono text-xs text-bone">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex justify-end pt-2">
                <LiquidButton
                  href={selected.link}
                  external
                  variant="glass"
                  size="md"
                  intensity={8}
                  thickness={2}
                >
                  <span className="inline-flex items-center gap-2">
                    <span>Open Repository on GitHub</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </LiquidButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-16 text-sm text-muted">Loading projects...</div>}>
      <ProjectsDirectory />
    </Suspense>
  );
}
