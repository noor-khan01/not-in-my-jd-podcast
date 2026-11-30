import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SUBSTACK_URL } from "@/config/site";
import { Eyebrow } from "./BrandMark";
import { Reveal } from "./Reveal";

const log = ["Naming it", "The brand", "The kit", "The first guests", "The mistakes"];

export function BuildInPublic() {
  return (
    <section id="build" aria-labelledby="build-title" className="scroll-mt-20 border-t border-border bg-butter">
      <div className="section-pad mx-auto grid max-w-[1200px] items-center gap-12 px-5 sm:px-8 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <Reveal>
          <Eyebrow>Follow the build</Eyebrow>
          <h2 id="build-title" className="font-display mt-5 text-balance text-4xl sm:text-5xl">
            We&rsquo;re building this <em>in public.</em>
          </h2>
          <p className="mt-6 max-w-lg font-semibold text-ink">So, how do you actually start a podcast?</p>
          <p className="mt-3 max-w-lg text-muted-foreground">
            We&rsquo;re figuring it out as we go and sharing the whole process on Substack. From choosing a name,
            building a brand to finding guests and finally hitting publish on episode one, we&rsquo;re documenting the
            entire journey on Substack.
          </p>
          <Button asChild variant="brand" size="xl" className="mt-8">
            <a href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer">
              Read &amp; subscribe on Substack <ArrowUpRight aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
        </Reveal>
        <Reveal delay={120}>
          <div className="rounded-lg bg-cream p-6 shadow-card sm:p-8">
            <div className="doc-label flex justify-between border-b border-border pb-4 text-vivacious">
              <span>Build log</span>
              <span>Draft</span>
            </div>
            <ol className="mt-2 divide-y divide-border">
              {log.map((entry, i) => (
                <li key={entry} className="flex items-center gap-4 py-4">
                  <span className="doc-label text-vivacious">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-xl">{entry}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
