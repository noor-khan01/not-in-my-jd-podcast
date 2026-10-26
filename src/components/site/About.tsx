import { SectionLabel } from "./BrandMark";
import { Reveal } from "./Reveal";

const items = [
  {
    no: "01",
    title: "Job titles lie",
    body: "The same title means five different jobs depending on where you work.",
  },
  {
    no: "02",
    title: "Nobody owns the in-between",
    body: "The work between product, marketing and design lands on whoever cares most.",
  },
  {
    no: "03",
    title: "Two friends, one table",
    body: "In person in London, ~45 minutes, one guest a week. Candid, warm, and a lot less serious than the subject sounds.",
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="rose-field scroll-mt-4">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-14 md:grid-cols-[1.05fr_1fr] md:gap-20">
          <Reveal>
            <SectionLabel>Section 1: About the podcast</SectionLabel>
            <h2
              id="about-title"
              className="font-display mt-6 text-balance text-4xl font-bold leading-[1.02] text-foreground sm:text-6xl"
            >
              Every job description ends with the same line.
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Not in my JD is a filmed conversation about what modern work actually looks like
              once you get past the title. Each week we sit down with someone whose real job has
              drifted well beyond the one they were hired for, and ask how it really works.
            </p>
          </Reveal>

          {/* The job description as a printed document */}
          <Reveal delay={150}>
            <figure className="paper shadow-paper rotate-[0.6deg] rounded-[6px] p-6 sm:p-8">
              <figcaption className="doc-label flex items-center justify-between border-b border-border pb-4 text-muted-foreground">
                <span>Job description</span>
                <span>Ref. NIMJD-001</span>
              </figcaption>
              <dl className="mt-5 space-y-5 text-[0.95rem] leading-relaxed text-foreground">
                <div className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-3">
                  <dt className="doc-label pt-1 text-muted-foreground">Job title</dt>
                  <dd className="flex flex-col items-start gap-1">
                    <span className="font-hand origin-left -rotate-1 text-[1.45rem] leading-[1.05] text-pen">
                      also: design, strategy, events, the deck…
                    </span>
                    <span className="strike-draw whitespace-nowrap font-medium">
                      Product Marketing Manager
                    </span>
                  </dd>
                </div>
                <div className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-3">
                  <dt className="doc-label pt-1 text-muted-foreground">Reports to</dt>
                  <dd>Head of Product (or Marketing, or both)</dd>
                </div>
                <div className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-3">
                  <dt className="doc-label pt-1 text-muted-foreground">Duties</dt>
                  <dd>
                    <ul className="space-y-1.5">
                      {["Positioning and messaging", "Launches, enablement, research", "See above"].map(
                        (d) => (
                          <li key={d} className="flex items-center gap-3">
                            <span aria-hidden="true" className="mark w-3" />
                            {d}
                          </li>
                        ),
                      )}
                    </ul>
                  </dd>
                </div>
              </dl>
              <p className="doc-label mt-6 flex justify-between gap-4 border-t border-dashed border-border pt-4 text-muted-foreground">
                <span>Section 4: Duties and responsibilities</span>
                <span className="whitespace-nowrap">p. 1/1</span>
              </p>
            </figure>
          </Reveal>
        </div>

        <ol className="mt-20 grid gap-4 sm:gap-5 md:grid-cols-3">
          {items.map((item, i) => (
            <Reveal as="li" key={item.no} delay={i * 120}>
              <article className="flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-colors duration-500 hover:bg-secondary sm:p-7">
                <span className="doc-label flex items-center gap-3 text-muted-foreground">
                  <span aria-hidden="true" className="mark" />
                  Item {item.no}
                </span>
                <h3 className="font-display mt-8 text-2xl font-semibold leading-tight text-foreground sm:text-[1.7rem]">
                  {item.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="text-muted-foreground">
            On YouTube and Spotify, with clips on Instagram, TikTok and LinkedIn.
          </p>
          <p className="font-display text-xl font-semibold text-foreground">
            Hosted by Shei &amp; Noor.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
