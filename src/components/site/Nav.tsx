import { SUBSTACK_URL } from "@/config/site";
import { BrandMark } from "./BrandMark";

export function Nav() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8 sm:py-7"
      >
        <a href="#top" className="wordmark flex items-center gap-2.5 text-lg leading-none text-foreground sm:text-xl">
          <BrandMark className="size-5 sm:size-6" />
          Not in my JD
        </a>
        <ul className="flex items-center gap-4 text-sm text-muted-foreground sm:gap-8">
          <li>
            <a href="#about" className="transition-colors hover:text-foreground">
              About
            </a>
          </li>
          <li>
            <a href="#guest" className="transition-colors hover:text-foreground">
              Be a guest
            </a>
          </li>
          <li>
            <a
              href={SUBSTACK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              Substack
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
