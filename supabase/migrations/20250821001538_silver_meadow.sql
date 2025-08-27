/*
  # Fix consultations table RLS policy

  1. Security Updates
    - Drop existing policies that may be conflicting
    - Create a proper policy for anonymous users to insert consultation requests
    - Ensure authenticated users can read and update consultations
    - Keep RLS enabled for security

  This fixes the "new row violates row-level security policy" error by allowing
  anonymous users to submit consultation requests through the public form.
*/

-- Drop existing policies to avoid conflicts
DROP POLICY IF EXISTS "Anyone can submit consultation requests" ON consultations;
DROP POLICY IF EXISTS "Authenticated users can read consultations" ON consultations;
DROP POLICY IF EXISTS "Authenticated users can update consultations" ON consultations;

-- Create new policy for anonymous users to insert consultation requests
CREATE POLICY "Enable insert for anonymous users" ON consultations
  FOR INSERT TO anon
  WITH CHECK (true);

-- Create policy for authenticated users to read all consultations
CREATE POLICY "Enable read for authenticated users" ON consultations
  FOR SELECT TO authenticated
  USING (true);

-- Create policy for authenticated users to update consultations
CREATE POLICY "Enable update for authenticated users" ON consultations
  FOR UPDATE TO authenticated
  USING (true)
  WITH CHECK (true);