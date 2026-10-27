import { Countdown } from "./Countdown";
import { Nav } from "./Nav";
import { WaitlistForm } from "./WaitlistForm";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="bg-hero grain relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* Soft blush → apricot aura behind the headline */}
      <div
        aria-hidden="true"
        className="bg-aura animate-glow-drift pointer-events-none absolute left-1/2 top-4 h-[30rem] w-[44rem] max-w-[140vw] -translate-x-1/2 rounded-full blur-3xl sm:top-10 sm:h-[36rem] sm:w-[56rem]"
      />
      <Nav />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 pb-16 pt-28 text-center sm:px-8 sm:pt-36">
        <p className="animate-in fade-in slide-in-from-bottom-2 inline-flex items-center gap-2.5 rounded-full border border-border bg-secondary px-4 py-1.5 text-xs text-muted-foreground backdrop-blur-sm duration-700 sm:text-sm">
          <span aria-hidden="true" className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-dusty opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-dusty" />
          </span>
          Launching soon
        </p>

        <h1
          id="hero-title"
          className="font-display animate-in fade-in slide-in-from-bottom-3 mt-8 text-balance text-[2.5rem] font-bold leading-[0.98] text-foreground duration-1000 sm:text-6xl md:text-7xl"
        >
          <span className="block">Same job title.</span>
          <span className="block text-dusty">Completely different job.</span>
        </h1>

        <div className="animate-in fade-in slide-in-from-bottom-3 mt-6 max-w-xl space-y-4 text-base leading-relaxed text-muted-foreground duration-1000 sm:text-lg">
          <p className="text-xl font-semibold tracking-[-0.02em] text-paper sm:text-2xl">“That wasn't in my job description.”</p>
          <p>Ever had this thought whilst rewriting the sales deck at 11pm, naming a feature nobody can agree on and explaining to leadership what you actually do? Again.</p>
          <p>Welcome to Not in my JD, the podcast for people whose job is genuinely hard to explain. Every week, 2 corporate girls chat with people in product marketing, product, design, strategy and everything in between about what the job is actually like: the scope, the politics and the work that never makes it onto LinkedIn.</p>
          <p>Because the same job title can mean two completely different things, depending on where you sit. We’re here to unpack why, get into the messy realities of corporate life, and have a laugh along the way.</p>
        </div>
        <p className="mt-3 font-mono text-[0.7rem] text-muted-foreground/80">{"\n"}</p>

        <p className="mt-10 flex items-center justify-center gap-3 text-xl font-semibold tracking-[-0.02em] text-paper sm:text-[1.6rem]">
          <span aria-hidden="true" className="mark" />
          <span>
            Hosted by <span className="text-dusty">Shei &amp; Noor</span>
          </span>
        </p>

        <div className="animate-in fade-in mt-6 w-full duration-1000">
          <Countdown />
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-4 mt-8 w-full duration-1000">
          <WaitlistForm />
        </div>

        <div className="mt-6 space-y-1 text-center text-sm font-semibold text-muted-foreground">
          <p>
            Available on{" "}
            <a href="#" className="text-snow underline-offset-4 transition-colors hover:underline">YouTube</a>{" "}
            and{" "}
            <a href="#" className="text-snow underline-offset-4 transition-colors hover:underline">Spotify</a>
          </p>
          <p>
            Follow along on{" "}
            <a href="#" className="text-snow underline-offset-4 transition-colors hover:underline">TikTok</a>,{" "}
            <a href="#" className="text-snow underline-offset-4 transition-colors hover:underline">Instagram</a>{" "}
            and{" "}
            <a href="#" className="text-snow underline-offset-4 transition-colors hover:underline">LinkedIn</a>
          </p>
        </div>
      </div>

    </section>
  );
}
