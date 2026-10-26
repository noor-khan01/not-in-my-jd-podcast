import { Countdown } from "./Countdown";
import { Nav } from "./Nav";
import { WaitlistForm } from "./WaitlistForm";

/** "Not in the ~~Job Description~~ my JD" — the long form being edited, on a paper slip. */
function RedlineLockup() {
  return (
    <p className="paper shadow-slip mt-8 inline-block -rotate-1 rounded-[4px] px-4 pb-2.5 pt-7 text-left sm:px-5 sm:pt-8">
      <span className="sr-only">Not in my JD (short for Not in the Job Description)</span>
      <span aria-hidden="true" className="relative block text-[0.95rem] font-medium tracking-[-0.01em] text-foreground sm:text-lg">
        Not in the <span className="strike-load">Job Description</span>
        <span className="font-hand hand-load absolute -top-7 right-1 text-[1.6rem] leading-none text-pen sm:-top-8 sm:text-[1.9rem]">
          my JD
        </span>
      </span>
    </p>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="bg-hero grain relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* Slow cocoa glow */}
      <div
        aria-hidden="true"
        className="bg-glow animate-glow-drift pointer-events-none absolute -top-40 left-1/2 h-[42rem] w-[60rem] -translate-x-1/2 rounded-full blur-3xl"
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

        <RedlineLockup />

        <h1
          id="hero-title"
          className="font-display animate-in fade-in slide-in-from-bottom-3 mt-8 text-balance text-[2.5rem] font-bold leading-[0.98] text-foreground duration-1000 sm:text-6xl md:text-7xl"
        >
          <span className="block">Same job title.</span>
          <span className="block text-dusty">Completely different job.</span>
        </h1>

        <p className="animate-in fade-in slide-in-from-bottom-3 mt-6 max-w-xl text-base leading-relaxed text-muted-foreground duration-1000 sm:text-lg">
          {`So your job title says one thing. Your actual job says product, marketing, sales enablement, part-time therapist and whoever gets the email when the launch breaks.\n\n\n\nSound familiar?\n\n\n\n\nNot In My JD is a podcast for everyone whose job description stopped being accurate about three weeks into their roles. Each week, two corporate girls pour something, shut the door and ask people in product marketing, product management, design, strategy and every blurry bit in between the question nobody answers on LinkedIn: what do you actually do?\n\nStartups, scale-ups, big corporates, AI-native companies. Same title, wildly different jobs. No frameworks, no “let’s circle back,” no five-step anything. Just the honest version: what they own, what nobody sees, and what nobody warned them about.\n\nPull up a chair. It’s not in the job description, but it’s definitely in the episode.\n`}
        </p>
        <p className="mt-3 font-mono text-[0.7rem] text-muted-foreground/80">{"\n"}</p>

        <div className="animate-in fade-in mt-10 w-full duration-1000">
          <Countdown />
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-4 mt-8 w-full duration-1000">
          <WaitlistForm />
        </div>

        <p className="mt-8 flex items-center gap-3 text-lg font-semibold tracking-[-0.02em] text-paper sm:text-[1.3rem]">
          <span aria-hidden="true" className="mark" />
          Hosted by <span className="text-dusty">Shei &amp; Noor</span>
        </p>
      </div>

      <a
        href="#about"
        className="doc-label relative z-10 mx-auto mb-8 hidden items-center gap-3 text-muted-foreground/70 transition-colors hover:text-foreground sm:flex"
      >
        <span aria-hidden="true" className="mark" />
        Read the job description
      </a>
    </section>
  );
}
