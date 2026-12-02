import { LAUNCH_LABEL, socialHref, SUBSTACK_URL } from "@/config/site";
import { Eyebrow } from "./BrandMark";
import { Countdown } from "./Countdown";
import { WaitlistForm } from "./WaitlistForm";

const link = "font-semibold text-oxblood underline-offset-4 hover:underline";
const plain = "font-semibold text-oxblood";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title">
      <div className="section-pad mx-auto grid max-w-[1200px] gap-12 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <Eyebrow>{LAUNCH_LABEL}</Eyebrow>
          <h1 id="hero-title" className="font-display mt-5 text-balance text-[2.6rem] sm:text-6xl lg:text-7xl">
            Same job title. <em>Completely different job.</em>
          </h1>
          <p className="font-display mt-8 text-2xl sm:text-3xl">
            <em>“That wasn't in my job description.”</em>
          </p>
          <div className="mt-6 max-w-xl space-y-4 text-muted-foreground">
            <p>Ever had this thought whilst rewriting the sales deck at 11pm, naming a feature nobody can agree on and explaining to leadership what you actually do? Again.</p>
            <p>Welcome to Not in my JD, the podcast for people whose job is genuinely hard to explain. Every week, 2 corporate girls chat with people in product marketing, product, design, strategy and everything in between about what the job is actually like: the scope, the politics and the work that never makes it onto LinkedIn.</p>
            <p>Because the same job title can mean two completely different things, depending on where you sit. We’re here to unpack why, get into the messy realities of corporate life, and have a laugh along the way.</p>
          </div>
        </div>

        <div className="lg:pt-10">
          <div id="waitlist" className="scroll-mt-24 rounded-lg bg-cream p-6 shadow-card sm:p-8">
            <p className="eyebrow">Join the waitlist</p>
            <div className="mt-5">
              <Countdown />
            </div>
            <div className="mt-6">
              <WaitlistForm />
            </div>
          </div>
          <div className="mt-6 space-y-1 text-center text-sm text-muted-foreground">
            <p>
              Available on <span className={plain}>YouTube</span> and <span className={plain}>Spotify</span>
            </p>
            <p>
              Follow along on <a href={socialHref("TikTok")} target="_blank" rel="noopener noreferrer" className={link}>TikTok</a>, <a href={socialHref("Instagram")} target="_blank" rel="noopener noreferrer" className={link}>Instagram</a> and{" "}
              <a href={SUBSTACK_URL} target="_blank" rel="noopener noreferrer" className={link}>Substack</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
