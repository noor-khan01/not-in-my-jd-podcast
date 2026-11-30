import { Eyebrow } from "./BrandMark";
import { Reveal } from "./Reveal";

const items = [
  { no: "01", title: "Job titles lie", body: "The same title means five different jobs depending on where you work." },
  { no: "02", title: "Nobody owns the in-between", body: "The work between product, marketing and design lands on whoever cares most." },
  {
    no: "03",
    title: "Two friends, one table",
    body: "In person in London, ~45 minutes, one guest a week. Candid, warm, and a lot less serious than the subject sounds.",
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20 border-t border-border">
      <div className="section-pad mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.1fr_1fr] md:gap-16">
          <Reveal>
            <Eyebrow>01 · About the podcast</Eyebrow>
            <h2 id="about-title" className="font-display mt-5 text-balance text-4xl sm:text-5xl">
              Every job description ends with <em>the same line.</em>
            </h2>
            <p className="mt-6 max-w-lg text-muted-foreground">
              Not in my JD is a filmed conversation about what modern work actually looks like once you get past the
              title. Each week we sit down with someone whose real job has drifted well beyond the one they were hired
              for, and ask how it really works.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <figure className="rounded-lg bg-cream p-6 shadow-card sm:p-8">
              <figcaption className="doc-label flex justify-between border-b border-border pb-4 text-vivacious">
                <span>Job description</span>
                <span>Ref. NIMJD-001</span>
              </figcaption>
              <dl className="mt-5 space-y-5">
                <div className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-3">
                  <dt className="doc-label pt-1 text-muted-foreground">Job title</dt>
                  <dd className="font-medium">Product Marketing Manager</dd>
                </div>
                <div className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-3">
                  <dt className="doc-label pt-1 text-muted-foreground">Reports to</dt>
                  <dd>Head of Product (or Marketing, or both)</dd>
                </div>
                <div className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-3">
                  <dt className="doc-label pt-1 text-muted-foreground">Duties</dt>
                  <dd>
                    <ul className="list-disc space-y-1 pl-5 marker:text-vivacious">
                      <li>Positioning and messaging</li>
                      <li>Launches, enablement, research</li>
                      <li>And other duties as required</li>
                    </ul>
                  </dd>
                </div>
              </dl>
              <p className="mt-6 border-t border-dashed border-border pt-4">
                <span className="font-hand text-2xl">also: design, strategy, events, the deck…</span>
              </p>
            </figure>
          </Reveal>
        </div>

        <ol className="mt-16 grid gap-5 md:grid-cols-3">
          {items.map((item, i) => (
            <Reveal as="li" key={item.no} delay={i * 100}>
              <article className="h-full rounded-lg bg-cream p-6 shadow-card sm:p-7">
                <span className="eyebrow">{item.no}</span>
                <h3 className="font-display mt-6 text-2xl">{item.title}</h3>
                <p className="mt-3 text-muted-foreground">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
