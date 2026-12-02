import type { ReactNode } from "react";

import noorPhoto from "@/assets/hosts/noor-headshot.jpg.asset.json";
import sheiPhoto from "@/assets/hosts/shei-headshot.jpg.asset.json";

import { Eyebrow } from "./BrandMark";

const HOSTS = [
  {
    name: "Shei",
    bio: "Has worked across Product Design, Product Marketing and Strategy for 10+ years across Ezra, Personio and Banco Sabadell.",
    photo: sheiPhoto.url,
    alt: "Shei, co-host of Not in my JD",
  },
  {
    name: "Noor",
    bio: "Has worked in Product Marketing, Growth and Consulting for 9+ years across TikTok, Virgin Media O2, eBay and Deloitte.",
    photo: noorPhoto.url,
    alt: "Noor, co-host of Not in my JD",
  },
];

export function HostCards() {
  return (
    <ul className="mt-12 grid gap-6 md:grid-cols-2">
      {HOSTS.map((h) => (
        <li key={h.name} className="flex flex-col gap-6 rounded-lg bg-cream p-6 shadow-card sm:flex-row sm:p-7">
          <img
            src={h.photo}
            alt={h.alt}
            width={150}
            height={188}
            loading="lazy"
            className="h-[188px] w-[150px] shrink-0 rounded-md object-cover [object-position:center_25%]"
          />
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

export function HostsSection({ eyebrow, title, intro, compactTop = false }: { eyebrow: string; title: ReactNode; intro?: string; compactTop?: boolean }) {
  return (
    <section id="hosts" aria-labelledby="hosts-title" className="scroll-mt-20 bg-straw">
      <div className={`section-pad mx-auto max-w-[1200px] px-5 sm:px-8${compactTop ? " pt-4! md:pt-6!" : ""}`}>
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
