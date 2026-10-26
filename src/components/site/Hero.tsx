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
      {/* Slow tonal glows */}
      <div
        aria-hidden="true"
        className="bg-glow animate-glow-drift pointer-events-none absolute -top-40 left-1/2 h-[42rem] w-[60rem] -translate-x-1/2 rounded-full blur-3xl"
      />
      <Nav />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-5 pb-16 pt-28 text-center sm:px-8 sm:pt-36">
        <p className="animate-in fade-in slide-in-from-bottom-2 inline-flex items-center gap-2.5 rounded-full border border-border bg-secondary px-4 py-1.5 text-xs text-muted-foreground backdrop-blur-sm duration-700 sm:text-sm">
          <span aria-hidden="true" className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-redline opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-redline" />
          </span>
          Launching soon · London
        </p>

        <h1
          id="hero-title"
          className="font-display animate-in fade-in slide-in-from-bottom-3 mt-7 text-balance text-[2.4rem] leading-[1] min-[420px]:text-[2.8rem] text-foreground duration-1000 sm:text-7xl md:text-[5.5rem]"
        >
          Same job title.
          <br />
          <span className="italic text-sand">Completely different job.</span>
        </h1>

        <p className="animate-in fade-in slide-in-from-bottom-3 mt-6 max-w-xl text-base leading-relaxed text-muted-foreground duration-1000 sm:text-lg">
          A filmed podcast about the roles nobody has properly defined: product marketing, product
          management, design, strategy and everything in the gaps. Be the first to know when
          episode one drops.
        </p>

        <div className="animate-in fade-in mt-10 w-full duration-1000">
          <Countdown />
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-4 mt-8 w-full duration-1000">
          <WaitlistForm />
        </div>
      </div>

      <a
        href="#about"
        className="doc-label relative z-10 mx-auto mb-8 hidden text-muted-foreground/70 transition-colors hover:text-foreground sm:block"
      >
        Read the job description ↓
      </a>
    </section>
  );
}
