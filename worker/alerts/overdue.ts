import { groupByLgu, plural, reportItems, UNANSWERED_REPORTS } from './shared';
import type { AlertContext, PendingAlert, ReportRow } from './shared';

/** Reminds the LGU once when a report passes its response target with no answer. */
export async function overdueAlerts(ctx: AlertContext): Promise<PendingAlert[]> {
  const { results } = await ctx.env.DB.prepare(
    `${UNANSWERED_REPORTS}
     SELECT * FROM waiting
     WHERE waiting_since + target_seconds <= ?
       AND NOT EXISTS (SELECT 1 FROM alert_log WHERE kind = 'overdue' AND subject_id = waiting.id)
     ORDER BY waiting_since LIMIT 300`
  )
    .bind(Math.floor(ctx.now.getTime() / 1000))
    .all<ReportRow>();

  return [...groupByLgu(results).values()].map((rows) => {
    const { lgu_id, lgu_name } = rows[0];
    return {
      kind: 'overdue',
      subjectIds: rows.map((r) => r.id),
      mail: {
        to: ctx.lguEmails.get(lgu_id) || [],
        subject: `${plural(rows.length, 'report')} in ${lgu_name} still waiting for a response`,
        intro: `${rows.length === 1 ? 'This report is' : 'These reports are'} past the response target for ${lgu_name}. Updating the status lets residents know someone is on it.`,
        items: reportItems(ctx, rows, { showWait: true }),
        button: { label: 'Open admin console', url: `${ctx.siteUrl}/admin` },
        footer: `You get this because you are an admin for ${lgu_name} on AksyonPH.`,
      },
    };
  });
}

/** Tells super admins when a report is still ignored one more target period after the reminder. */
export async function escalatedAlerts(ctx: AlertContext): Promise<PendingAlert[]> {
  const { results } = await ctx.env.DB.prepare(
    `${UNANSWERED_REPORTS}
     SELECT waiting.* FROM waiting
     JOIN alert_log reminder ON reminder.kind = 'overdue' AND reminder.subject_id = waiting.id
     WHERE unixepoch(reminder.sent_at) + target_seconds <= ?
       AND NOT EXISTS (SELECT 1 FROM alert_log WHERE kind = 'escalated' AND subject_id = waiting.id)
     ORDER BY waiting_since LIMIT 300`
  )
    .bind(Math.floor(ctx.now.getTime() / 1000))
    .all<ReportRow>();
  if (results.length === 0) return [];

  return [
    {
      kind: 'escalated',
      subjectIds: results.map((r) => r.id),
      mail: {
        to: ctx.superEmails,
        subject: `${plural(results.length, 'report')} ignored after a reminder`,
        intro: 'The LGU was reminded but has not responded. A direct message to them may help.',
        items: reportItems(ctx, results, { showWait: true, showLgu: true }),
        button: { label: 'Open admin console', url: `${ctx.siteUrl}/admin` },
        footer: 'You get this because you are a super admin on AksyonPH.',
      },
    },
  ];
}
