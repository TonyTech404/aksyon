-- Add Clerk user ID binding to lgu_admins so LGU reps sign in via Clerk
-- while passwords are no longer stored in D1.

ALTER TABLE lgu_admins ADD COLUMN clerk_user_id TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS idx_lgu_admins_clerk_id ON lgu_admins(clerk_user_id);
