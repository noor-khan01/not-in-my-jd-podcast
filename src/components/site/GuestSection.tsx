import { useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { fieldErrors, guestSchema } from "@/lib/schemas";
import { Field, fieldClass, textareaClass } from "./Field";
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
    const { error } = await supabase
      .from("guest_applications")
      .insert({ ...parsed.data, email: parsed.data.email.toLowerCase() });
    if (error) {
      setStatus("idle");
      setErrors({ form: "Something went wrong on our side. Mind trying again in a moment?" });
      return;
    }
    setStatus("sent");
    setValues(empty);
  }

  return (
    <section id="guest" aria-labelledby="guest-title" className="paper scroll-mt-4">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 sm:px-8 sm:py-32 md:grid-cols-[1fr_1.15fr] md:gap-20">
        <Reveal className="md:sticky md:top-12 md:self-start">
          <p className="doc-label text-muted-foreground">§ 3 · Be a guest</p>
          <h2
            id="guest-title"
            className="font-display mt-5 text-4xl leading-[1.04] text-foreground sm:text-6xl"
          >
            Is your job not in your <span className="italic">JD?</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            We talk to people across startups, scale-ups, corporates and AI-native companies about
            what the work actually is. You&rsquo;re here as a person, not a spokesperson: we&rsquo;ll
            always leave space for the thing <em>you&rsquo;re</em> building on the side, not your
            company&rsquo;s roadmap.
          </p>
          <p className="doc-label mt-10 text-muted-foreground">
            <span className="redline">Spokesperson</span> &nbsp;→&nbsp; Person
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="shadow-paper rounded-3xl border border-border bg-card p-6 sm:p-9">
            {status === "sent" ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-center gap-4 py-16 text-center"
              >
                <span className="bg-sceptre-gradient flex size-12 items-center justify-center rounded-full text-cream">
                  <Check className="size-5" aria-hidden="true" />
                </span>
                <p className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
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
              <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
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
                <Field
                  id="g-not_in_jd"
                  label="What's in your job that isn't in your JD?"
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
                      "Put my hand up"
                    )}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
