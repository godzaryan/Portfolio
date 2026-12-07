"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";
import { portfolioData } from "@/config/portfolio";
import { useModalBehavior } from "@/lib/hooks/useModalBehavior";
import { LiquidButton } from "@/components/ui/LiquidButton";
import { cn } from "@/lib/utils";

const DESIGN_TABS = ["All Collections", "Brand Logos", "Product & Web UI", "Game & Security UI"] as const;
type DesignTab = (typeof DESIGN_TABS)[number];

function matchesTab(id: string, tab: DesignTab): boolean {
  if (tab === "All Collections") return true;
  if (tab === "Brand Logos") return id === "logo-collection";
  if (tab === "Product & Web UI") return ["attendance-system", "nyay-sathi", "game-store"].includes(id);
  return ["server-data-manager", "igi-mod-tools", "rat-ui"].includes(id);
}

interface LightboxState {
  title: string;
  images: string[];
  index: number;
}

export default function DesignsPage() {
  const [activeTab, setActiveTab] = useState<DesignTab>("All Collections");
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const touchStartX = useRef<number | null>(null);

  useModalBehavior(Boolean(lightbox), () => setLightbox(null));

  const visibleCollections = useMemo(
    () => portfolioData.designs.filter((d) => matchesTab(d.id, activeTab)),
    [activeTab]
  );

  const totalImages = useMemo(
    () => portfolioData.designs.reduce((sum, d) => sum + d.images.length, 0),
    []
  );

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
        );
      }
      if (e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length } : null
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6 sm:pt-10">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono text-xs text-violet">
            DESIGN STUDIO · {portfolioData.designs.length} COLLECTIONS · {totalImages} SCREENS
          </div>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-bone sm:text-5xl">
            Brand Identities &amp; Product UI
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Every logo mark, dashboard, mobile application flow, and game-modding interface crafted in Figma and vector tools. Tap any screen to inspect full-size.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {DESIGN_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <LiquidButton
                key={tab}
                variant={active ? "glass" : "clear"}
                size="sm"
                intensity={active ? 8 : 6}
                thickness={active ? 2 : 1}
                active={active}
                ariaPressed={active}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </LiquidButton>
            );
          })}
        </div>
      </div>

      <div className="space-y-8 sm:space-y-12">
        {visibleCollections.map((collection) => {
          const isLogo = collection.id === "logo-collection";
          return (
            <section
              key={collection.id}
              id={collection.id}
              className="glass-surface scroll-mt-24 rounded-3xl p-4 sm:p-7"
            >
              <div className="mb-5 flex flex-col justify-between gap-3 border-b border-white/10 pb-5 sm:flex-row sm:items-end">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-mint">
                    <span>{collection.status}</span>
                    <span className="text-white/25">·</span>
                    <span>{collection.images.length} ASSETS</span>
                  </div>
                  <h2 className="mt-1 text-2xl font-bold text-bone">{collection.title}</h2>
                  <p className="mt-1 max-w-2xl text-sm text-muted">{collection.description}</p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {collection.tech.map((t) => (
                    <span key={t} className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-xs text-bone">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className={cn(
                  "grid gap-3",
                  isLogo
                    ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                    : collection.images.length === 1
                      ? "grid-cols-1"
                      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                )}
              >
                {collection.images.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() =>
                      setLightbox({
                        title: collection.title,
                        images: collection.images,
                        index: idx,
                      })
                    }
                    className={cn(
                      "group relative w-full overflow-hidden rounded-2xl bg-black text-left",
                      isLogo ? "aspect-square" : "aspect-video"
                    )}
                  >
                    <Image
                      src={src}
                      alt={`${collection.title} asset ${idx + 1}`}
                      fill
                      sizes={isLogo ? "(max-width: 640px) 50vw, 20vw" : "(max-width: 640px) 100vw, 33vw"}
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/75 via-transparent to-transparent p-3 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                      <span className="font-mono text-xs text-bone">
                        {String(idx + 1).padStart(2, "0")} / {String(collection.images.length).padStart(2, "0")}
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-bone backdrop-blur">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.14 } }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-black/92 p-4 backdrop-blur-lg sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4"
            >
              <div>
                <div className="font-mono text-xs text-mint">
                  {lightbox.index + 1} / {lightbox.images.length}
                </div>
                <h3 className="text-base font-bold text-bone">{lightbox.title}</h3>
              </div>
              <LiquidButton
                onClick={() => setLightbox(null)}
                variant="clear"
                size="md"
                icon={<X className="h-5 w-5" />}
                ariaLabel="Close lightbox"
              />
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                const startX = touchStartX.current;
                const endX = e.changedTouches[0]?.clientX;
                touchStartX.current = null;
                if (startX == null || endX == null) return;
                const delta = endX - startX;
                if (Math.abs(delta) > 40) {
                  setLightbox((prev) =>
                    prev
                      ? {
                          ...prev,
                          index:
                            delta < 0
                              ? (prev.index + 1) % prev.images.length
                              : (prev.index - 1 + prev.images.length) % prev.images.length,
                        }
                      : null
                  );
                }
              }}
              className="relative mx-auto my-4 flex h-[62dvh] w-full max-w-5xl items-center justify-center sm:h-[68vh]"
            >
              <Image
                src={lightbox.images[lightbox.index]}
                alt={`${lightbox.title} ${lightbox.index + 1}`}
                width={1600}
                height={1000}
                unoptimized
                className="max-h-full max-w-full rounded-2xl object-contain"
              />
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex items-center gap-3 pb-[env(safe-area-inset-bottom)]"
            >
              <LiquidButton
                variant="clear"
                size="md"
                intensity={7}
                icon={<ChevronLeft className="h-4 w-4" />}
                onClick={() =>
                  setLightbox((prev) =>
                    prev
                      ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length }
                      : null
                  )
                }
              >
                Prev
              </LiquidButton>
              <LiquidButton
                variant="glass"
                size="md"
                intensity={8}
                thickness={2}
                onClick={() =>
                  setLightbox((prev) =>
                    prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
                  )
                }
              >
                <span className="inline-flex items-center gap-1.5">
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </span>
              </LiquidButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
