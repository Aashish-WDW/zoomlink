import React, { CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface ShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  shimmerColor?: string;
  shimmerSize?: string;
  borderRadius?: string;
  shimmerDuration?: string;
  background?: string;
  className?: string;
  children?: React.ReactNode;
  asChild?: boolean;
}

export const ShimmerButton = React.forwardRef<HTMLButtonElement, ShimmerButtonProps>(
  (
    {
      shimmerColor = "rgba(255,255,255,0.4)",
      shimmerSize = "0.08em",
      shimmerDuration = "2.5s",
      borderRadius = "9999px",
      background,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        style={
          {
            "--spread": "90deg",
            "--shimmer-color": shimmerColor,
            "--radius": borderRadius,
            "--speed": shimmerDuration,
            "--cut": shimmerSize,
            "--bg": background ?? "var(--color-brand-green)",
          } as CSSProperties
        }
        className={cn(
          "group relative z-0 flex cursor-pointer items-center justify-center overflow-hidden whitespace-nowrap",
          "border border-white/10 px-8 py-3.5 text-white text-sm font-semibold",
          "[background:var(--bg)] [border-radius:var(--radius)]",
          "transform-gpu transition-transform duration-300 ease-in-out active:translate-y-px",
          "after:animate-shimmer-slide after:absolute after:inset-0",
          "after:[background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))]",
          "after:[translate:var(--tx,0)_0]",
          className,
        )}
        ref={ref}
        {...props}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
        <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0_-6px_12px_rgba(255,255,255,0.15)] group-hover:shadow-[inset_0_-6px_12px_rgba(255,255,255,0.25)] transition-shadow duration-300" />
      </button>
    );
  },
);
ShimmerButton.displayName = "ShimmerButton";
