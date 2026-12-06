import { useState, type FormEvent } from "react";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Check, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { joinWaitlistFn } from "@/lib/forms.functions";
import { shouldShowWaitlistCount } from "@/lib/launch";
import { fieldErrors, waitlistSchema } from "@/lib/schemas";
import { waitlistCountQuery } from "@/lib/waitlist.functions";
import { Link } from "@tanstack/react-router";
import { Field, fieldClass } from "./Field";

type Status = "idle" | "submitting" | "joined" | "already";
type Errors = Partial<Record<"first_name" | "email" | "form", string>>;

export function WaitlistForm() {
  const queryClient = useQueryClient();
  const { data } = useSuspenseQuery(waitlistCountQuery);
  const [values, setValues] = useState({ first_name: "", email: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const parsed = waitlistSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(fieldErrors(parsed.error));
      return;
    }
    setErrors({});
    setStatus("submitting");
    // Saves the sign-up and sends the welcome email + our alert on the server.
    const result = await joinWaitlistFn({ data: parsed.data }).catch(() => ({ status: "error" as const }));
    if (result.status !== "joined") {
      if (result.status === "already") {
        setStatus("already");
        return;
      }
      setStatus("idle");
      setErrors({ form: "Something went wrong on our side. Mind trying again in a moment?" });
      return;
    }
    setStatus("joined");
    void queryClient.invalidateQueries({ queryKey: waitlistCountQuery.queryKey });
  }

  const done = status === "joined" || status === "already";
  const count = data.count;

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="">
        {done ? (
          <div role="status" aria-live="polite" className="flex flex-col items-center gap-4 py-6 text-center">
            <span className="flex size-11 items-center justify-center rounded-full bg-oxblood text-butter">
              <Check className="size-5" aria-hidden="true" />
            </span>
            <p className="font-display text-2xl leading-tight text-foreground sm:text-3xl">
              {status === "already" ? "You're already on the list ✨" : "You're on the list."}
            </p>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              {status === "already"
                ? "No need to sign up twice. We'll be in touch when episode one is out."
                : "We'll tell you the minute episode one is out."}
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4 text-left">
            <Field id="wl-name" label="First name" required error={errors.first_name}>
              <Input
                id="wl-name"
                name="first_name"
                autoComplete="given-name"
                placeholder="Your first name"
                className={fieldClass}
                value={values.first_name}
                onChange={(e) => setValues((v) => ({ ...v, first_name: e.target.value }))}
                aria-invalid={Boolean(errors.first_name)}
                aria-describedby={errors.first_name ? "wl-name-error" : undefined}
                maxLength={80}
              />
            </Field>
            <Field id="wl-email" label="Email" required error={errors.email}>
              <Input
                id="wl-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@somewhere.com"
                className={fieldClass}
                value={values.email}
                onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "wl-email-error" : undefined}
                maxLength={255}
              />
            </Field>
            {errors.form ? (
              <p role="alert" className="text-sm text-destructive">
                {errors.form}
              </p>
            ) : null}
            <Button
              type="submit"
              variant="brand"
              size="xl"
              className="mt-1 w-full"
              disabled={status === "submitting"}
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="animate-spin" aria-hidden="true" /> Adding you…
                </>
              ) : (
                <>
                  Get episode one first <ArrowRight aria-hidden="true" />
                </>
              )}
            </Button>
            <p className="text-center text-xs text-muted-foreground/80">
              We’ll only email you when a new episode is live.
            </p>
            <p className="text-center text-xs">
              <Link to="/privacy" className="text-muted-foreground underline underline-offset-4 hover:text-oxblood">How we use your details</Link>
            </p>
          </form>
        )}
      </div>
      {shouldShowWaitlistCount(count) ? (
        <p className="mt-5 text-center text-sm text-muted-foreground">
          Join <span className="text-foreground">{count?.toLocaleString("en-GB")}</span> others
          waiting for episode one
        </p>
      ) : null}
    </div>
  );
}
