-- Enable RLS on every public table so Supabase Data API (anon/authenticated)
-- cannot bypass server-side access controls.
ALTER TABLE public.itp_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.itp_lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.itp_passages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.itp_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.test_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attempt_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.itp_vocab ENABLE ROW LEVEL SECURITY;

-- Restrict direct Data API access from anon/authenticated roles;
-- Next.js server routes & Server Components query via Prisma.
REVOKE ALL ON TABLE public.itp_modules FROM anon, authenticated;
REVOKE ALL ON TABLE public.itp_lessons FROM anon, authenticated;
REVOKE ALL ON TABLE public.itp_passages FROM anon, authenticated;
REVOKE ALL ON TABLE public.itp_questions FROM anon, authenticated;
REVOKE ALL ON TABLE public.test_attempts FROM anon, authenticated;
REVOKE ALL ON TABLE public.attempt_answers FROM anon, authenticated;
REVOKE ALL ON TABLE public.itp_vocab FROM anon, authenticated;

-- Enforce valid option letters at the database level
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'itp_questions_correct_option_chk'
  ) THEN
    ALTER TABLE public.itp_questions
      ADD CONSTRAINT itp_questions_correct_option_chk
      CHECK (correct_option IN ('A', 'B', 'C', 'D'));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'attempt_answers_selected_option_chk'
  ) THEN
    ALTER TABLE public.attempt_answers
      ADD CONSTRAINT attempt_answers_selected_option_chk
      CHECK (selected_option IS NULL OR selected_option IN ('A', 'B', 'C', 'D'));
  END IF;
END $$;
