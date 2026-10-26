import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { BuildInPublic } from "@/components/site/BuildInPublic";
import { Footer } from "@/components/site/Footer";
import { GuestSection } from "@/components/site/GuestSection";
import { Hero } from "@/components/site/Hero";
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
    <main>
      <Hero />
      <BuildInPublic />
      <About />
      <GuestSection />
      <Footer />
    </main>
  );
}
