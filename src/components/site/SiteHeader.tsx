import { Link } from "@tanstack/react-router";

import { SiteLogo, Wordmark } from "./BrandMark";

export type NavItem =
  | { label: string; href: string; external?: boolean }
  | { label: string; to: "/guests" | "/" | "/privacy" };

type Props = { items: NavItem[]; cta: { label: string; href: string } };

const linkClass =
  "inline-flex min-h-11 items-center font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-ink/80 transition-colors hover:text-oxblood";

export function SiteHeader({ items, cta }: Props) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-paper/[0.92] backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-2 sm:px-8">
        <Link
          to="/"
          className="flex min-h-11 shrink-0 items-center gap-2.5 sm:gap-3"
          aria-label="Not in my JD, back to the top"
          onClick={() => {
            // The router restores a saved scroll position after navigation, so wait for it.
            window.setTimeout(() => window.scrollTo({ top: 0, behavior: "auto" }), 120);
          }}
        >
          <SiteLogo decorative className="h-9 sm:h-11" />
          <Wordmark />
        </Link>
        <ul className="hidden items-center gap-6 lg:flex">
          {items.map((item) => (
            <li key={item.label}>
              {"to" in item ? (
                <Link to={item.to} className={linkClass}>
                  {item.label}
                </Link>
              ) : (
                <a
                  href={item.href}
                  className={linkClass}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {item.label}
                  {item.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                </a>
              )}
            </li>
          ))}
        </ul>
        <a
          href={cta.href}
          className="inline-flex min-h-11 items-center rounded-full bg-oxblood px-5 text-sm font-medium text-butter transition-opacity hover:opacity-90"
        >
          {cta.label}
        </a>
      </nav>
    </header>
  );
}
