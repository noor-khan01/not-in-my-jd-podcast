import { createFileRoute } from "@tanstack/react-router";

import { BuildInPublic } from "@/components/site/BuildInPublic";
import { Footer } from "@/components/site/Footer";
import { GuestSection } from "@/components/site/GuestSection";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { FormatSection } from "@/components/site/Format";
import { HostsSection } from "@/components/site/Hosts";
import { SiteHeader } from "@/components/site/SiteHeader";
import { WaitlistSection } from "@/components/site/WaitlistSection";
import { SUBSTACK_URL } from "@/config/site";
import { waitlistCountQuery } from "@/lib/waitlist.functions";

const TITLE = "Not in my JD: Same job title. Completely different job.";
const DESCRIPTION =
  "A filmed podcast from London about the roles nobody has properly defined: product marketing, product management, design, strategy and everything in the gaps. Join the waitlist for episode one.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://notinmyjd.com" },
      { property: "og:site_name", content: "Not in my JD" },
      { property: "og:locale", content: "en_GB" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(waitlistCountQuery),
  component: Index,
  errorComponent: ({ error }) => (
    <div role="alert" className="flex min-h-screen items-center justify-center p-8 text-center">
      <p className="text-muted-foreground">
        {error instanceof Error ? error.message : "Something went wrong loading the page."}
      </p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center p-8 text-muted-foreground">
      Page not found.
    </div>
  ),
});

function Index() {
  return (
    <>
    <SiteHeader
      items={[
        { label: "The show", href: "#about" },
        { label: "Hosts", href: "#hosts" },
        { label: "Be a guest", href: "#guest" },
        { label: "Guest pack", to: "/guests" },
        { label: "Substack", href: SUBSTACK_URL, external: true },
      ]}
      cta={{ label: "Get episode one first", href: "#waitlist" }}
    />
    <main>
      <Hero />
      <HostsSection compactTop eyebrow="01 · Your hosts" title={<>Same title. <em>Very different jobs.</em></>} intro="We're both product marketers in London, with the same job title and almost nothing else in common at work. That's the whole reason the show exists." />
      <WaitlistSection />
      <About />
      <FormatSection id="format" eyebrow="03 · The format" title={<>Round one table, <em>once a week.</em></>} />
      <BuildInPublic />
      <GuestSection />
    </main>
    <Footer />
    </>
  );
}
