ALTER TABLE public.waitlist
  ADD COLUMN IF NOT EXISTS unsubscribed_at timestamptz,
  ADD COLUMN IF NOT EXISTS welcome_sent_at timestamptz,
  ADD COLUMN IF NOT EXISTS unsubscribe_token uuid NOT NULL DEFAULT gen_random_uuid();
CREATE UNIQUE INDEX IF NOT EXISTS waitlist_unsubscribe_token_idx ON public.waitlist (unsubscribe_token);
GRANT ALL ON public.waitlist TO service_role;
GRANT ALL ON public.guest_applications TO service_role;