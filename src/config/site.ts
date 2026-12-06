/**
 * Site-wide config for Not in my JD.
 * Change LAUNCH_DATE to an ISO date string (e.g. "2026-12-01T19:00:00Z") to show the countdown.
 * While it is null, the countdown is hidden and a "date TBC" line shows instead.
 */
export const LAUNCH_DATE: string | null = null;

export const SUBSTACK_URL = "https://substack.com/@notinmyjdpodcast";

export const CONTACT_EMAIL = "notinmyjd@gmail.com";
export const HANDLE = "@NotInMyJD";
export const SITE_URL = "https://notinmyjd.com";

/**
 * Base URL for links inside emails (e.g. unsubscribe). Points at the Lovable address
 * until notinmyjd.com is connected to the site, so the links always work.
 * Switch to SITE_URL once the custom domain is live.
 */
export const EMAIL_LINK_BASE = "https://not-in-my-jd-podcast.lovable.app";

/** The "Join N others" line only appears once the waitlist reaches this many people. */
export const WAITLIST_COUNT_THRESHOLD = 25;

export const SOCIAL_LINKS = [
  { name: "Instagram", href: "https://www.instagram.com/notinmyjdpodcast" },
  { name: "TikTok", href: "https://www.tiktok.com/@notinmyjd" },
  { name: "YouTube", href: "https://www.youtube.com/@NotInMyJD" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/notinmyjd" },
  { name: "X", href: "https://x.com/NotInMyJD" },
] as const;

export type SocialName = (typeof SOCIAL_LINKS)[number]["name"];

/** Look up a social profile URL by name, e.g. socialHref("TikTok"). */
export function socialHref(name: SocialName) {
  return SOCIAL_LINKS.find((s) => s.name === name)?.href ?? "";
}

/** Hero eyebrow on the home page. */
export const LAUNCH_LABEL = "Launching January 2027 · London";
