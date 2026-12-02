# Not in my JD podcast

Build a single-page pre-launch landing page for a podcast called **Not in my JD** (handle @NotInMyJD, domain notinmyjd.com, contact notinmyjd@gmail.com). Hosts: Shei and Noor. No episodes are out yet: the page's job is to build hype and an audience before launch, in a "build in public" style.

## Layout reference
Base the structure on a classic dark "coming soon / waitlist" page: full-viewport dark hero, a small pill badge at the top ("Get early access" style), a big bold centred headline over two lines, a short two-line subhead, a countdown row (DAYS : HOURS : MIN : SEC in big numerals with small tracked caps labels), then a rounded bordered card holding the signup form (name field, email field, full-width light button) with a small "Join N others" line underneath. Subtle radial glows in the background. It doesn't have to match exactly; extend it into a short scrolling page with the sections below.

## Brand (follow closely)
- Brand filter: **Understated · Deliberate · Off-duty.** Intimate but elevated, like a neighbourhood wine bar or a quiet, expensive basics brand. Not flashy, no joke palettes, no slogan-tee energy, no corporate/LinkedIn voice.
- Visual world: **the job description as a document.** Use redlines, strikethrough and editor's marks sparingly as the signature device, e.g. a struck-through job title, or the phrase "and other duties as required" crossed out in a thin burgundy line. Keep it tasteful.
- Palette "Sandshell & sceptre". Ramp light→dark: #f7f2e8, #d8cdbb, #ab8f76, #8a2a34, #640316. Use a very dark near-black/oxblood ground (e.g. #1a0608) for the hero to keep the dark reference feel, with sandshell #d8cdbb / cream #f7f2e8 text and sceptre red #8a2a34 / #640316 as the accent. **Gradients are wanted** but soft and tonal (neighbouring steps of the same ramp, e.g. a slow #640316 → #1a0608 glow), never a rainbow jump. No yellow.
- Type: a refined editorial serif for display headlines (e.g. Instrument Serif or Fraunces) paired with a clean sans for body/UI (e.g. DM Sans or Inter). A monospaced or typewriter accent is OK for small "document" labels (field labels, JD line items).
- Tone of copy: warm, candid, a little playful; British English; relatable beats impressive.

## Sections & copy
1. **Nav (minimal):** wordmark "Not in my JD" left; links: About · Be a guest · Substack.
2. **Hero:** pill badge "Launching soon · London". Headline: "Same job title. Completely different job." Subhead: "A filmed podcast about the roles nobody has properly defined: product marketing, product management, design, strategy and everything in the gaps. Be the first to know when episode one drops." Then the **waitlist form** (first name, email, button "Get episode one first"). On success show a friendly inline confirmation ("You're on the list. We'll tell you the minute episode one is out.").
   - **Countdown:** make it driven by a single `LAUNCH_DATE` constant in config. The launch date is NOT set yet, so default it to `null`, and when null hide the countdown and show the line "Episode one: date TBC, sign up to hear first" in its place.
   - **"Join N others":** show the real count from the database, and hide the line entirely while the count is under 25. Never fake a number.
3. **About the podcast:** short intro, then three small cards styled like JD line items:
   - "Job titles lie": the same title means five different jobs depending on where you work.
   - "Nobody owns the in-between": the work between product, marketing and design lands on whoever cares most.
   - "Two friends, one table": in person in London, ~45 minutes, one guest a week. Candid, warm, and a lot less serious than the subject sounds.
   Plus one line: "On YouTube and Spotify, with clips on Instagram, TikTok and LinkedIn." and the host line "Hosted by Shei & Noor."
4. **Follow the build (Substack):** heading "We're building this in public." Copy: "Before a single episode goes out, we're writing up every step: naming it, the brand, the kit, the first guests, the mistakes. Subscribe on Substack to follow along." Button "Read & subscribe on Substack" linking to a `SUBSTACK_URL` constant (placeholder `https://notinmyjd.substack.com` for now, opens in new tab).
5. **Be a guest:** heading "Is your job not in your JD?" Copy: "We talk to people across startups, scale-ups, corporates and AI-native companies about what the work actually is. You're here as a person, not a spokesperson: we'll always leave space for the thing *you're* building on the side, not your company's roadmap." Form fields: full name*, email*, current role/title*, company (optional), LinkedIn URL (optional), "What's in your job that isn't in your JD?"* (textarea), "Anything of yours you'd like space for?" (optional textarea). Button "Put my hand up". Success: "Thank you! We read every one and we'll be in touch."
6. **Footer:** @NotInMyJD with icon links (Instagram, TikTok, YouTube, LinkedIn, X; use placeholder hrefs to the @NotInMyJD handles), notinmyjd@gmail.com, "© 2026 Not in my JD · Made in London".

## Backend
Enable Lovable Cloud and store submissions in two tables: `waitlist` (first_name, email unique, created_at) and `guest_applications` (all fields above + created_at). Validate emails, handle duplicate waitlist emails gracefully ("You're already on the list ✨"), add RLS so the public can only insert (and read only an aggregate count for the waitlist number), not read rows.

## Quality
Fully responsive (great on mobile, since most traffic will come from Instagram/LinkedIn), accessible labels and contrast, smooth subtle scroll fade-ins, proper meta title/description and OG tags ("Not in my JD: Same job title. Completely different job.").

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://not-in-my-jd-podcast.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4bf3bbaa-21a1-4687-bed0-5bbf38b831f0).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
