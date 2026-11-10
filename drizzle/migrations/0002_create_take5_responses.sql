CREATE TABLE public.take5_responses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  edit_token uuid NOT NULL DEFAULT gen_random_uuid(),
  who_you_care_for text,
  experience text,
  overlooked text,
  hard_way text,
  easier text,
  stay_connected boolean,
  wants_copy boolean NOT NULL DEFAULT false,
  name text,
  email text,
  phone text,
  preferred_method text,
  preferred_time text,
  origin_hash text,
  completed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.take5_responses TO service_role;
ALTER TABLE public.take5_responses ENABLE ROW LEVEL SECURITY;