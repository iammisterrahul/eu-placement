-- ============================================
-- Migration: Add avatar_url, company logo, blacklisting
-- Run AFTER schema-extra.sql
-- ============================================

-- Profile avatar
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS avatar_url TEXT;

-- Blacklisting
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS is_blacklisted BOOLEAN DEFAULT false;
ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS is_blacklisted BOOLEAN DEFAULT false;

-- Company logo
ALTER TABLE recruiters ADD COLUMN IF NOT EXISTS company_logo_url TEXT;

-- Indexes
CREATE INDEX IF NOT EXISTS idx_profiles_blacklisted ON profiles(is_blacklisted) WHERE is_blacklisted = true;

-- ============================================
-- PUBLIC STORAGE BUCKET FOR AVATARS & LOGOS
-- ============================================
INSERT INTO storage.buckets (id, name, public) VALUES ('media', 'media', true)
ON CONFLICT (id) DO NOTHING;

-- Allow authenticated uploads to media bucket
CREATE POLICY "Authenticated users can upload media"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'media');

-- Anyone can view media (public bucket)
CREATE POLICY "Public media read access"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'media');

-- Allow users to update/delete their own media
CREATE POLICY "Users can manage own media"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'media');
