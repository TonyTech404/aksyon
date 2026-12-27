-- AksyonLGU Cloudflare D1 Schema (SQLite)
-- Supports nationwide Philippine PSGC hierarchy, anonymous reporting with spam guards,
-- single City/Municipal Admin role (extensible to departments), and R2 optimized photos (<= 250 KB).

PRAGMA foreign_keys = ON;

-- 1. Cities & Municipalities (LGUs)
CREATE TABLE IF NOT EXISTS lgus (
  id TEXT PRIMARY KEY,                     -- PSGC code or slug (e.g., 'ph-ncr-quezon-city')
  psgc_code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,                      -- e.g., 'Quezon City'
  kind TEXT NOT NULL CHECK (kind IN ('city', 'municipality')),
  province TEXT NOT NULL,                  -- e.g., 'Metro Manila', 'Cebu'
  region TEXT NOT NULL,                    -- e.g., 'NCR', 'Region VII'
  center_lat REAL NOT NULL,
  center_lng REAL NOT NULL,
  zoom REAL NOT NULL DEFAULT 12.5,
  admin_status TEXT NOT NULL DEFAULT 'awaiting_rep'
    CHECK (admin_status IN ('active', 'awaiting_rep')),
  office_name TEXT,                        -- e.g., 'City Action Center'
  response_sla_hours INTEGER NOT NULL DEFAULT 72,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_lgus_region ON lgus(region);
CREATE INDEX IF NOT EXISTS idx_lgus_admin_status ON lgus(admin_status);

-- 2. Future-ready Departments table (unused in MVP UI, ready for expansion)
CREATE TABLE IF NOT EXISTS lgu_departments (
  id TEXT PRIMARY KEY,
  lgu_id TEXT NOT NULL REFERENCES lgus(id) ON DELETE CASCADE,
  name TEXT NOT NULL,                      -- e.g., 'City Engineering Office', 'MENRO'
  slug TEXT NOT NULL,
  UNIQUE (lgu_id, slug)
);

-- 3. LGU Admin Representatives (MVP: 1 primary city/municipal admin role per LGU)
CREATE TABLE IF NOT EXISTS lgu_admins (
  id TEXT PRIMARY KEY,
  lgu_id TEXT NOT NULL REFERENCES lgus(id) ON DELETE CASCADE,
  department_id TEXT REFERENCES lgu_departments(id) ON DELETE SET NULL,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  title TEXT NOT NULL DEFAULT 'City/Municipal Admin Representative',
  role TEXT NOT NULL DEFAULT 'lgu_admin' CHECK (role IN ('lgu_admin', 'dept_staff', 'super_admin')),
  password_hash TEXT NOT NULL,
  verified_at TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

-- 4. Issue Categories (8 standardized civic categories)
CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  label_tl TEXT NOT NULL,
  label_en TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- 5. Civic Reports (Zero-PII anonymous submissions)
CREATE TABLE IF NOT EXISTS reports (
  id TEXT PRIMARY KEY,
  ref_code TEXT UNIQUE NOT NULL,           -- Public lookup code, e.g., 'AKL-26-4821'
  lgu_id TEXT NOT NULL REFERENCES lgus(id) ON DELETE RESTRICT,
  barangay TEXT NOT NULL,
  address_hint TEXT,
  category_id TEXT NOT NULL REFERENCES categories(id),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  lat REAL NOT NULL,
  lng REAL NOT NULL,
  date_seen TEXT NOT NULL,                 -- YYYY-MM-DD
  official_status TEXT NOT NULL DEFAULT 'awaiting_lgu_rep'
    CHECK (official_status IN (
      'awaiting_lgu_rep',
      'submitted',
      'assigned',
      'in_progress',
      'resolved',
      'rejected'
    )),
  assigned_admin_id TEXT REFERENCES lgu_admins(id) ON DELETE SET NULL,
  assigned_department_id TEXT REFERENCES lgu_departments(id) ON DELETE SET NULL,
  official_note TEXT,
  citizen_status TEXT NOT NULL DEFAULT 'unverified'
    CHECK (citizen_status IN ('unverified', 'confirmed_open', 'mixed', 'confirmed_fixed')),
  upvote_count INTEGER NOT NULL DEFAULT 1,
  poll_fixed INTEGER NOT NULL DEFAULT 0,
  poll_open INTEGER NOT NULL DEFAULT 0,
  poll_worse INTEGER NOT NULL DEFAULT 0,
  reporter_token_hash TEXT NOT NULL,       -- SHA-256 salted hash of anonymous device token (no PII)
  ip_hash TEXT,                            -- Daily-rotated SHA-256 hash for rate limiting only
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_reports_lgu ON reports(lgu_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_reports_category ON reports(category_id);
CREATE INDEX IF NOT EXISTS idx_reports_status ON reports(official_status);
CREATE INDEX IF NOT EXISTS idx_reports_ref ON reports(ref_code);
CREATE INDEX IF NOT EXISTS idx_reports_reporter ON reports(reporter_token_hash);

-- 6. Optimized Report Photos stored in Cloudflare R2 (strictly <= 250 KB / 256,000 bytes)
CREATE TABLE IF NOT EXISTS report_photos (
  id TEXT PRIMARY KEY,
  report_id TEXT NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
  r2_key TEXT UNIQUE NOT NULL,             -- e.g., 'reports/AKL-26-4821/slot-0.webp'
  slot TEXT NOT NULL CHECK (slot IN ('wide', 'closeup', 'landmark', 'followup')),
  mime_type TEXT NOT NULL CHECK (mime_type IN ('image/webp', 'image/jpeg')),
  size_bytes INTEGER NOT NULL CHECK (size_bytes > 0 AND size_bytes <= 256000),
  width INTEGER,
  height INTEGER,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_photos_report ON report_photos(report_id);

-- 7. Anonymous Upvotes ("Me too" confirmation, 1 per device token per report)
CREATE TABLE IF NOT EXISTS report_upvotes (
  report_id TEXT NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
  device_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  PRIMARY KEY (report_id, device_hash)
);

-- 8. Citizen 1-Tap Micro-Poll Verification ("Naayos na ba?")
CREATE TABLE IF NOT EXISTS verification_polls (
  report_id TEXT NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
  device_hash TEXT NOT NULL,
  vote TEXT NOT NULL CHECK (vote IN ('fixed', 'open', 'worse')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  PRIMARY KEY (report_id, device_hash)
);

-- 9. Official Status Timeline & Audit Log
CREATE TABLE IF NOT EXISTS report_updates (
  id TEXT PRIMARY KEY,
  report_id TEXT NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
  actor_type TEXT NOT NULL CHECK (actor_type IN ('system', 'lgu_admin', 'citizen')),
  actor_label TEXT NOT NULL,               -- e.g., 'Quezon City Action Center'
  status TEXT,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_updates_report ON report_updates(report_id, created_at ASC);

-- 10. Lightweight Rate Limiting Buckets (paired with Cloudflare Turnstile)
CREATE TABLE IF NOT EXISTS rate_limits (
  bucket_key TEXT PRIMARY KEY,             -- e.g., 'submit:<ip_hash>:<hour>'
  count INTEGER NOT NULL DEFAULT 1,
  expires_at INTEGER NOT NULL
);
