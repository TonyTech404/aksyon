import { plural } from './shared';
import type { AlertContext, PendingAlert } from './shared';

// Alert again as a city without an admin reaches each of these open report counts
const MILESTONES = [3, 10, 25, 50, 100];

/** New "Claim your LGU" applications waiting for review. */
export async function applicationAlerts(ctx: AlertContext): Promise<PendingAlert[]> {
  const { results } = await ctx.env.DB.prepare(
    `SELECT a.id, a.full_name, a.office_title, l.name AS lgu_name, l.province
     FROM lgu_applications a
     JOIN lgus l ON l.id = a.lgu_id
     WHERE a.status = 'pending'
       AND NOT EXISTS (SELECT 1 FROM alert_log WHERE kind = 'application' AND subject_id = a.id)
     ORDER BY a.created_at LIMIT 50`
  ).all<{ id: string; full_name: string; office_title: string; lgu_name: string; province: string }>();
  if (results.length === 0) return [];

  return [
    {
      kind: 'application',
      subjectIds: results.map((a) => a.id),
      mail: {
        to: ctx.superEmails,
        subject: `${plural(results.length, 'LGU application')} to review`,
        intro: 'Please verify who they are before approving. Their contact details are in the Applications tab.',
        items: results.map((a) => ({
          heading: `${a.lgu_name}, ${a.province}`,
          lines: [`${a.full_name}, ${a.office_title}`],
        })),
        button: { label: 'Open admin console', url: `${ctx.siteUrl}/admin` },
        footer: 'You get this because you are a super admin on AksyonPH.',
      },
    },
  ];
}

/** Cities where open reports are piling up but nobody has claimed the LGU yet. */
export async function unclaimedAlerts(ctx: AlertContext): Promise<PendingAlert[]> {
  const { results } = await ctx.env.DB.prepare(
    `SELECT l.id, l.name, l.province, COUNT(*) AS open_count
     FROM reports r
     JOIN lgus l ON l.id = r.lgu_id
     WHERE r.official_status NOT IN ('resolved', 'rejected')
       AND NOT EXISTS (SELECT 1 FROM lgu_admins a WHERE a.lgu_id = l.id AND a.verified_at IS NOT NULL)
     GROUP BY l.id
     HAVING open_count >= ?
     ORDER BY open_count DESC`
  )
    .bind(MILESTONES[0])
    .all<{ id: string; name: string; province: string; open_count: number }>();
  if (results.length === 0) return [];

  const log = await ctx.env.DB.prepare(`SELECT subject_id FROM alert_log WHERE kind = 'unclaimed'`).all<{ subject_id: string }>();
  const done = new Set(log.results.map((r) => r.subject_id));
  const reached = (r: { id: string; open_count: number }) =>
    MILESTONES.filter((m) => r.open_count >= m).map((m) => `${r.id}:${m}`);
  const fresh = results.filter((r) => reached(r).some((id) => !done.has(id))).slice(0, 30);
  if (fresh.length === 0) return [];

  return [
    {
      kind: 'unclaimed',
      subjectIds: fresh.flatMap(reached),
      mail: {
        to: ctx.superEmails,
        subject: `Reports are piling up in ${fresh.length === 1 ? fresh[0].name : plural(fresh.length, 'LGU')} with no admin`,
        intro: 'Residents are reporting here but no one from the LGU can respond yet. These may be good ones to reach out to.',
        items: fresh.map((r) => ({
          heading: `${r.name}, ${r.province}`,
          lines: [plural(r.open_count, 'open report')],
        })),
        button: { label: 'Open admin console', url: `${ctx.siteUrl}/admin` },
        footer: 'You get this because you are a super admin on AksyonPH.',
      },
    },
  ];
}
