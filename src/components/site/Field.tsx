import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type FieldProps = {
  id: string;
  label: ReactNode;
  required?: boolean | undefined;
  hint?: string | undefined;
  error?: string | undefined;
  className?: string | undefined;
  children: ReactNode;
};

/** Form field with a mono "document" label and an accessible error message. */
export function Field({ id, label, required, hint, error, className, children }: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="doc-label flex items-baseline justify-between gap-3 text-muted-foreground">
        <span>
          {label}
          {required ? (
            <span aria-hidden="true" className="text-highlight">
              {typeof label === "string" ? " *" : null}
            </span>
          ) : null}
          {required ? <span className="sr-only"> (required)</span> : null}
        </span>
        {hint ? <span className="normal-case tracking-normal opacity-80">{hint}</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Shared field classes, built from semantic tokens only. */
export const fieldClass =
  "h-12 rounded-md border-[1.5px] border-input bg-cream px-4 text-base text-foreground placeholder:text-muted-foreground/70 shadow-none transition-colors focus-visible:border-ring focus-visible:ring-0 aria-[invalid=true]:border-destructive";

export const textareaClass =
  "min-h-[120px] rounded-md border-[1.5px] border-input bg-cream px-4 py-3 text-base text-foreground placeholder:text-muted-foreground/70 shadow-none transition-colors focus-visible:border-ring focus-visible:ring-0 aria-[invalid=true]:border-destructive";

export const lineFieldClass = fieldClass;
export const lineTextareaClass = textareaClass;
