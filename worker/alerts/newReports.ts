import { groupByLgu, plural, reportItems, UNANSWERED_REPORTS } from './shared';
import type { AlertContext, PendingAlert, ReportRow } from './shared';

/** One email per LGU with the reports that just came in. Waits 2 minutes so the photos are uploaded. */
export async function newReportAlerts(ctx: AlertContext): Promise<PendingAlert[]> {
  const now = Math.floor(ctx.now.getTime() / 1000);
  const { results } = await ctx.env.DB.prepare(
    `${UNANSWERED_REPORTS}
     SELECT * FROM waiting
     WHERE waiting_since BETWEEN ? AND ?
       AND NOT EXISTS (SELECT 1 FROM alert_log WHERE kind = 'new_report' AND subject_id = waiting.id)
     ORDER BY waiting_since LIMIT 300`
  )
    .bind(now - 3 * 86400, now - 120)
    .all<ReportRow>();

  return [...groupByLgu(results).values()].map((rows) => {
    const { lgu_id, lgu_name, ref_code } = rows[0];
    return {
      kind: 'new_report',
      subjectIds: rows.map((r) => r.id),
      mail: {
        to: ctx.lguEmails.get(lgu_id) || [],
        subject: rows.length === 1 ? `New report in ${lgu_name} (${ref_code})` : `${rows.length} new reports in ${lgu_name}`,
        intro: `${plural(rows.length, 'new report')} from residents of ${lgu_name}.`,
        items: reportItems(ctx, rows),
        button: { label: 'Open admin console', url: `${ctx.siteUrl}/admin` },
        footer: `You get this because you are an admin for ${lgu_name} on AksyonPH.`,
      },
    };
  });
}
