"use client";

import { cn } from "@/shared/lib/utils";

export interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Spinner({ size = "md", className }: SpinnerProps) {
  return (
    <span
      className={cn(
        "inline-block border-2 border-slate-200 border-t-indigo-600 rounded-full animate-spin",
        size === "sm" && "w-4 h-4",
        size === "md" && "w-8 h-8",
        size === "lg" && "w-12 h-12",
        className
      )}
      aria-label="Loading"
    />
  );
}
