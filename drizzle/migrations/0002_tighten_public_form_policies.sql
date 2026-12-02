DROP POLICY IF EXISTS "Anyone can join the waitlist" ON public.waitlist;
CREATE POLICY "Anyone can join the waitlist" ON public.waitlist
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    char_length(btrim(first_name)) BETWEEN 1 AND 80
    AND char_length(email) BETWEEN 3 AND 255
    AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  );

DROP POLICY IF EXISTS "Anyone can apply to be a guest" ON public.guest_applications;
CREATE POLICY "Anyone can apply to be a guest" ON public.guest_applications
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    char_length(btrim(full_name)) BETWEEN 1 AND 120
    AND char_length(email) BETWEEN 3 AND 255
    AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    AND char_length(btrim(role_title)) BETWEEN 1 AND 160
    AND (company IS NULL OR char_length(company) <= 160)
    AND (linkedin_url IS NULL OR char_length(linkedin_url) <= 300)
    AND char_length(btrim(not_in_jd)) BETWEEN 1 AND 2000
    AND (side_project IS NULL OR char_length(side_project) <= 2000)
  );

DROP POLICY IF EXISTS "Anyone can upload a guest headshot" ON storage.objects;
CREATE POLICY "Anyone can upload a guest headshot" ON storage.objects
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    bucket_id = 'guest-headshots'
    AND (storage.foldername(name))[1] = 'uploads'
    AND name ~* '^uploads/[0-9a-f-]{36}\.(jpg|jpeg|png|webp|gif)$'
  );