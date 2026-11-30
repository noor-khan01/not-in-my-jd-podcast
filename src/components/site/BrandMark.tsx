import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** The brand icon: oxblood tile with a short butter line (same as the favicon). */
export function BrandMark({ className }: { className?: string | undefined }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-6 shrink-0", className)}>
      <rect width="32" height="32" rx="7" className="fill-oxblood" />
      <path d="M8 16.6 L24 15.4" className="stroke-butter" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/** Numbered DM Mono eyebrow that opens every section. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string | undefined }) {
  return <p className={cn("eyebrow", className)}>{children}</p>;
}
