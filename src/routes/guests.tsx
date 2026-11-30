import { createFileRoute } from "@tanstack/react-router";

import { Eyebrow } from "@/components/site/BrandMark";
import { Footer } from "@/components/site/Footer";
import { FormatSection } from "@/components/site/Format";
import { HostsSection } from "@/components/site/Hosts";
import { SiteHeader } from "@/components/site/SiteHeader";

const TITLE = "Guest briefing pack · Not in my JD";
const DESC = "Everything guests need before recording Not in my JD: where, how long, what we'll talk about and what happens after.";

export const Route = createFileRoute("/guests")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Guests,
});

function Guests() {
  return (
    <>
      <SiteHeader
        items={[
          { label: "The show", href: "#show" },
          { label: "Your hosts", href: "#hosts" },
        ]}
        cta={{ label: "Fill in your prep form", href: "#prep" }}
      />
      <main>
        <section className="section-pad mx-auto max-w-[1200px] px-5 sm:px-8">
          <Eyebrow>Not in my JD · for our guests</Eyebrow>
          <h1 className="font-display mt-5 text-5xl sm:text-7xl">Guest briefing pack</h1>
          <p className="mt-6 max-w-xl text-muted-foreground">
            Everything you need before you sit down with us: where, how long, what we'll talk about, and what happens after. Have a read, then fill in your prep form so we can make the episode yours.
          </p>
        </section>
        <FormatSection id="show" eyebrow="01 · The show in 30 seconds" title={<>Same job title. <em>Completely different job.</em></>}>
          Not in my JD is a filmed conversation about what work looks like once you get past the title. Each episode, we sit down with someone doing the work for real, to talk about the choices, detours and people that shaped it, and the part of the job that's unmistakably theirs.
        </FormatSection>
        <HostsSection eyebrow="04 · Your hosts" title={<>Same title. <em>Very different jobs.</em></>} />
      </main>
      <Footer questions />
    </>
  );
}
