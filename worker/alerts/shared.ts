import type { Env } from '../types';
import type { Email, EmailItem } from './email';

export interface PendingAlert {
  kind: 'new_report' | 'overdue' | 'escalated' | 'weekly' | 'application' | 'unclaimed';
  subjectIds: string[];
  mail: Email;
}

export interface AlertContext {
  env: Env;
  now: Date;
  siteUrl: string;
  /** Verified admin emails per LGU */
  lguEmails: Map<string, string[]>;
  superEmails: string[];
}

export interface ReportRow {
  id: string;
  ref_code: string;
  lgu_id: string;
  lgu_name: string;
  category: string;
  title: string;
  description: string;
  barangay: string;
  address_hint: string | null;
  lat: number;
  lng: number;
  waiting_since: number;
  photo_key: string | null;
}

const MAX_ITEMS = 15;

// An LGU's clock starts when the report came in, or when its first admin joined, whichever is later.
export const UNANSWERED_REPORTS = `
  WITH reps AS (
    SELECT lgu_id, MIN(unixepoch(verified_at)) AS since
    FROM lgu_admins WHERE verified_at IS NOT NULL GROUP BY lgu_id
  ),
  waiting AS (
    SELECT r.id, r.ref_code, r.lgu_id, l.name AS lgu_name, c.label_en AS category, r.title, r.description,
           r.barangay, r.address_hint, r.lat, r.lng, l.response_sla_hours * 3600 AS target_seconds,
           MAX(unixepoch(r.created_at), reps.since) AS waiting_since,
           (SELECT p.r2_key FROM report_photos p WHERE p.report_id = r.id ORDER BY p.created_at LIMIT 1) AS photo_key
    FROM reports r
    JOIN reps ON reps.lgu_id = r.lgu_id
    JOIN lgus l ON l.id = r.lgu_id
    JOIN categories c ON c.id = r.category_id
    WHERE r.official_status IN ('submitted', 'awaiting_lgu_rep')
  )`;

export function groupByLgu<T extends { lgu_id: string }>(rows: T[]): Map<string, T[]> {
  const groups = new Map<string, T[]>();
  for (const row of rows) {
    const list = groups.get(row.lgu_id);
    if (list) list.push(row);
    else groups.set(row.lgu_id, [row]);
  }
  return groups;
}

export function plural(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? '' : 's'}`;
}

function waitedFor(sinceSeconds: number, now: Date): string {
  const hours = Math.max(0, Math.floor((now.getTime() / 1000 - sinceSeconds) / 3600));
  return hours < 48 ? plural(hours, 'hour') : plural(Math.floor(hours / 24), 'day');
}

export function reportItems(ctx: AlertContext, rows: ReportRow[], opts: { showWait?: boolean; showLgu?: boolean } = {}): EmailItem[] {
  const items: EmailItem[] = rows.slice(0, MAX_ITEMS).map((r) => ({
    heading: r.title,
    lines: [
      `${r.ref_code} · ${r.category}`,
      [r.address_hint, r.barangay, opts.showLgu ? r.lgu_name : null].filter(Boolean).join(', '),
      ...(r.description ? [r.description.length > 200 ? `${r.description.slice(0, 200)}...` : r.description] : []),
      ...(opts.showWait ? [`No response for ${waitedFor(r.waiting_since, ctx.now)}`] : []),
    ],
    photoUrl: r.photo_key ? `${ctx.siteUrl}/api/photos/${encodeURIComponent(r.photo_key)}` : null,
    links: [
      { label: 'Open report', url: `${ctx.siteUrl}/reports/${r.ref_code}` },
      { label: 'Directions', url: `https://www.google.com/maps/dir/?api=1&destination=${r.lat},${r.lng}` },
    ],
  }));
  if (rows.length > MAX_ITEMS) {
    items.push({ heading: `And ${rows.length - MAX_ITEMS} more in the admin console`, lines: [] });
  }
  return items;
}
