import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { Eyebrow } from "@/components/site/BrandMark";
import { Footer } from "@/components/site/Footer";
import { SiteHeader } from "@/components/site/SiteHeader";
import { CONTACT_EMAIL } from "@/config/site";
import { unsubscribeFn } from "@/lib/forms.functions";

export const Route = createFileRoute("/unsubscribe")({
  validateSearch: z.object({ token: z.string().optional() }),
  head: () => ({ meta: [{ title: "Unsubscribe · Not in my JD" }, { name: "robots", content: "noindex" }] }),
  component: Unsubscribe,
});

function Unsubscribe() {
  const { token } = Route.useSearch();
  const [state, setState] = useState<"working" | "done" | "error">("working");

  useEffect(() => {
    if (!token) {
      setState("error");
      return;
    }
    unsubscribeFn({ data: { token } })
      .then((r) => setState(r.ok ? "done" : "error"))
      .catch(() => setState("error"));
  }, [token]);

  return (
    <>
      <SiteHeader items={[{ label: "Home", to: "/" }]} cta={{ label: "Get episode one first", href: "/#waitlist" }} />
      <main className="section-pad mx-auto max-w-2xl px-5 sm:px-8" aria-live="polite">
        <Eyebrow>Waitlist</Eyebrow>
        {state === "working" ? (
          <h1 className="font-display mt-5 text-4xl font-bold sm:text-5xl">Just a moment…</h1>
        ) : state === "done" ? (
          <h1 className="font-display mt-5 text-4xl font-bold sm:text-5xl">
            You're unsubscribed. <em>Sorry to see you go.</em>
          </h1>
        ) : (
          <>
            <h1 className="font-display mt-5 text-4xl font-bold sm:text-5xl">That link didn't work.</h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-oxblood underline-offset-4 hover:underline">
                {CONTACT_EMAIL}
              </a>{" "}
              and we'll take you off the list.
            </p>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
