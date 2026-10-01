ALTER TABLE public.contact_submissions ADD COLUMN origin_hash text;
CREATE INDEX contact_submissions_origin_recent_idx ON public.contact_submissions (origin_hash, created_at DESC);