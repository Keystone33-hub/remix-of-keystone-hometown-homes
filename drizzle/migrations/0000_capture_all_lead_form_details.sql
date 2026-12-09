ALTER TABLE public.contact_submissions ADD COLUMN source text, ADD COLUMN lead_type text, ADD COLUMN details jsonb;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
GRANT ALL ON public.contact_submissions TO service_role;