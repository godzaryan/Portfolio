"use client";

import type { ReactNode, MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { GlassButton } from "@zakisheriff/liquid-glass";
import { cn } from "@/lib/utils";

interface LiquidButtonProps {
  children?: ReactNode;
  href?: string;
  external?: boolean;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  type?: "button" | "submit" | "reset";
  variant?: "glass" | "clear";
  size?: "sm" | "md" | "lg";
  intensity?: number;
  thickness?: number;
  icon?: ReactNode;
  active?: boolean;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
  ariaPressed?: boolean;
  ariaCurrent?: "page" | undefined;
}

/**
 * Shared iOS-style refracting glass control wrapping @zakisheriff/liquid-glass.
 * Internal routes trigger client-side Next.js navigation; external URLs render native anchors.
 */
export function LiquidButton({
  children,
  href,
  external = false,
  onClick,
  type = "button",
  variant = "glass",
  size = "md",
  intensity = 7,
  thickness = 1.5,
  icon,
  active = false,
  disabled = false,
  className,
  ariaLabel,
  ariaPressed,
  ariaCurrent,
}: LiquidButtonProps) {
  const router = useRouter();
  const isExternal = Boolean(href && (external || href.startsWith("http")));
  const cls = cn(
    "lg-control",
    active && "lg-control--active",
    variant === "glass" && "lg-control--crystal",
    className
  );

  if (isExternal && href) {
    return (
      <GlassButton
        href={href}
        target="_blank"
        rel="noreferrer"
        variant={variant}
        size={size}
        intensity={intensity}
        thickness={thickness}
        icon={icon}
        disabled={disabled}
        className={cls}
        aria-label={ariaLabel}
      >
        {children}
      </GlassButton>
    );
  }

  return (
    <GlassButton
      type={type}
      variant={variant}
      size={size}
      intensity={intensity}
      thickness={thickness}
      icon={icon}
      disabled={disabled}
      className={cls}
      aria-label={ariaLabel}
      aria-pressed={ariaPressed}
      aria-current={ariaCurrent}
      onClick={(e) => {
        onClick?.(e);
        if (href && !e.defaultPrevented) {
          if (e.metaKey || e.ctrlKey) {
            window.open(href, "_blank", "noopener,noreferrer");
          } else {
            router.push(href);
          }
        }
      }}
    >
      {children}
    </GlassButton>
  );
}
