-- Migration 0009: LGU Admin onboarding applications (reviewed by super_admin only)
CREATE TABLE IF NOT EXISTS lgu_applications (
  id TEXT PRIMARY KEY,
  lgu_id TEXT NOT NULL,
  full_name TEXT NOT NULL,
  office_title TEXT NOT NULL,
  email TEXT NOT NULL,
  contact_number TEXT,
  proof_note TEXT,
  status TEXT NOT NULL DEFAULT 'pending', -- pending | approved | rejected
  reviewed_by TEXT,
  reviewed_at TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  FOREIGN KEY (lgu_id) REFERENCES lgus(id)
);

CREATE INDEX IF NOT EXISTS idx_lgu_applications_status
  ON lgu_applications(status, created_at DESC);
