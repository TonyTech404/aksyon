import React from 'react';
import { CheckCircle2, Clock, X } from 'lucide-react';
import type { CivicReport, Lgu } from '../lib/types';

interface ProgressModalProps {
  lgus: Lgu[];
  reports: CivicReport[];
  onClose: () => void;
  onSelectLgu: (lgu: Lgu) => void;
}

export const ProgressModal: React.FC<ProgressModalProps> = ({ lgus, reports, onClose, onSelectLgu }) => {
  const activeLgus = lgus.filter((l) => l.admin_status === 'active').length;
  const resolved = reports.filter((r) => r.official_status === 'resolved').length;
  const resolutionPct = reports.length > 0 ? Math.round((resolved / reports.length) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-[2px] p-0 sm:p-4">
      <div className="w-full sm:max-w-[500px] max-h-[85dvh] bg-[#F6F5F1] rounded-t-3xl sm:rounded-3xl border border-[#15171A]/12 shadow-2xl flex flex-col overflow-hidden animate-sheet-in">
        <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-[#15171A]/10">
          <div>
            <h2 className="font-head font-semibold text-[20px] text-[#15171A]">AksyonLGU Nationwide Progress</h2>
            <p className="text-[12.5px] text-[#5F5C55]">Light up every city &amp; municipality in the Philippines</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="press w-8 h-8 rounded-full bg-[#F0EEE8] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto sheet-scroll space-y-4">
          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-white rounded-2xl border border-[#15171A]/10 p-3 text-center">
              <div className="font-head font-bold tabular text-[28px] text-[#15171A]">
                {activeLgus}/{lgus.length}
              </div>
              <div className="text-[12px] text-[#5F5C55]">Active LGUs</div>
            </div>
            <div className="bg-white rounded-2xl border border-[#15171A]/10 p-3 text-center">
              <div className="font-head font-bold tabular text-[28px] text-[#C81E28]">{reports.length}</div>
              <div className="text-[12px] text-[#5F5C55]">Total Reports</div>
            </div>
            <div className="bg-white rounded-2xl border border-[#15171A]/10 p-3 text-center">
              <div className="font-head font-bold tabular text-[28px] text-[#166534]">{resolutionPct}%</div>
              <div className="text-[12px] text-[#5F5C55]">Resolved</div>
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
                      {l.province} · <span className="tabular">{count}</span> reports
                    </div>
                  </div>
                  {l.admin_status === 'active' ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#166534] bg-[#DCFCE7] px-2.5 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" /> Active
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9A3412] bg-[#FFEDD5] px-2.5 py-0.5 rounded-full">
                      <Clock className="w-3 h-3" /> Awaiting Rep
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
