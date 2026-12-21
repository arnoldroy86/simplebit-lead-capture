CREATE TABLE public.lead_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  company text NOT NULL CHECK (char_length(company) BETWEEN 1 AND 120),
  business_type text NOT NULL CHECK (business_type IN ('ecommerce', 'retail', 'services', 'saas', 'other')),
  monthly_volume text NOT NULL CHECK (monthly_volume IN ('pre-revenue', 'under-50k', '50k-250k', '250k-1m', 'over-1m')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX lead_submissions_created_at_idx ON public.lead_submissions (created_at DESC);

GRANT ALL ON public.lead_submissions TO service_role;

ALTER TABLE public.lead_submissions ENABLE ROW LEVEL SECURITY;