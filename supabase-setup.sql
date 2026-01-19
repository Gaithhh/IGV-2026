-- Indira Global Ventures (IGV) - Supabase Database Setup
-- Run this entire file in your Supabase SQL Editor

-- Applicants table
CREATE TABLE IF NOT EXISTS applicants (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  school TEXT NOT NULL,
  country TEXT NOT NULL,
  age INTEGER NOT NULL,
  guardian_email TEXT NOT NULL,
  track TEXT NOT NULL CHECK (track IN ('product', 'marketing', 'operations')),
  motivation TEXT NOT NULL,
  availability TEXT NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Inquiries table
CREATE TABLE IF NOT EXISTS inquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  inquiry_type TEXT NOT NULL CHECK (inquiry_type IN ('general', 'partnership', 'mentor')),
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Cohorts table (optional, if you want to manage via Supabase)
CREATE TABLE IF NOT EXISTS cohorts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'upcoming' CHECK (status IN ('upcoming', 'active', 'completed')),
  mentors TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Projects table (optional)
CREATE TABLE IF NOT EXISTS projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  cohort_id UUID REFERENCES cohorts(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  one_liner TEXT NOT NULL,
  image TEXT,
  site_url TEXT,
  video_url TEXT,
  deck_url TEXT,
  category TEXT NOT NULL,
  badges TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Newsletter subscribers table
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE applicants ENABLE ROW LEVEL SECURITY;
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE cohorts ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Create policies to allow public inserts (for forms)
-- Drop existing policies first (if they exist) to avoid conflicts
DROP POLICY IF EXISTS "Allow public inserts on applicants" ON applicants;
DROP POLICY IF EXISTS "Allow service role to read applicants" ON applicants;
DROP POLICY IF EXISTS "Allow public inserts on inquiries" ON inquiries;
DROP POLICY IF EXISTS "Allow service role to read inquiries" ON inquiries;
DROP POLICY IF EXISTS "Allow public reads on cohorts" ON cohorts;
DROP POLICY IF EXISTS "Allow service role to manage cohorts" ON cohorts;
DROP POLICY IF EXISTS "Allow public reads on projects" ON projects;
DROP POLICY IF EXISTS "Allow service role to manage projects" ON projects;
DROP POLICY IF EXISTS "Allow public inserts on newsletter_subscribers" ON newsletter_subscribers;
DROP POLICY IF EXISTS "Allow service role to read newsletter_subscribers" ON newsletter_subscribers;

-- Applicants: allow anyone to insert, but only admins can read
CREATE POLICY "Allow public inserts on applicants"
  ON applicants FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow service role to read applicants"
  ON applicants FOR SELECT
  TO service_role
  USING (true);

-- Inquiries: allow anyone to insert, but only admins can read
CREATE POLICY "Allow public inserts on inquiries"
  ON inquiries FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow service role to read inquiries"
  ON inquiries FOR SELECT
  TO service_role
  USING (true);

-- Cohorts: allow public reads, but only admins can write
CREATE POLICY "Allow public reads on cohorts"
  ON cohorts FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow service role to manage cohorts"
  ON cohorts FOR ALL
  TO service_role
  USING (true);

-- Projects: allow public reads, but only admins can write
CREATE POLICY "Allow public reads on projects"
  ON projects FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow service role to manage projects"
  ON projects FOR ALL
  TO service_role
  USING (true);

-- Newsletter subscribers: allow anyone to insert, but only admins can read
CREATE POLICY "Allow public inserts on newsletter_subscribers"
  ON newsletter_subscribers FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow service role to read newsletter_subscribers"
  ON newsletter_subscribers FOR SELECT
  TO service_role
  USING (true);

-- Create storage bucket for application PDFs
INSERT INTO storage.buckets (id, name, public)
VALUES ('applications', 'applications', false)
ON CONFLICT (id) DO NOTHING;

-- Drop existing storage policies first (if they exist)
DROP POLICY IF EXISTS "Allow service role to upload applications" ON storage.objects;
DROP POLICY IF EXISTS "Allow service role to read applications" ON storage.objects;
DROP POLICY IF EXISTS "Allow service role to delete applications" ON storage.objects;

-- Allow service role to upload files
CREATE POLICY "Allow service role to upload applications"
  ON storage.objects FOR INSERT
  TO service_role
  WITH CHECK (bucket_id = 'applications');

-- Allow service role to read applications
CREATE POLICY "Allow service role to read applications"
  ON storage.objects FOR SELECT
  TO service_role
  USING (bucket_id = 'applications');

-- Allow service role to delete applications
CREATE POLICY "Allow service role to delete applications"
  ON storage.objects FOR DELETE
  TO service_role
  USING (bucket_id = 'applications');

