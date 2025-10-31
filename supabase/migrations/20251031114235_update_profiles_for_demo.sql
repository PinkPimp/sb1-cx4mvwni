/*
  # Update Profiles Table for Demo Mode

  This migration updates the profiles table to allow demo data without requiring auth.users.

  ## Changes:
  - Drop the foreign key constraint on profiles.id
  - This allows creating demo profiles for development
*/

DO $$
BEGIN
  -- Drop the foreign key constraint if it exists
  IF EXISTS (
    SELECT 1 FROM information_schema.table_constraints 
    WHERE constraint_name = 'profiles_id_fkey' 
    AND table_name = 'profiles'
  ) THEN
    ALTER TABLE profiles DROP CONSTRAINT profiles_id_fkey;
  END IF;
END $$;
