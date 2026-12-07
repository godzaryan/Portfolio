"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { GlassNav } from "@zakisheriff/liquid-glass";
import { Sparkles, FileText, FolderGit2, Layers, Briefcase, Home } from "lucide-react";
import { AkashLogo } from "@/components/brand/AkashLogo";
import { LiquidButton } from "@/components/ui/LiquidButton";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Overview", icon: Home },
  { href: "/projects", label: "Projects", icon: FolderGit2 },
  { href: "/designs", label: "Designs", icon: Layers },
  { href: "/experience", label: "Experience", icon: Briefcase },
];

interface NavbarProps {
  onOpenAI: () => void;
}

export function Navbar({ onOpenAI }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const activeNavIndex = NAV_ITEMS.findIndex((item) => item.href === pathname);

  return (
    <>
      {/* Desktop & Mobile Top Header */}
      <header className="no-print sticky top-3 z-40 mx-auto w-full max-w-6xl px-3 sm:px-4">
        <div className="glass-surface flex items-center justify-between gap-2 rounded-full px-3 py-2 shadow-[0_18px_50px_rgba(0,0,0,0.6)] sm:gap-3 sm:px-4 sm:py-2">
          <Link href="/" className="flex min-w-0 items-center gap-2 text-sm font-bold tracking-tight text-bone sm:gap-2.5">
            <AkashLogo className="h-7 w-7 shrink-0" />
            <span className="sm:hidden">Akash</span>
            <span className="hidden truncate sm:inline">Akash Kumar</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1.5" aria-label="Primary">
            {NAV_ITEMS.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <LiquidButton
                  key={href}
                  href={href}
                  variant={active ? "glass" : "clear"}
                  size="sm"
                  intensity={active ? 8 : 6}
                  thickness={active ? 2 : 1}
                  active={active}
                  ariaCurrent={active ? "page" : undefined}
                >
                  {label}
                </LiquidButton>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <LiquidButton
              href="/resume"
              variant={pathname === "/resume" ? "glass" : "clear"}
              size="sm"
              intensity={7}
              active={pathname === "/resume"}
              ariaCurrent={pathname === "/resume" ? "page" : undefined}
              icon={<FileText className="h-3.5 w-3.5" />}
            >
              Resume
            </LiquidButton>
            <LiquidButton
              onClick={onOpenAI}
              variant="glass"
              size="sm"
              intensity={8}
              thickness={2}
              icon={<Sparkles className="h-3.5 w-3.5" />}
              ariaLabel="Ask AI"
            >
              <span className="inline-flex items-center gap-1.5">
                <span>Ask AI</span>
                <kbd className="hidden rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] font-medium text-bone/90 lg:inline-block">
                  ⌘K
                </kbd>
              </span>
            </LiquidButton>
          </div>
        </div>
      </header>

      {/* Android / Mobile Floating iOS Liquid Glass Dock */}
      <nav
        aria-label="Mobile Navigation"
        className="no-print fixed bottom-3 left-1/2 z-40 flex w-[calc(100%-20px)] max-w-md -translate-x-1/2 items-center justify-center gap-2 pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <div className={cn("min-w-0 flex justify-center", activeNavIndex === -1 && "lg-hide-select")}>
          <GlassNav
            aria-label="Primary sections"
            activeIndex={activeNavIndex >= 0 ? activeNavIndex : 0}
            onChange={(idx) => {
              const target = NAV_ITEMS[idx];
              if (target) router.push(target.href);
            }}
            intensity={8}
            className="lg-mobile-dock"
            items={NAV_ITEMS.map(({ label, icon: Icon }) => ({
              label,
              icon: <Icon className="h-5 w-5" />,
              activeIcon: <Icon className="h-5 w-5 text-mint" />,
            }))}
          />
        </div>
        <LiquidButton
          onClick={onOpenAI}
          variant="glass"
          size="lg"
          intensity={9}
          thickness={2}
          icon={<Sparkles className="h-5 w-5" />}
          ariaLabel="Ask AI"
        />
      </nav>
    </>
  );
}
