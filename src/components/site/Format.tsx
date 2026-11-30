import type { ReactNode } from "react";

import { Eyebrow } from "./BrandMark";

export const FORMAT_TILES = [
  { label: "Who listens", body: "People in product marketing, product, design, strategy and everything in between." },
  { label: "The feel", body: "Cosy, friendly, jargon-free. Two friends and you, round one table." },
  { label: "The format", body: "One guest. One job title. Everything that's not in the JD." },
  { label: "Where it lives", body: "YouTube and Spotify, with clips on LinkedIn, Instagram and TikTok." },
];

export function FormatTiles() {
  return (
    <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {FORMAT_TILES.map((t) => (
        <li key={t.label} className="rounded-lg border border-border bg-card p-6">
          <p className="eyebrow">{t.label}</p>
          <p className="mt-4 text-lg leading-snug text-foreground">{t.body}</p>
        </li>
      ))}
    </ul>
  );
}

/** Full-bleed oxblood section with the four format tiles. */
export function FormatSection({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="oxblood scroll-mt-20">
      <div className="section-pad mx-auto max-w-[1200px] px-5 sm:px-8">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id={`${id}-title`} className="font-display mt-5 max-w-3xl text-balance text-4xl sm:text-5xl">
          {title}
        </h2>
        {children ? <div className="mt-6 max-w-2xl text-muted-foreground">{children}</div> : null}
        <FormatTiles />
      </div>
    </section>
  );
}
