import React from 'react';
import { ArrowLeft, CheckCircle2, Clock, X } from 'lucide-react';
import type { CivicReport, Lang, Lgu } from '../lib/types';

interface ProgressModalProps {
  lang: Lang;
  lgus: Lgu[];
  reports: CivicReport[];
  onClose: () => void;
  onBackToMenu?: () => void;
  onSelectLgu: (lgu: Lgu) => void;
}

export const ProgressModal: React.FC<ProgressModalProps> = ({
  lang,
  lgus,
  reports,
  onClose,
  onBackToMenu,
  onSelectLgu,
}) => {
  const isTl = lang === 'tl';
  const activeLgus = lgus.filter((l) => l.admin_status === 'active').length;
  const resolved = reports.filter((r) => r.official_status === 'resolved').length;
  const resolutionPct = reports.length > 0 ? Math.round((resolved / reports.length) * 100) : 0;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#F6F5F1] sm:bg-black/45 sm:backdrop-blur-[2px] p-0 sm:p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="AksyonPH Nationwide Progress"
        onClick={(e) => e.stopPropagation()}
        className="w-full h-[100dvh] rounded-none pt-[env(safe-area-inset-top)] sm:h-auto sm:pt-0 sm:max-w-[500px] sm:max-h-[85dvh] sm:rounded-3xl bg-[#F6F5F1] border-0 sm:border sm:border-[#15171A]/12 sm:shadow-2xl flex flex-col overflow-hidden animate-page-in"
      >
        <div className="flex items-start justify-between gap-3 px-5 py-4 bg-white border-b border-[#15171A]/10">
          <div className="flex items-start gap-3 min-w-0">
            {onBackToMenu && (
              <button
                type="button"
                onClick={onBackToMenu}
                className="press shrink-0 mt-0.5 w-8 h-8 rounded-full bg-[#F0EEE8] hover:bg-[#E5E2D9] flex items-center justify-center text-[#15171A] cursor-pointer"
                aria-label={isTl ? 'Balik sa menu' : 'Back to menu'}
                title={isTl ? 'Balik sa menu' : 'Back to menu'}
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div className="min-w-0">
              <h2 className="font-head font-semibold text-[20px] leading-tight text-[#15171A]">
                AksyonPH Nationwide Progress
              </h2>
              <p className="text-[12.5px] text-[#5F5C55] mt-0.5">
                {isTl
                  ? 'Sama-samang pailawin ang bawat lungsod at bayan sa Pilipinas'
                  : 'Light up every city & municipality in the Philippines'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isTl ? 'Isara' : 'Close'}
            className="press shrink-0 w-8 h-8 rounded-full bg-[#F0EEE8] hover:bg-[#E5E2D9] flex items-center justify-center text-[#15171A] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] overflow-y-auto sheet-scroll space-y-4">
          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-white rounded-2xl border border-[#15171A]/10 p-3 text-center">
              <div className="font-head font-bold tabular text-[28px] text-[#15171A]">
                {activeLgus}/{lgus.length}
              </div>
              <div className="text-[12px] text-[#5F5C55]">{isTl ? 'Active na LGUs' : 'Active LGUs'}</div>
            </div>
            <div className="bg-white rounded-2xl border border-[#15171A]/10 p-3 text-center">
              <div className="font-head font-bold tabular text-[28px] text-[#C81E28]">{reports.length}</div>
              <div className="text-[12px] text-[#5F5C55]">{isTl ? 'Lahat ng Report' : 'Total Reports'}</div>
            </div>
            <div className="bg-white rounded-2xl border border-[#15171A]/10 p-3 text-center">
              <div className="font-head font-bold tabular text-[28px] text-[#166534]">{resolutionPct}%</div>
              <div className="text-[12px] text-[#5F5C55]">{isTl ? 'Naayos na' : 'Resolved'}</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#15171A]/10 overflow-hidden divide-y divide-[#15171A]/8">
            {lgus.map((l) => {
              const count = reports.filter((r) => r.lgu_id === l.id).length;
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => {
                    onSelectLgu(l);
                    onClose();
                  }}
                  className="press w-full flex items-center justify-between gap-2 px-4 py-3 text-left hover:bg-[#F6F5F1] cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="font-semibold text-[14.5px] text-[#15171A] truncate">{l.name}</div>
                    <div className="text-[12px] text-[#5F5C55]">
                      {l.province} · <span className="tabular">{count}</span> {isTl ? 'ulat' : 'reports'}
                    </div>
                  </div>
                  {l.admin_status === 'active' ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#166534] bg-[#DCFCE7] px-2.5 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" /> Active
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9A3412] bg-[#FFEDD5] px-2.5 py-0.5 rounded-full">
                      <Clock className="w-3 h-3" /> {isTl ? 'Naghihintay' : 'Awaiting Rep'}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
