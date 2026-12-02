import { socialHref, SUBSTACK_URL } from "@/config/site";

import { Countdown } from "./Countdown";
import { WaitlistForm } from "./WaitlistForm";

const link = "font-semibold text-oxblood underline-offset-4 hover:underline";
const plain = "font-semibold text-oxblood";

export function WaitlistSection() {
  return (
    <section aria-label="Join the waitlist">
      <div className="section-pad mx-auto w-full max-w-xl px-5 sm:px-8">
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
    </section>
  );
}
