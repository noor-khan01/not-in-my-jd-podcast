import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SUBSTACK_URL } from "@/config/site";
import { SectionLabel } from "./BrandMark";
import { Reveal } from "./Reveal";

const log = ["Naming it", "The brand", "The kit", "The first guests", "The mistakes"];

export function BuildInPublic() {
  return (
    <section id="build" aria-labelledby="build-title" className="bg-ink-lift scroll-mt-4 grain border-t border-border relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-glow pointer-events-none absolute -left-40 top-1/2 h-[36rem] w-[48rem] -translate-y-1/2 rounded-full opacity-80 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-24 sm:px-8 sm:py-32 md:grid-cols-[1.2fr_1fr] md:gap-20">
        <Reveal>
          <SectionLabel>Section 1: Follow the build</SectionLabel>
          <h2
            id="build-title"
            className="font-display mt-6 text-balance text-4xl font-bold leading-[1.02] text-foreground sm:text-6xl"
          >
            We&rsquo;re building this <span className="text-dusty">in public.</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
            <strong className="font-semibold text-foreground">So, how do you actually start a podcast?</strong>
            <br /><br />
            <span>We&rsquo;re figuring it out as we go&nbsp; and sharing the whole process on Substack. From choosing a name, building a brand to finding guests and finally hitting publish on episode one,&nbsp;we&rsquo;re documenting the entire journey on Substack.<br /><br />Follow along as we share our decision making process, the experiments, the lessons learned.<br /><br /></span>
            <p></p>
            <strong></strong>
          </p>
          <Button asChild variant="brand" size="xl" className="mt-9">
            <a href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer">
              Read &amp; subscribe on Substack <ArrowUpRight aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
        </Reveal>

        <Reveal delay={150}>
          <div className="bg-card-ink rounded-xl border border-border p-6 sm:p-8">
            <div className="doc-label flex items-center justify-between border-b border-border pb-4 text-muted-foreground">
              <span>Build log</span>
              <span>Draft</span>
            </div>
            <ul className="mt-2 divide-y divide-border">
              {log.map((entry) => (
                <li key={entry} className="flex items-center gap-4 py-4">
                  <span aria-hidden="true" className="mark" />
                  <span className="text-xl font-medium tracking-[-0.02em] text-foreground">{entry}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
