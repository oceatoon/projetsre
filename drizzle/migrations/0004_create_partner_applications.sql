CREATE TABLE public.partner_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tier text NOT NULL CHECK (tier IN ('animateur','accompagnateur','financeur')),
  org_name text NOT NULL CHECK (char_length(org_name) BETWEEN 2 AND 160),
  org_type text NOT NULL DEFAULT '' CHECK (char_length(org_type) <= 80),
  contact_name text NOT NULL CHECK (char_length(contact_name) BETWEEN 2 AND 120),
  contact_email text NOT NULL CHECK (char_length(contact_email) BETWEEN 5 AND 255 AND contact_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  roles text[] NOT NULL DEFAULT '{}',
  themes text[] NOT NULL DEFAULT '{}',
  motivation text NOT NULL DEFAULT '' CHECK (char_length(motivation) <= 2000),
  ai_files integer NOT NULL DEFAULT 0 CHECK (ai_files BETWEEN 0 AND 100000),
  status text NOT NULL DEFAULT 'nouvelle',
  user_id uuid,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.partner_applications TO anon;
GRANT SELECT, INSERT, UPDATE ON public.partner_applications TO authenticated;
GRANT ALL ON public.partner_applications TO service_role;
ALTER TABLE public.partner_applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone submits a new application" ON public.partner_applications
  FOR INSERT TO anon, authenticated
  WITH CHECK (status = 'nouvelle' AND (user_id IS NULL OR user_id = auth.uid()));
CREATE POLICY "Admins read applications" ON public.partner_applications
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update applications" ON public.partner_applications
  FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));