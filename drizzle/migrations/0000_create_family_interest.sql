CREATE TABLE public.family_interest (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  origin_hash text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.family_interest TO service_role;
ALTER TABLE public.family_interest ENABLE ROW LEVEL SECURITY;
CREATE INDEX family_interest_origin_idx ON public.family_interest (origin_hash, created_at);