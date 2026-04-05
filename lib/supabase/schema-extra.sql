-- ============================================
-- Additional tables for homepage form submissions
-- Run AFTER schema.sql
-- ============================================

-- Add password_hash to profiles for credentials auth
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS password_hash TEXT;

-- ============================================
-- RESUME SUBMISSIONS (Homepage form - job applications)
-- ============================================
CREATE TABLE IF NOT EXISTS resume_submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  designation TEXT,
  resume_url TEXT,
  status job_status NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_resume_submissions_status ON resume_submissions(status);
CREATE INDEX IF NOT EXISTS idx_resume_submissions_created_at ON resume_submissions(created_at DESC);

ALTER TABLE resume_submissions ENABLE ROW LEVEL SECURITY;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'resume_submissions' AND policyname = 'Anyone can submit resume') THEN
    CREATE POLICY "Anyone can submit resume" ON resume_submissions FOR INSERT WITH CHECK (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'resume_submissions' AND policyname = 'Admins can view resumes') THEN
    CREATE POLICY "Admins can view resumes" ON resume_submissions FOR SELECT USING (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'resume_submissions' AND policyname = 'Admins can update resumes') THEN
    CREATE POLICY "Admins can update resumes" ON resume_submissions FOR UPDATE USING (true);
  END IF;
END $$;

-- ============================================
-- REQUIREMENT SUBMISSIONS (Homepage form - job postings)
-- ============================================
CREATE TABLE IF NOT EXISTS requirement_submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  designation TEXT,
  details TEXT,
  status job_status NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_requirement_submissions_status ON requirement_submissions(status);
CREATE INDEX IF NOT EXISTS idx_requirement_submissions_created_at ON requirement_submissions(created_at DESC);

ALTER TABLE requirement_submissions ENABLE ROW LEVEL SECURITY;
DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'requirement_submissions' AND policyname = 'Anyone can submit requirement') THEN
    CREATE POLICY "Anyone can submit requirement" ON requirement_submissions FOR INSERT WITH CHECK (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'requirement_submissions' AND policyname = 'Admins can view requirements') THEN
    CREATE POLICY "Admins can view requirements" ON requirement_submissions FOR SELECT USING (true);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'requirement_submissions' AND policyname = 'Admins can update requirements') THEN
    CREATE POLICY "Admins can update requirements" ON requirement_submissions FOR UPDATE USING (true);
  END IF;
END $$;

-- ============================================
-- MIGRATION: Add status to existing tables
-- Run this if tables already exist without status column
-- ============================================
-- ALTER TABLE resume_submissions ADD COLUMN IF NOT EXISTS status job_status NOT NULL DEFAULT 'pending';
-- ALTER TABLE requirement_submissions ADD COLUMN IF NOT EXISTS status job_status NOT NULL DEFAULT 'pending';
-- CREATE INDEX IF NOT EXISTS idx_resume_submissions_status ON resume_submissions(status);
-- CREATE INDEX IF NOT EXISTS idx_requirement_submissions_status ON requirement_submissions(status);

-- ============================================
-- MIGRATION: Application tracking fields
-- ============================================
ALTER TABLE job_applications ADD COLUMN IF NOT EXISTS viewed_at TIMESTAMPTZ;
ALTER TABLE job_applications ADD COLUMN IF NOT EXISTS rejection_message TEXT;
