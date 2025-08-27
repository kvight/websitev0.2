/*
  # Reset and fix consultations table RLS policies

  1. Security Changes
    - Drop all existing policies on consultations table
    - Recreate proper policies for anonymous submissions
    - Allow anonymous users to INSERT consultation requests
    - Allow authenticated users to SELECT and UPDATE consultations

  2. Policy Details
    - Anonymous users: Can insert new consultation requests
    - Authenticated users: Can read and update all consultations (for admin access)
*/

-- Drop all existing policies on consultations table
DROP POLICY IF EXISTS "Enable insert for anonymous users" ON consultations;
DROP POLICY IF EXISTS "Enable read for authenticated users" ON consultations;
DROP POLICY IF EXISTS "Enable update for authenticated users" ON consultations;
DROP POLICY IF EXISTS "Allow anonymous inserts" ON consultations;
DROP POLICY IF EXISTS "Allow authenticated reads" ON consultations;
DROP POLICY IF EXISTS "Allow authenticated updates" ON consultations;

-- Ensure RLS is enabled
ALTER TABLE consultations ENABLE ROW LEVEL SECURITY;

-- Create new policy for anonymous users to insert consultation requests
CREATE POLICY "Allow anonymous consultation submissions"
  ON consultations
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Create policy for authenticated users to read consultations (for admin)
CREATE POLICY "Allow authenticated users to read consultations"
  ON consultations
  FOR SELECT
  TO authenticated
  USING (true);

-- Create policy for authenticated users to update consultations (for admin)
CREATE POLICY "Allow authenticated users to update consultations"
  ON consultations
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);