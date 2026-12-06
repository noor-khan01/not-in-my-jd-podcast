import { useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { applyGuestFn } from "@/lib/forms.functions";
import { fieldErrors, guestSchema } from "@/lib/schemas";
import { Field, lineFieldClass as fieldClass, lineTextareaClass as textareaClass } from "./Field";
import { Link } from "@tanstack/react-router";
import { Eyebrow } from "./BrandMark";
import { Reveal } from "./Reveal";

const empty = {
  full_name: "",
  email: "",
  role_title: "",
  company: "",
  linkedin_url: "",
  not_in_jd: "",
  side_project: "",
};

type Key = keyof typeof empty;
type Errors = Partial<Record<Key | "form", string>>;

export function GuestSection() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "sent">("idle");

  const set = (key: Key) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  const a11y = (key: Key) => ({
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `g-${key}-error` : undefined,
  });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = guestSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }
    setErrors({});
    setStatus("submitting");
    // Saves the application and sends the reply + our alert on the server.
    const result = await applyGuestFn({ data: parsed.data }).catch(() => ({ status: "error" as const }));
    if (result.status !== "sent") {
      setStatus("idle");
      setErrors({ form: "Something went wrong on our side. Mind trying again in a moment?" });
      return;
    }
    setStatus("sent");
    setValues(empty);
  }

  return (
    <section id="guest" aria-labelledby="guest-title" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 sm:px-8 sm:py-32 md:grid-cols-[1fr_1.15fr] md:gap-20">
        <Reveal className="md:sticky md:top-12 md:self-start">
          <Eyebrow>04 · Be a guest</Eyebrow>
          <h2
            id="guest-title"
            className="font-display mt-6 text-balance text-4xl font-bold leading-[1.02] text-foreground sm:text-6xl"
          >
            Is your job not in your JD?
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            Ever find yourself doing a job that looks nothing like the one you signed up for?
            <br /><br />
            We talk to people across startups, scale-ups, corporates and AI-native companies about what their jobs actually entail - the work that never makes it into the JD, the responsibilities nobody warned them about and what the role looks like behind the title.
            <br /><br />
            Fancy joining us as a guest? Fill out the form and tell us a bit about yourself.
          </p>
          <Link to="/guests" className="mt-8 inline-flex min-h-12 items-center rounded-full border-[1.5px] border-oxblood px-6 font-medium text-oxblood hover:bg-secondary">
            Read the guest briefing pack →
          </Link>
          <p className="mt-12 flex flex-col items-start gap-1.5 text-lg text-foreground">
            <span className="font-hand origin-left -rotate-2 text-[1.6rem] leading-[1.05] text-pen">
              {"\n"}
            </span>
            <span className="strike-draw">{"\n"}</span>
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-lg bg-cream shadow-card">
            <div className="doc-label flex items-center justify-between gap-4 border-b border-border px-6 py-4 text-muted-foreground sm:px-9">
              <span>APPLY TO BE A GUEST</span>
              <span className="hidden sm:inline">{"\n"}</span>
            </div>
            <div className="p-6 sm:p-9">
            {status === "sent" ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-center gap-4 py-16 text-center"
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-oxblood text-butter">
                  <Check className="size-5" aria-hidden="true" />
                </span>
                <p className="font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl">
                  Thank you!
                </p>
                <p className="max-w-xs leading-relaxed text-muted-foreground">
                  We read every one and we&rsquo;ll be in touch.
                </p>
                <Button variant="quiet" className="mt-4" onClick={() => setStatus("idle")}>
                  Send another
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
                <p className="doc-label text-foreground sm:col-span-2">Part A: About you</p>
                <Field id="g-full_name" label="Full name" required error={errors.full_name}>
                  <Input
                    id="g-full_name"
                    autoComplete="name"
                    className={fieldClass}
                    value={values.full_name}
                    onChange={set("full_name")}
                    maxLength={120}
                    {...a11y("full_name")}
                  />
                </Field>
                <Field id="g-email" label="Email" required error={errors.email}>
                  <Input
                    id="g-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    className={fieldClass}
                    value={values.email}
                    onChange={set("email")}
                    maxLength={255}
                    {...a11y("email")}
                  />
                </Field>
                <Field
                  id="g-role_title"
                  label="Current role / title"
                  required
                  error={errors.role_title}
                  className="sm:col-span-2"
                >
                  <Input
                    id="g-role_title"
                    autoComplete="organization-title"
                    placeholder="What it says on LinkedIn"
                    className={fieldClass}
                    value={values.role_title}
                    onChange={set("role_title")}
                    maxLength={160}
                    {...a11y("role_title")}
                  />
                </Field>
                <Field id="g-company" label="Company" hint="Optional" error={errors.company}>
                  <Input
                    id="g-company"
                    autoComplete="organization"
                    className={fieldClass}
                    value={values.company}
                    onChange={set("company")}
                    maxLength={160}
                    {...a11y("company")}
                  />
                </Field>
                <Field
                  id="g-linkedin_url"
                  label="LinkedIn URL"
                  hint="Optional"
                  error={errors.linkedin_url}
                >
                  <Input
                    id="g-linkedin_url"
                    type="url"
                    inputMode="url"
                    placeholder="linkedin.com/in/…"
                    className={fieldClass}
                    value={values.linkedin_url}
                    onChange={set("linkedin_url")}
                    maxLength={300}
                    {...a11y("linkedin_url")}
                  />
                </Field>
                <p className="doc-label mt-2 border-t border-border pt-6 text-foreground sm:col-span-2">
                  Part B: Duties not listed
                </p>
                <Field
                  id="g-not_in_jd"
                  label={<>GIVE US A BRIEF DESCRIPTION ABOUT YOURSELF AND ANYTHING EXCITING YOU'D LIKE TO SHARE IN THE PODCAST&nbsp;*<br />(REQUIRED)</>}
                  required
                  error={errors.not_in_jd}
                  className="sm:col-span-2"
                >
                  <Textarea
                    id="g-not_in_jd"
                    className={textareaClass}
                    value={values.not_in_jd}
                    onChange={set("not_in_jd")}
                    maxLength={2000}
                    {...a11y("not_in_jd")}
                  />
                </Field>
                <Field
                  id="g-side_project"
                  label="Anything of yours you'd like space for?"
                  hint="Optional"
                  error={errors.side_project}
                  className="sm:col-span-2"
                >
                  <Textarea
                    id="g-side_project"
                    placeholder="A newsletter, a side project, a thing you make…"
                    className={textareaClass}
                    value={values.side_project}
                    onChange={set("side_project")}
                    maxLength={2000}
                    {...a11y("side_project")}
                  />
                </Field>
                {errors.form ? (
                  <p role="alert" className="text-sm text-destructive sm:col-span-2">
                    {errors.form}
                  </p>
                ) : null}
                <div className="sm:col-span-2">
                  <Button
                    type="submit"
                    variant="brand"
                    size="xl"
                    className="w-full sm:w-auto"
                    disabled={status === "submitting"}
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="animate-spin" aria-hidden="true" /> Sending…
                      </>
                    ) : (
                      "I want to be a guest"
                    )}
                  </Button>
                  <p className="mt-4 text-xs">
                    <Link to="/privacy" className="text-muted-foreground underline underline-offset-4 hover:text-oxblood">How we use your details</Link>
                  </p>
                </div>
              </form>
            )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
