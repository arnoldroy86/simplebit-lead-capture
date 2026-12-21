ALTER TABLE public.lead_submissions DROP CONSTRAINT IF EXISTS lead_submissions_business_type_check;
ALTER TABLE public.lead_submissions DROP CONSTRAINT IF EXISTS lead_submissions_monthly_volume_check;
ALTER TABLE public.lead_submissions ADD COLUMN IF NOT EXISTS details jsonb;
