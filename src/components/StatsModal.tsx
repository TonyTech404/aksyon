import React, { useMemo } from 'react';
import { ArrowLeft, Award, BarChart3, CheckCircle2, Clock, X } from 'lucide-react';
import type { CivicReport, Lang, Lgu } from '../lib/types';
import { CATEGORIES, getCategoryLabel } from '../lib/categories';

interface StatsModalProps {
  lang: Lang;
  lgus: Lgu[];
  reports: CivicReport[];
  onBackToMenu: () => void;
  onClose: () => void;
  onSelectLgu: (lgu: Lgu) => void;
}

export const StatsModal: React.FC<StatsModalProps> = ({
  lang,
  lgus,
  reports,
  onBackToMenu,
  onClose,
  onSelectLgu,
}) => {
  const pick = (m: Record<Lang, string>) => m[lang];

  const stats = useMemo(() => {
    const activeLgus = lgus.filter((l) => l.admin_status === 'active').length;
    const total = reports.length;
    const resolved = reports.filter((r) => r.official_status === 'resolved').length;
    const inProgress = reports.filter((r) => r.official_status === 'in_progress' || r.official_status === 'assigned').length;
    const open = reports.filter((r) => r.official_status === 'submitted' || r.official_status === 'awaiting_lgu_rep').length;
    const resolutionRate = total > 0 ? Math.round((resolved / total) * 100) : 0;

    // Top resolving LGUs
    const byLgu = new Map<string, { lgu: Lgu; total: number; resolved: number }>();
    for (const r of reports) {
      const lgu = lgus.find((l) => l.id === r.lgu_id);
      if (!lgu) continue;
      const entry = byLgu.get(r.lgu_id) || { lgu, total: 0, resolved: 0 };
      entry.total += 1;
      if (r.official_status === 'resolved') entry.resolved += 1;
      byLgu.set(r.lgu_id, entry);
    }
    const topLgus = Array.from(byLgu.values())
      .sort((a, b) => b.resolved - a.resolved || b.total - a.total)
      .slice(0, 6);

    // Category breakdown
    const byCat = CATEGORIES.map((cat) => {
      const count = reports.filter((r) => r.category_id === cat.id).length;
      return {
        cat,
        count,
        pct: total > 0 ? Math.round((count / total) * 100) : 0,
      };
    }).sort((a, b) => b.count - a.count);

    return { activeLgus, total, resolved, inProgress, open, resolutionRate, topLgus, byCat };
  }, [lgus, reports]);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#F6F5F1] sm:bg-black/45 sm:backdrop-blur-[2px] p-0 sm:p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Transparency Stats"
        onClick={(e) => e.stopPropagation()}
        className="w-full h-[100dvh] rounded-none pt-[env(safe-area-inset-top)] sm:h-auto sm:pt-0 sm:max-w-[680px] sm:max-h-[92dvh] sm:rounded-3xl bg-[#F6F5F1] border-0 sm:border sm:border-[#15171A]/12 sm:shadow-2xl flex flex-col overflow-hidden animate-page-in"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 py-4 bg-white border-b border-[#15171A]/10">
          <div className="flex items-start gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackToMenu}
              aria-label="Back to menu"
              className="press shrink-0 mt-0.5 w-8 h-8 rounded-full bg-[#F0EEE8] hover:bg-[#E5E2D9] flex items-center justify-center text-[#15171A] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <h2 className="font-head font-bold text-[21px] leading-tight text-[#15171A]">
                {pick({
                  tl: 'Transparency Stats',
                  en: 'Transparency Stats',
                  il: 'Transparency Stats',
                  bi: 'Transparency Stats',
                })}
              </h2>
              <p className="text-[13px] text-[#5F5C55] mt-0.5">
                {pick({
                  tl: 'Open data sa performance ng mga LGU sa buong Pilipinas',
                  en: 'Open nationwide civic reporting & LGU resolution data',
                  il: 'Open data iti performance dagiti LGU iti Pilipinas',
                  bi: 'Open data sa performance sa mga LGU sa tibuok Pilipinas',
                })}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="press shrink-0 w-8 h-8 rounded-full bg-[#F0EEE8] hover:bg-[#E5E2D9] flex items-center justify-center text-[#15171A] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto sheet-scroll p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-4">
          {/* KPI Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="bg-white rounded-2xl border border-[#15171A]/10 p-3.5 text-center">
              <div className="font-head font-bold tabular text-[26px] text-[#15171A]">{stats.total}</div>
              <div className="text-[12px] text-[#5F5C55]">
                {pick({ tl: 'Total Reports', en: 'Total Reports', il: 'Amin a Report', bi: 'Tanang Report' })}
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-[#15171A]/10 p-3.5 text-center">
              <div className="font-head font-bold tabular text-[26px] text-[#166534]">{stats.resolutionRate}%</div>
              <div className="text-[12px] text-[#5F5C55]">
                {pick({ tl: 'Resolution Rate', en: 'Resolution Rate', il: 'Resolution Rate', bi: 'Resolution Rate' })}
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-[#15171A]/10 p-3.5 text-center">
              <div className="font-head font-bold tabular text-[26px] text-[#075985]">{stats.inProgress}</div>
              <div className="text-[12px] text-[#5F5C55]">
                {pick({ tl: 'Inaaksyunan', en: 'In Progress', il: 'Matartarimaan', bi: 'Giatiman' })}
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-[#15171A]/10 p-3.5 text-center">
              <div className="font-head font-bold tabular text-[26px] text-[#C81E28]">
                {stats.activeLgus}/{lgus.length}
              </div>
              <div className="text-[12px] text-[#5F5C55]">
                {pick({ tl: 'Active LGUs', en: 'Active LGUs', il: 'Active LGUs', bi: 'Active LGUs' })}
              </div>
            </div>
          </div>

          {/* Status Breakdown Bar */}
          <div className="bg-white rounded-2xl border border-[#15171A]/10 p-4 space-y-2.5">
            <div className="flex items-center gap-2 font-semibold text-[14.5px] text-[#15171A]">
              <BarChart3 className="w-4 h-4 text-[#C81E28]" />
              <span>
                {pick({
                  tl: 'Breakdown ayon sa Status',
                  en: 'Status Breakdown',
                  il: 'Status Breakdown',
                  bi: 'Status Breakdown',
                })}
              </span>
            </div>
            <div className="h-3.5 rounded-full overflow-hidden flex bg-[#F0EEE8]">
              {stats.total > 0 && (
                <>
                  <div
                    style={{ width: `${(stats.resolved / stats.total) * 100}%` }}
                    className="bg-[#16A34A]"
                    title={`Resolved: ${stats.resolved}`}
                  />
                  <div
                    style={{ width: `${(stats.inProgress / stats.total) * 100}%` }}
                    className="bg-[#0284C7]"
                    title={`In Progress: ${stats.inProgress}`}
                  />
                  <div
                    style={{ width: `${(stats.open / stats.total) * 100}%` }}
                    className="bg-[#C81E28]"
                    title={`Open: ${stats.open}`}
                  />
                </>
              )}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-[#5F5C55]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A]" />
                {pick({ tl: 'Naayos', en: 'Resolved', il: 'Nasimpa', bi: 'Naayo' })}: <strong className="tabular text-[#15171A]">{stats.resolved}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0284C7]" />
                {pick({ tl: 'Inaaksyunan', en: 'In Progress', il: 'Matartarimaan', bi: 'Giatiman' })}: <strong className="tabular text-[#15171A]">{stats.inProgress}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C81E28]" />
                Open: <strong className="tabular text-[#15171A]">{stats.open}</strong>
              </span>
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="bg-white rounded-2xl border border-[#15171A]/10 p-4 space-y-3">
            <h3 className="font-semibold text-[14.5px] text-[#15171A]">
              {pick({
                tl: 'Mga Pinaka-nirereport na Isyu',
                en: 'Most Reported Categories',
                il: 'Kaaduan a Mai-report',
                bi: 'Kasagarang Gi-report',
              })}
            </h3>
            <div className="space-y-2.5">
              {stats.byCat.map(({ cat, count, pct }) => (
                <div key={cat.id} className="space-y-1">
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="font-medium text-[#15171A]">{getCategoryLabel(cat.id, lang)}</span>
                    <span className="text-[#5F5C55] tabular">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#F0EEE8] overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${pct}%`, backgroundColor: cat.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Resolving LGUs */}
          <div className="bg-white rounded-2xl border border-[#15171A]/10 overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[#15171A]/8 font-semibold text-[14.5px] text-[#15171A]">
              <Award className="w-4 h-4 text-[#B45309]" />
              <span>
                {pick({
                  tl: 'Mga Nangungunang LGU',
                  en: 'Top Active LGUs',
                  il: 'Dagiti Kangrunaan nga LGU',
                  bi: 'Mga Nag-una nga LGU',
                })}
              </span>
            </div>
            {stats.topLgus.length === 0 ? (
              <p className="p-4 text-[13.5px] text-[#5F5C55]">
                {pick({
                  tl: 'Wala pang sapat na report data sa ngayon.',
                  en: 'Not enough report data yet.',
                  il: 'Awan pay umdas a data ita.',
                  bi: 'Wala pay igo nga data karon.',
                })}
              </p>
            ) : (
              <div className="divide-y divide-[#15171A]/8">
                {stats.topLgus.map(({ lgu, total, resolved }) => {
                  const pct = total > 0 ? Math.round((resolved / total) * 100) : 0;
                  return (
                    <button
                      key={lgu.id}
                      type="button"
                      onClick={() => {
                        onSelectLgu(lgu);
                        onClose();
                      }}
                      className="press w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-[#F6F5F1] cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="font-semibold text-[14px] text-[#15171A] truncate">{lgu.name}</div>
                        <div className="text-[12px] text-[#5F5C55]">
                          {lgu.province} · {resolved}/{total}{' '}
                          {pick({ tl: 'naayos', en: 'resolved', il: 'nasimpa', bi: 'naayo' })}
                        </div>
                      </div>
                      <span className="shrink-0 inline-flex items-center gap-1 text-[11.5px] font-semibold px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534] tabular">
                        {lgu.admin_status === 'active' ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : (
                          <Clock className="w-3 h-3" />
                        )}
                        {pct}%
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
