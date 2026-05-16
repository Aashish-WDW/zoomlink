import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export default function AnimatedGradientText({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center",
        "bg-[length:300%_100%] bg-clip-text text-transparent",
        "animate-gradient",
        "bg-gradient-to-r from-brand-green via-[#00d4ff] to-brand-green",
        className,
      )}
    >
      {children}
    </span>
  );
}
