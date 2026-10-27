import { CONTACT_EMAIL, HANDLE, SOCIAL_LINKS } from "@/config/site";
import { BrandMark } from "./BrandMark";
import { SocialIcon } from "./SocialIcon";

export function Footer() {
  return (
    <footer className="bg-dark-ground grain relative overflow-hidden border-t border-border">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-20 sm:px-8">
        <p className="wordmark flex items-center gap-4 text-[3.1rem] leading-none text-foreground sm:gap-6 sm:text-8xl md:text-9xl">
          <BrandMark className="size-10 sm:size-20 md:size-24" />
          <span>
            Not in my <span className="text-dusty">JD</span>
          </span>
        </p>

        <div className="mt-12 flex flex-col gap-8 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2">
            <p className="font-mono text-sm text-foreground">{HANDLE}</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
          <ul className="flex items-center gap-2" aria-label="Social media">
            {SOCIAL_LINKS.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${HANDLE} on ${s.name} (opens in a new tab)`}
                  className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors duration-300 hover:border-dusty hover:bg-dusty hover:text-ink"
                >
                  <SocialIcon name={s.name} className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="doc-label mt-10 text-muted-foreground/80">
          © 2026 Not in my JD · Made in London
        </p>
      </div>
    </footer>
  );
}
