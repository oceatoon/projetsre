CREATE TABLE public.student_compass (
  user_id uuid PRIMARY KEY,
  campus text NOT NULL DEFAULT '',
  study_field text NOT NULL DEFAULT '',
  life_values text[] NOT NULL DEFAULT '{}',
  anchoring text NOT NULL DEFAULT '',
  life_balance text NOT NULL DEFAULT '',
  life_vision text NOT NULL DEFAULT '',
  skills_offered text NOT NULL DEFAULT '',
  skills_to_learn text NOT NULL DEFAULT '',
  team_role text NOT NULL DEFAULT '',
  target_model text NOT NULL DEFAULT '',
  pro_vision text NOT NULL DEFAULT '',
  needs jsonb NOT NULL DEFAULT '[]'::jsonb,
  shared_with_tutor boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.student_compass TO authenticated;
GRANT ALL ON public.student_compass TO service_role;
ALTER TABLE public.student_compass ENABLE ROW LEVEL SECURITY;
CREATE POLICY compass_read ON public.student_compass FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR (shared_with_tutor AND public.is_partner_member('univ-reunion')));
CREATE POLICY compass_insert ON public.student_compass FOR INSERT TO authenticated
  WITH CHECK (user_id = auth.uid());
CREATE POLICY compass_update ON public.student_compass FOR UPDATE TO authenticated
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY compass_delete ON public.student_compass FOR DELETE TO authenticated
  USING (user_id = auth.uid());
CREATE TRIGGER update_student_compass_updated_at BEFORE UPDATE ON public.student_compass
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
