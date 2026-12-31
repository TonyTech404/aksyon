-- Migration 0010: remembers which email alerts were already sent, so nothing is sent twice
CREATE TABLE IF NOT EXISTS alert_log (
  kind TEXT NOT NULL,        -- new_report | overdue | escalated | weekly | application | unclaimed
  subject_id TEXT NOT NULL,  -- report, application or LGU id the alert was about
  sent_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  PRIMARY KEY (kind, subject_id)
);
