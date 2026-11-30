CREATE TABLE public.guest_prep (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  pronunciation text,
  role_company text NOT NULL,
  email text NOT NULL,
  social_handles text,
  not_in_jd text NOT NULL,
  win text,
  proud_of text,
  off_limits text,
  headshot_url text,
  access_needs text,
  share_channels text[] NOT NULL DEFAULT '{}',
  read_pack boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.guest_prep TO anon, authenticated;
GRANT ALL ON public.guest_prep TO service_role;
ALTER TABLE public.guest_prep ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can send a prep form" ON public.guest_prep FOR INSERT TO anon, authenticated WITH CHECK (read_pack = true);
CREATE POLICY "Anyone can upload a guest headshot" ON storage.objects FOR INSERT TO anon, authenticated WITH CHECK (bucket_id = 'guest-headshots');