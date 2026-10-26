import { cn } from "@/lib/utils";

/** The brand icon: a short pen-red strike on a dusty rose tile (same as the favicon). */
export function BrandMark({ className }: { className?: string | undefined }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-6 shrink-0", className)}>
      <rect width="32" height="32" rx="7" className="fill-dusty" />
      <path
        d="M7 17.4 L25 14.6"
        className="stroke-pen"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/** Section divider label: strike + mono caps. */
export function SectionLabel({ children, className }: { children: string; className?: string | undefined }) {
  return (
    <p className={cn("doc-label flex items-center gap-3 text-muted-foreground", className)}>
      <span aria-hidden="true" className="mark" />
      {children}
    </p>
  );
}
