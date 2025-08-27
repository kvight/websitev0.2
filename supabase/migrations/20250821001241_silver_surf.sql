/*
  # Create consultations table for lead capture

  1. New Tables
    - `consultations`
      - `id` (uuid, primary key)
      - `name` (text, required) - Full name of the person
      - `email` (text, required) - Email address
      - `selected_service` (text, required) - Service they're interested in
      - `company_name` (text, required) - Their company name
      - `problems` (text, required) - Problems they want to solve
      - `additional_info` (text, optional) - Additional information
      - `created_at` (timestamp) - When the consultation was requested
      - `status` (text, default 'new') - Status of the consultation request

  2. Security
    - Enable RLS on `consultations` table
    - Add policy for inserting consultation requests (public access for form submissions)
    - Add policy for authenticated users to read consultation data
*/

CREATE TABLE IF NOT EXISTS consultations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  selected_service text NOT NULL,
  company_name text NOT NULL,
  problems text NOT NULL,
  additional_info text DEFAULT '',
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE consultations ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert consultation requests (for the public form)
CREATE POLICY "Anyone can submit consultation requests"
  ON consultations
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow authenticated users to read consultation data (for admin access)
CREATE POLICY "Authenticated users can read consultations"
  ON consultations
  FOR SELECT
  TO authenticated
  USING (true);

-- Allow authenticated users to update consultation status
CREATE POLICY "Authenticated users can update consultations"
  ON consultations
  FOR UPDATE
  TO authenticated
  USING (true);