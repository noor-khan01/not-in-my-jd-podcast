import { LAUNCH_LABEL } from "@/config/site";
import { Eyebrow } from "./BrandMark";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title">
      <div className="section-pad mx-auto max-w-[1200px] px-5 sm:px-8">
        <Eyebrow>{LAUNCH_LABEL}</Eyebrow>
        <h1 id="hero-title" className="font-display mt-5 text-balance text-[2.6rem] sm:text-6xl lg:text-7xl">
          Same job title. <em>Completely different job.</em>
        </h1>
        <p className="font-display mt-8 text-2xl sm:text-3xl">
          <em>“That wasn't in my job description.”</em>
        </p>
        <div className="mt-6 max-w-2xl space-y-4 text-muted-foreground">
          <p>Ever had this thought whilst rewriting the sales deck at 11pm, naming a feature nobody can agree on and explaining to leadership what you actually do? Again.</p>
          <p>Welcome to Not in my JD, the podcast for people whose job is genuinely hard to explain. Every week, 2 corporate girls chat with people in product marketing, product, design, strategy and everything in between about what the job is actually like: the scope, the politics and the work that never makes it onto LinkedIn.</p>
          <p>Because the same job title can mean two completely different things, depending on where you sit. We’re here to unpack why, get into the messy realities of corporate life, and have a laugh along the way.</p>
        </div>
      </div>
    </section>
  );
}
