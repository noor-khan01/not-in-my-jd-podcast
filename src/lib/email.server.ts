import { EMAIL_LINK_BASE, SITE_URL, SOCIAL_LINKS, SUBSTACK_URL } from "@/config/site";

const FROM = "Shei & Noor <hello@notinmyjd.com>";
const REPLY_TO = "notinmyjd@gmail.com";
export const ALERT_TO = "notinmyjd@gmail.com";

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function ukTime(d = new Date()): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    dateStyle: "full",
    timeStyle: "short",
  }).format(d);
}

export function firstWord(name: string): string {
  return name.trim().split(/\s+/)[0] ?? name;
}

const href = (n: string) => SOCIAL_LINKS.find((s) => s.name === n)?.href ?? SITE_URL;

function letter(preview: string, inner: string): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>
<body style="margin:0;padding:0;background:#f3ead2;">
<div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3ead2;"><tr><td align="center" style="padding:40px 20px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;color:#4f0d0d;font-family:'DM Sans',Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;">
<tr><td>${inner}</td></tr></table></td></tr></table></body></html>`;
}

const greet = (name: string) =>
  `<p style="font-family:'Playfair Display',Georgia,'Times New Roman',serif;font-size:26px;font-weight:700;margin:0 0 20px;">Hi ${escapeHtml(name)},</p>`;
const p = (html: string) => `<p style="margin:0 0 16px;">${html}</p>`;
const a = (url: string, text: string) => `<a href="${escapeHtml(url)}" style="color:#4f0d0d;text-decoration:underline;">${text}</a>`;
const sign = `<p style="font-family:'Playfair Display',Georgia,serif;font-style:italic;font-size:18px;margin:24px 0 0;">Shei &amp; Noor</p>`;

export function unsubscribeUrl(token: string) {
  return `${EMAIL_LINK_BASE}/unsubscribe?token=${encodeURIComponent(token)}`;
}

export function welcomeEmail(firstName: string, token: string) {
  const unsub = unsubscribeUrl(token);
  const html = letter(
    "Thanks for joining us before episode one.",
    greet(firstName) +
      p("Thanks for joining the waitlist for Not in my Job Description (Not in my JD for short).") +
      p("We're Shei and Noor, the hosts of Not in my JD podcast and every week we'll chat with people in product marketing, product, design, strategy and everything in between about what their job is actually like: the scope, the politics and the work that never makes it onto LinkedIn.") +
      p(`You'll be the first to know when episode one is out. Until then, we're building the whole thing in public on ${a(SUBSTACK_URL, "Substack")}, ${a(href("TikTok"), "TikTok")} and ${a(href("Instagram"), "Instagram")} if you want to follow along.`) +
      p("And if you've ever thought &ldquo;that wasn't in my job description&rdquo;, just hit reply and tell us. It might end up on the show.") +
      sign +
      `<p style="margin:40px 0 0;font-size:12px;color:#4f0d0d;opacity:.7;">You're getting this because you joined the waitlist at notinmyjd.com. ${a(unsub, "Unsubscribe")} anytime.</p>`,
  );
  const text = `Hi ${firstName},

Thanks for joining the waitlist for Not in my Job Description (Not in my JD for short).

We're Shei and Noor, the hosts of Not in my JD podcast and every week we'll chat with people in product marketing, product, design, strategy and everything in between about what their job is actually like: the scope, the politics and the work that never makes it onto LinkedIn.

You'll be the first to know when episode one is out. Until then, we're building the whole thing in public on Substack (${SUBSTACK_URL}), TikTok (${href("TikTok")}) and Instagram (${href("Instagram")}) if you want to follow along.

And if you've ever thought "that wasn't in my job description", just hit reply and tell us. It might end up on the show.

Shei & Noor

You're getting this because you joined the waitlist at notinmyjd.com. Unsubscribe anytime: ${unsub}`;
  return { subject: "You're on the list 🎙️", html, text, unsub };
}

export function guestReplyEmail(firstName: string) {
  const body = "Thanks for applying to come on Not in my JD. We read every application ourselves and will get back to you within two weeks.";
  return {
    subject: "Thanks for applying to be a guest",
    html: letter(body, greet(firstName) + p(body) + sign),
    text: `Hi ${firstName},\n\n${body}\n\nShei & Noor`,
  };
}

export function alertEmail(subject: string, fields: [string, string | null | undefined][]) {
  const rows = fields
    .map(([k, v]) => `<p style="margin:0 0 10px;"><strong>${escapeHtml(k)}:</strong><br>${escapeHtml(v || "—").replace(/\n/g, "<br>")}</p>`)
    .join("");
  return {
    subject,
    html: `<div style="font-family:Arial,sans-serif;font-size:14px;color:#222;">${rows}</div>`,
    text: fields.map(([k, v]) => `${k}: ${v || "—"}`).join("\n"),
  };
}

export async function sendEmail(msg: {
  to: string;
  subject: string;
  html: string;
  text: string;
  headers?: Record<string, string>;
}) {
  const key = process.env["RESEND_API_KEY"];
  if (!key) throw new Error("RESEND_API_KEY is not configured");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, reply_to: REPLY_TO, ...msg, to: [msg.to] }),
  });
  if (!res.ok) throw new Error(`Resend failed [${res.status}]: ${await res.text()}`);
}

/** Never throws: email failures are logged, the form still succeeds. */
export async function safeSend(label: string, msg: Parameters<typeof sendEmail>[0]) {
  try {
    await sendEmail(msg);
    return true;
  } catch (e) {
    console.error(`[email] ${label} failed`, e instanceof Error ? e.message : e);
    return false;
  }
}
