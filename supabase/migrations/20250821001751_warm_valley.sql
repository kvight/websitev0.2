/*
  # Disable RLS for consultations table

  1. Changes
    - Disable Row Level Security on consultations table to allow anonymous form submissions
    - Remove all existing policies that were blocking submissions

  This allows the public consultation form to work without authentication requirements.
*/

-- Disable RLS on consultations table
ALTER TABLE consultations DISABLE ROW LEVEL SECURITY;

-- Drop all existing policies to clean up
DROP POLICY IF EXISTS "Allow anonymous consultation submissions" ON consultations;
DROP POLICY IF EXISTS "Allow authenticated users to read consultations" ON consultations;
DROP POLICY IF EXISTS "Allow authenticated users to update consultations" ON consultations;
DROP POLICY IF EXISTS "Enable anonymous inserts" ON consultations;
DROP POLICY IF EXISTS "Enable read access for authenticated users" ON consultations;
DROP POLICY IF EXISTS "Enable update access for authenticated users" ON consultations;