import type { Env } from '../types';
import { sendEmail } from './email';
import { newReportAlerts } from './newReports';
import { escalatedAlerts, overdueAlerts } from './overdue';
import type { AlertContext, PendingAlert } from './shared';
import { applicationAlerts, unclaimedAlerts } from './superAdmins';
import { weeklySummaries } from './weekly';

// Keeps one run well under the 50 outside calls Cloudflare's free plan allows
const MAX_EMAILS_PER_RUN = 20;
const VALID_EMAIL = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/;

const CHECKS: Array<(ctx: AlertContext) => Promise<PendingAlert[]>> = [
  applicationAlerts,
  newReportAlerts,
  overdueAlerts,
  escalatedAlerts,
  unclaimedAlerts,
  weeklySummaries,
];

async function loadContext(env: Env, now: Date): Promise<AlertContext> {
  const { results } = await env.DB.prepare(
    'SELECT lgu_id, LOWER(email) AS email, role FROM lgu_admins WHERE verified_at IS NOT NULL'
  ).all<{ lgu_id: string; email: string; role: string }>();

  const lguEmails = new Map<string, string[]>();
  const superEmails = new Set((env.SUPER_ADMIN_EMAILS || '').split(',').map((s) => s.trim().toLowerCase()));
  for (const row of results) {
    if (!VALID_EMAIL.test(row.email)) continue;
    lguEmails.set(row.lgu_id, [...(lguEmails.get(row.lgu_id) || []), row.email]);
    if (row.role === 'super_admin') superEmails.add(row.email);
  }

  return {
    env,
    now,
    siteUrl: (env.SITE_URL || 'https://aksyonph.org').replace(/\/+$/, ''),
    lguEmails,
    superEmails: [...superEmails].filter((e) => VALID_EMAIL.test(e)),
  };
}

export async function runAlerts(env: Env, now = new Date()): Promise<void> {
  // Alerts stay off until both are set
  if (!env.RESEND_API_KEY || !env.ALERT_FROM_EMAIL) return;

  const ctx = await loadContext(env, now);
  let tried = 0;

  for (const check of CHECKS) {
    let alerts: PendingAlert[] = [];
    try {
      alerts = await check(ctx);
    } catch (err) {
      console.error('Alert check failed', err instanceof Error ? err.message : err);
    }

    for (const alert of alerts) {
      if (alert.mail.to.length === 0) continue;
      if (tried >= MAX_EMAILS_PER_RUN) return;
      tried += 1;
      const result = await sendEmail(env, { ...alert.mail, to: alert.mail.to.slice(0, 50) });
      if (result === 'stop') return;
      if (result === 'rejected') continue;
      await env.DB.prepare(
        'INSERT OR IGNORE INTO alert_log (kind, subject_id) SELECT ?, value FROM json_each(?)'
      )
        .bind(alert.kind, JSON.stringify(alert.subjectIds))
        .run();
    }
  }
}
