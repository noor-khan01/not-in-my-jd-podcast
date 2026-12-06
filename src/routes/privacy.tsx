import { createFileRoute } from "@tanstack/react-router";

import { Eyebrow } from "@/components/site/BrandMark";
import { Footer } from "@/components/site/Footer";
import { SiteHeader } from "@/components/site/SiteHeader";
import { CONTACT_EMAIL } from "@/config/site";

const TITLE = "Privacy · Not in my JD";
const DESC = "How Not in my JD uses your details when you join the waitlist or apply to be a guest.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <>
      <SiteHeader items={[{ label: "Home", to: "/" }]} cta={{ label: "Get episode one first", href: "/#waitlist" }} />
      <main className="section-pad mx-auto max-w-2xl px-5 sm:px-8">
        <Eyebrow>Privacy</Eyebrow>
        <h1 className="font-display mt-5 text-4xl font-bold leading-[1.05] text-foreground sm:text-6xl">
          Your details and Not in my JD
        </h1>
        <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p>
            We're Shei and Noor, the hosts of Not in my JD. When you join the waitlist, we keep your first name and email so we can tell you when the show launches. When you apply to be a guest, we keep the details you give us so we can get back to you about the show.
          </p>
          <p>
            We only use them for the podcast. We never sell them or share them with sponsors. We keep waitlist details until you unsubscribe and guest applications for up to 12 months.
          </p>
          <p>
            Want your details changed or deleted? Email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-oxblood underline-offset-4 hover:underline">{CONTACT_EMAIL}</a>{" "}
            and we'll do it.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
