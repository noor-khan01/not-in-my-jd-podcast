import { z } from "zod";

const email = z
  .string()
  .trim()
  .min(1, { message: "We'll need your email" })
  .max(255, { message: "That email is a bit long" })
  .email({ message: "That doesn't look like an email address" });

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, { message: `Keep it under ${max} characters` })
    .optional()
    .transform((v) => (v ? v : null));

export const waitlistSchema = z.object({
  first_name: z
    .string()
    .trim()
    .min(1, { message: "What should we call you?" })
    .max(80, { message: "Keep it under 80 characters" }),
  email,
});

export const guestSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(1, { message: "Your name, please" })
    .max(120, { message: "Keep it under 120 characters" }),
  email,
  role_title: z
    .string()
    .trim()
    .min(1, { message: "What's on your business card?" })
    .max(160, { message: "Keep it under 160 characters" }),
  company: optionalText(160),
  linkedin_url: z
    .string()
    .trim()
    .max(300, { message: "That link is a bit long" })
    .optional()
    .transform((v) => (v ? (/^https?:\/\//i.test(v) ? v : `https://${v}`) : null))
    .refine((v) => v === null || /^https?:\/\/[^\s]+\.[^\s]+/i.test(v), {
      message: "That doesn't look like a link",
    }),
  not_in_jd: z
    .string()
    .trim()
    .min(1, { message: "This is the good bit, tell us" })
    .max(2000, { message: "Keep it under 2,000 characters" }),
  side_project: optionalText(2000),
});

export type WaitlistInput = z.input<typeof waitlistSchema>;
export type GuestInput = z.input<typeof guestSchema>;

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
