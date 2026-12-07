"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, X, Send, ArrowUpRight } from "lucide-react";
import { buildLocalConciergeResponse } from "@/lib/ai/local-concierge";
import { useModalBehavior } from "@/lib/hooks/useModalBehavior";
import { LiquidButton } from "@/components/ui/LiquidButton";
import type { TerminalLayout } from "@/lib/ai/schema";

interface AIConciergeModalProps {
  open: boolean;
  onClose: () => void;
}

const SUGGESTED_PROMPTS = [
  "Summarize MAKAUT Red Team & security work",
  "Show AI & computer vision projects",
  "Tell me about IGI 2 reverse engineering",
  "List core languages, frameworks & tools",
];

export function AIConciergeModal({ open, onClose }: AIConciergeModalProps) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<TerminalLayout | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useModalBehavior(open, onClose);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  const ask = async (promptText: string) => {
    const clean = promptText.trim();
    if (!clean || loading) return;
    setLoading(true);
    try {
      const res = await fetch("/api/terminal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: clean }),
      });
      if (!res.ok) throw new Error("API unavailable");
      const data = (await res.json()) as TerminalLayout;
      setResult(data);
    } catch {
      setResult(buildLocalConciergeResponse(clean));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(query);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.14 } }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-3 backdrop-blur-md sm:items-center sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97, transition: { duration: 0.14 } }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="AI Portfolio Concierge"
            className="glass-surface flex max-h-[85dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:px-5 sm:py-4">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-mint/25 to-violet/25 text-mint">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <h2 className="truncate text-sm font-bold text-bone">Portfolio AI Concierge</h2>
                  <p className="truncate text-xs text-muted">Ask anything about projects, security, or skills</p>
                </div>
              </div>
              <LiquidButton
                onClick={onClose}
                variant="clear"
                size="sm"
                icon={<X className="h-4 w-4" />}
                ariaLabel="Close AI Concierge"
              />
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto overscroll-contain p-4 sm:p-5">
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <div className="relative flex min-w-0 flex-1 items-center">
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ask about MAKAUT security, IGI 2 MEF, AI..."
                    className="min-w-0 w-full rounded-full border border-white/15 bg-black/50 py-2.5 pl-4 pr-9 text-base text-bone placeholder:text-muted focus:border-mint focus:outline-none"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("");
                        setResult(null);
                        inputRef.current?.focus();
                      }}
                      aria-label="Clear query"
                      className="absolute right-2.5 flex h-7 w-7 items-center justify-center rounded-full text-muted hover:text-bone"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                <LiquidButton
                  type="submit"
                  variant="glass"
                  size="md"
                  intensity={8}
                  thickness={2}
                  disabled={loading || !query.trim()}
                  icon={<Send className="h-4 w-4" />}
                  ariaLabel="Ask"
                >
                  <span className="hidden sm:inline">Ask</span>
                </LiquidButton>
              </form>

              <div className="flex flex-wrap gap-2">
                {SUGGESTED_PROMPTS.map((item) => (
                  <LiquidButton
                    key={item}
                    variant="clear"
                    size="sm"
                    intensity={5}
                    onClick={() => {
                      setQuery(item);
                      ask(item);
                    }}
                  >
                    {item}
                  </LiquidButton>
                ))}
              </div>

              {loading && (
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-mint">
                  Synthesizing portfolio intelligence...
                </div>
              )}

              {!loading && result && (
                <div className="space-y-3 pt-1">
                  <div className="rounded-2xl border-l-2 border-mint bg-mint/10 px-4 py-3 text-sm text-bone">
                    {result.message}
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {result.components?.map((comp, idx) => {
                      const title = String(comp.props?.title ?? comp.content?.title ?? "Insight");
                      const desc = String(
                        comp.props?.description ?? comp.content?.description ?? comp.content ?? ""
                      );
                      const rawTech = comp.props?.tech ?? comp.content?.tech;
                      const tech = Array.isArray(rawTech) ? rawTech.map(String) : [];
                      const link = comp.props?.link as string | undefined;

                      return (
                        <div
                          key={`${title}-${idx}`}
                          className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-bold text-bone">{title}</h3>
                            {link && (
                              <a
                                href={link}
                                target="_blank"
                                rel="noreferrer"
                                className="shrink-0 text-mint hover:underline"
                                aria-label={`Open ${title}`}
                              >
                                <ArrowUpRight className="h-4 w-4" />
                              </a>
                            )}
                          </div>
                          {desc && <p className="text-xs leading-relaxed text-muted">{desc}</p>}
                          {tech.length > 0 && (
                            <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
                              {tech.slice(0, 5).map((t) => (
                                <span
                                  key={t}
                                  className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-xs text-bone/80"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
