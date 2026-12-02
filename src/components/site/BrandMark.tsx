import type { ReactNode } from "react";

import butterLogo from "@/assets/not-in-my-jd-logo-butter.svg.asset.json";
import logo from "@/assets/not-in-my-jd-logo.svg.asset.json";

import { cn } from "@/lib/utils";

/**
 * The stacked "Not / JD" wordmark.
 * `tone` picks the version for the surface it sits on: oxblood on paper,
 * butter on the oxblood footer.
 */
export function SiteLogo({
  tone = "oxblood",
  className,
}: {
  tone?: "oxblood" | "butter";
  className?: string | undefined;
}) {
  return (
    <img
      src={tone === "butter" ? butterLogo.url : logo.url}
      alt="Not in my JD"
      width={223}
      height={315}
      className={cn("h-10 w-auto", className)}
    />
  );
}

/** Numbered DM Mono eyebrow that opens every section. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string | undefined }) {
  return <p className={cn("eyebrow", className)}>{children}</p>;
}
