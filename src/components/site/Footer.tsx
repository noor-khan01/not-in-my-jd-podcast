import { CONTACT_EMAIL, HANDLE, SOCIAL_LINKS } from "@/config/site";
import { SiteLogo } from "./BrandMark";
import { SocialIcon } from "./SocialIcon";

export function Footer({ questions = false }: { questions?: boolean }) {
  return (
    <footer className="oxblood">
      <div className="mx-auto max-w-[1200px] px-5 pb-10 pt-20 sm:px-8">
        <p className="font-display text-4xl sm:text-6xl">
          See you <em>round the table.</em>
        </p>
        <p className="mt-3 font-hand text-3xl text-apricot">Shei &amp; Noor</p>
        {questions ? (
          <p className="mt-8 text-lg text-muted-foreground">
            Questions?{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-butter underline underline-offset-4">
              {CONTACT_EMAIL}
            </a>
          </p>
        ) : null}

        <div className="mt-12 flex flex-col gap-8 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <SiteLogo tone="butter" className="h-10" />
            <div>
              <p className="eyebrow">{HANDLE}</p>
              <a href="https://notinmyjd.com" className="text-sm text-muted-foreground hover:text-butter">
                notinmyjd.com
              </a>
            </div>
          </div>
          <ul className="flex flex-wrap items-center gap-2" aria-label="Social media">
            {SOCIAL_LINKS.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${HANDLE} on ${s.name} (opens in a new tab)`}
                  className="flex size-11 items-center justify-center rounded-full border border-border text-butter transition-colors hover:bg-butter hover:text-oxblood"
                >
                  <SocialIcon name={s.name} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="doc-label mt-10 text-muted-foreground">© 2026 Not in my JD · Made in London</p>
      </div>
    </footer>
  );
}
