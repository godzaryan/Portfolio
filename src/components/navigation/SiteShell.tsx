"use client";

import { useEffect, useState, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { AIConciergeModal } from "@/components/ai/AIConciergeModal";

export function SiteShell({ children }: { children: ReactNode }) {
  const [aiOpen, setAiOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setAiOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <div className="relative flex min-h-screen flex-col">
          <Navbar onOpenAI={() => setAiOpen(true)} />
          <main className="relative z-10 flex-1">{children}</main>
          <Footer />
          <AIConciergeModal open={aiOpen} onClose={() => setAiOpen(false)} />
        </div>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
