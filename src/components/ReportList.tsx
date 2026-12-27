import React from 'react';
import { ThumbsUp } from 'lucide-react';
import type { CivicReport, Lang } from '../lib/types';
import { CATEGORY_MAP, getCategoryLabel } from '../lib/categories';
import { CITIZEN_STATUS_LABELS, formatRelativeTime, STATUS_LABELS, t } from '../lib/i18n';
import { CategoryIcon } from './Icon';

interface ReportListProps {
  reports: CivicReport[];
  lang: Lang;
  selectedId: string | null;
  onSelect: (report: CivicReport) => void;
  onUpvote: (report: CivicReport, e: React.MouseEvent) => void;
}

export const ReportList: React.FC<ReportListProps> = ({ reports, lang, selectedId, onSelect, onUpvote }) => {
  if (reports.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#15171A]/10 p-6 text-center">
        <p className="font-semibold text-[15px] text-[#15171A]">{t(lang, 'emptyListTitle')}</p>
        <p className="text-[13px] text-[#5F5C55] mt-1">{t(lang, 'emptyListSub')}</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-[#15171A]/10 divide-y divide-[#15171A]/8 overflow-hidden shadow-[0_2px_10px_rgba(17,20,24,0.03)]">
      {reports.map((report) => {
        const cat = CATEGORY_MAP[report.category_id];
        const status = STATUS_LABELS[report.official_status];
        const citizen = CITIZEN_STATUS_LABELS[report.citizen_status];
        const isSelected = report.id === selectedId;

        return (
          <div
            key={report.id}
            onClick={() => onSelect(report)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSelect(report)}
            className={`group flex items-start gap-3 p-3.5 cursor-pointer transition-colors ${
              isSelected ? 'bg-[#FEF3C7]/45' : 'hover:bg-[#F6F5F1]'
            }`}
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 border border-black/5"
              style={{ backgroundColor: cat.bg, color: cat.color }}
            >
              <CategoryIcon id={report.category_id} className="w-[18px] h-[18px]" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-[15.5px] leading-[1.32] font-semibold text-[#15171A] line-clamp-2 group-hover:text-[#C81E28] transition-colors">
                  {report.title}
                </h3>
                <button
                  type="button"
                  onClick={(e) => onUpvote(report, e)}
                  className={`press shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-full border text-[12.5px] font-semibold tabular cursor-pointer ${
                    report.has_upvoted
                      ? 'bg-[#C81E28] text-white border-[#C81E28]'
                      : 'bg-[#F6F5F1] text-[#15171A] border-[#15171A]/10 hover:border-[#C81E28]/40'
                  }`}
                  title="Anonymous upvote"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>{report.upvote_count}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1.5 text-[13px] text-[#5F5C55]">
                <span className="font-medium text-[#15171A]/85">{report.barangay}</span>
                <span>·</span>
                <span>{getCategoryLabel(report.category_id, lang)}</span>
                <span>·</span>
                <span>{formatRelativeTime(report.created_at, lang)}</span>
              </div>

              <div className="flex flex-wrap items-center gap-2 mt-2">
                <span
                  className="inline-flex items-center gap-1.5 text-[12px] font-semibold px-2.5 py-0.5 rounded-full"
                  style={{ color: status.color, backgroundColor: status.bg }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: status.dot }} />
                  {lang === 'tl' ? status.tl : status.en}
                </span>

                <span className="inline-flex items-center gap-1 text-[12px] text-[#5F5C55]">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: citizen.dot }} />
                  {lang === 'tl' ? citizen.tl : citizen.en}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
