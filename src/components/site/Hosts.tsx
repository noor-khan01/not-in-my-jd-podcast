import type { ReactNode } from "react";

import { Eyebrow } from "./BrandMark";

const HOSTS = [
  { name: "Shei", bio: "Marketer in London. Thinks most problems are positioning problems.", photo: null as string | null },
  { name: "Noor", bio: "Product marketer. Asks the follow-up question you hoped nobody would ask.", photo: null as string | null },
];

export function HostCards() {
  return (
    <ul className="mt-12 grid gap-6 md:grid-cols-2">
      {HOSTS.map((h) => (
        <li key={h.name} className="flex flex-col gap-6 rounded-lg bg-cream p-6 shadow-card sm:flex-row sm:p-7">
          {h.photo ? (
            <img src={h.photo} alt={`${h.name}, co-host`} width={150} height={188} className="h-[188px] w-[150px] shrink-0 rounded-md object-cover" />
          ) : (
            <div
              role="img"
              aria-label={`Photo of ${h.name} coming soon`}
              className="flex h-[188px] w-[150px] shrink-0 items-center justify-center rounded-md bg-sandshell"
            >
              <span className="doc-label text-ink/70">Photo: {h.name}</span>
            </div>
          )}
          <div>
            <p className="font-display text-2xl">
              <em>Hi, I'm</em>
            </p>
            <h3 className="font-display text-4xl">{h.name}</h3>
            <p className="mt-3 text-muted-foreground">{h.bio}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function HostsSection({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro?: string }) {
  return (
    <section id="hosts" aria-labelledby="hosts-title" className="scroll-mt-20">
      <div className="section-pad mx-auto max-w-[1200px] px-5 sm:px-8">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 id="hosts-title" className="font-display mt-5 text-balance text-4xl sm:text-5xl">
          {title}
        </h2>
        {intro ? <p className="mt-6 max-w-2xl text-muted-foreground">{intro}</p> : null}
        <HostCards />
      </div>
    </section>
  );
}
