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
    <section id="about" aria-labelledby="about-title" className="paper scroll-mt-4">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-14 md:grid-cols-[1.05fr_1fr] md:gap-20">
          <Reveal>
            <p className="doc-label text-muted-foreground">§ 1 · About the podcast</p>
            <h2
              id="about-title"
              className="font-display mt-5 text-4xl leading-[1.04] text-foreground sm:text-6xl"
            >
              Every job description ends with the same line.
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Not in my JD is a filmed conversation about what modern work actually looks like
              once you get past the title. Each week we sit down with someone whose real job has
              drifted well beyond the one they were hired for, and ask how it really works.
            </p>
          </Reveal>

          {/* The job description as a document */}
          <Reveal delay={150}>
            <figure className="shadow-paper rounded-2xl border border-border bg-card p-6 sm:p-8">
              <figcaption className="doc-label flex items-center justify-between border-b border-border pb-4 text-muted-foreground">
                <span>Job description</span>
                <span>Ref. NIMJD-001</span>
              </figcaption>
              <dl className="mt-5 space-y-4 font-mono text-[0.82rem] leading-relaxed text-foreground sm:text-sm">
                <div className="grid gap-1 sm:grid-cols-[6.5rem_1fr] sm:gap-3">
                  <dt className="text-muted-foreground">Role</dt>
                  <dd>
                    <span className="strike-draw whitespace-nowrap">Product Marketing Manager</span>
                    <span className="ml-2 font-sans text-xs italic text-redline">it depends</span>
                  </dd>
                </div>
                <div className="grid gap-1 sm:grid-cols-[6.5rem_1fr] sm:gap-3">
                  <dt className="text-muted-foreground">Reports to</dt>
                  <dd>Head of Product (or Marketing, or both)</dd>
                </div>
                <div className="grid gap-1 sm:grid-cols-[6.5rem_1fr] sm:gap-3">
                  <dt className="text-muted-foreground">Duties</dt>
                  <dd>
                    <ul className="space-y-1.5">
                      <li>Positioning and messaging</li>
                      <li>Launches, enablement, research</li>
                      <li>
                        <span className="strike-draw whitespace-nowrap">and other duties as required</span>
                      </li>
                    </ul>
                  </dd>
                </div>
              </dl>
              <p className="mt-6 border-t border-dashed border-border pt-4 font-sans text-sm italic text-redline">
                ↳ That last line is the podcast.
              </p>
            </figure>
          </Reveal>
        </div>

        <ol className="mt-20 grid gap-4 sm:gap-5 md:grid-cols-3">
          {items.map((item, i) => (
            <Reveal as="li" key={item.no} delay={i * 120}>
              <article className="group flex h-full flex-col rounded-2xl border border-border bg-card/70 p-6 transition-colors duration-500 hover:bg-card sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="doc-label text-redline">Item {item.no}</span>
                  <span
                    aria-hidden="true"
                    className="flex size-5 items-center justify-center rounded-[4px] border border-input font-mono text-[0.7rem] text-redline"
                  >
                    ✓
                  </span>
                </div>
                <h3 className="font-display mt-8 text-3xl leading-tight text-foreground">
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
          <p className="font-display text-2xl text-foreground">
            Hosted by <span className="italic">Shei &amp; Noor.</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
