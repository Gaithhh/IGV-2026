-- Fix RLS policy to allow service role to insert applications
-- Run this in your Supabase SQL Editor

-- Allow service role to insert applicants
CREATE POLICY "Allow service role to insert applicants"
  ON applicants FOR INSERT
  TO service_role
  WITH CHECK (true);

-- Allow service role to update applicants
CREATE POLICY "Allow service role to update applicants"
  ON applicants FOR UPDATE
  TO service_role
  USING (true)
  WITH CHECK (true);

