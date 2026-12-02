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
  decorative = false,
  className,
}: {
  tone?: "oxblood" | "butter";
  /** Set when a wordmark next to the logo already names the site, so screen readers don't hear it twice. */
  decorative?: boolean;
  className?: string | undefined;
}) {
  return (
    <img
      src={tone === "butter" ? butterLogo.url : logo.url}
      alt={decorative ? "" : "Not in my JD"}
      width={223}
      height={315}
      className={cn("h-10 w-auto", className)}
    />
  );
}

/**
 * "Not in my JD" set beside the logo: sentence case in the display serif, with
 * "in my" in italic berry, the words the logo's caret inserts.
 */
export function Wordmark({ className }: { className?: string | undefined }) {
  return (
    <span className={cn("font-display whitespace-nowrap text-lg font-bold leading-none text-oxblood sm:text-[1.375rem]", className)}>
      Not <em className="font-semibold text-vivacious">in my</em> JD
    </span>
  );
}

/** Numbered DM Mono eyebrow that opens every section. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string | undefined }) {
  return <p className={cn("eyebrow", className)}>{children}</p>;
}
