import { plural } from './shared';
import type { AlertContext, PendingAlert } from './shared';

interface WeekRow {
  lgu_id: string;
  lgu_name: string;
  new_count: number;
  fixed_count: number;
  open_count: number;
  overdue_count: number;
}

/** Monday 8 AM Philippine time: last 7 days per LGU. Skips LGUs with nothing to report. */
export async function weeklySummaries(ctx: AlertContext): Promise<PendingAlert[]> {
  const manila = new Date(ctx.now.getTime() + 8 * 3600 * 1000);
  if (manila.getUTCDay() !== 1 || manila.getUTCHours() < 8) return [];
  const week = manila.toISOString().slice(0, 10);
  const now = Math.floor(ctx.now.getTime() / 1000);
  const weekAgo = now - 7 * 86400;

  const { results } = await ctx.env.DB.prepare(
    `WITH reps AS (
       SELECT lgu_id, MIN(unixepoch(verified_at)) AS since
       FROM lgu_admins WHERE verified_at IS NOT NULL GROUP BY lgu_id
     )
     SELECT l.id AS lgu_id, l.name AS lgu_name,
            SUM(unixepoch(r.created_at) >= ?1) AS new_count,
            SUM(r.official_status = 'resolved' AND EXISTS (
              SELECT 1 FROM report_updates u
              WHERE u.report_id = r.id AND u.status = 'resolved' AND unixepoch(u.created_at) >= ?1
            )) AS fixed_count,
            SUM(r.official_status NOT IN ('resolved', 'rejected')) AS open_count,
            SUM(r.official_status IN ('submitted', 'awaiting_lgu_rep')
              AND MAX(unixepoch(r.created_at), reps.since) + l.response_sla_hours * 3600 <= ?2) AS overdue_count
     FROM reports r
     JOIN reps ON reps.lgu_id = r.lgu_id
     JOIN lgus l ON l.id = r.lgu_id
     WHERE NOT EXISTS (SELECT 1 FROM alert_log WHERE kind = 'weekly' AND subject_id = l.id || ':' || ?3)
     GROUP BY l.id
     HAVING new_count + fixed_count + open_count > 0`
  )
    .bind(weekAgo, now, week)
    .all<WeekRow>();

  return results.map((r) => ({
    kind: 'weekly',
    subjectIds: [`${r.lgu_id}:${week}`],
    mail: {
      to: ctx.lguEmails.get(r.lgu_id) || [],
      subject: `${r.lgu_name} this week: ${r.new_count} new, ${r.fixed_count} fixed, ${r.overdue_count} overdue`,
      intro: `Here is how ${r.lgu_name} did on AksyonPH in the last 7 days.`,
      items: [
        { heading: plural(r.new_count, 'new report'), lines: [] },
        { heading: plural(r.fixed_count, 'report') + ' fixed', lines: [] },
        { heading: plural(r.open_count, 'report') + ' still open', lines: [] },
        { heading: plural(r.overdue_count, 'report') + ' waiting past the response target', lines: [] },
      ],
      button: { label: 'Open admin console', url: `${ctx.siteUrl}/admin` },
      footer: `You get this every Monday because you are an admin for ${r.lgu_name} on AksyonPH.`,
    },
  }));
}
