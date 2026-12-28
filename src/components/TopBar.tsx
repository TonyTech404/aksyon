import React from 'react';
import { ChevronDown, FileText, Globe, Plus, ShieldCheck } from 'lucide-react';
import type { Lang } from '../lib/types';
import { t } from '../lib/i18n';

interface TopBarProps {
  lang: Lang;
  onToggleLang: () => void;
  onOpenMenu: () => void;
  onOpenMyReports: () => void;
  onOpenAdmin: () => void;
  onOpenWizard: () => void;
  savedCount: number;
}

export const TopBar: React.FC<TopBarProps> = ({
  lang,
  onToggleLang,
  onOpenMenu,
  onOpenMyReports,
  onOpenAdmin,
  onOpenWizard,
  savedCount,
}) => {
  return (
    <header className="fixed top-[max(0.75rem,env(safe-area-inset-top))] left-3 right-3 md:top-5 md:left-7 md:right-7 z-30 flex items-center justify-between gap-2 pointer-events-none">
      {/* Clickable Brand Pill (opens Menu pop-up on mobile & desktop) */}
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label="Open AksyonPH menu"
        className="pointer-events-auto press flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-full sheet-glass hover:bg-white cursor-pointer shrink-0"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-[#C81E28] shadow-[0_0_0_3px_rgba(200,30,40,0.18)] shrink-0" />
        <span className="font-head font-bold tracking-[0.05em] text-[14.5px] sm:text-[16.5px] text-[#15171A] uppercase whitespace-nowrap">
          AksyonPH
        </span>
        <span className="hidden sm:inline-block text-[11px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#FEF3C7] text-[#B45309] border border-[#F59E0B]/25">
          BETA
        </span>
        <ChevronDown className="w-3.5 h-3.5 text-[#5F5C55] shrink-0" />
      </button>

      {/* Right Action Pills */}
      <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenMyReports}
          aria-label={t(lang, 'myReports')}
          title={t(lang, 'myReports')}
          className="press flex items-center gap-1.5 px-2.5 md:px-3.5 py-2 rounded-full sheet-glass text-[13px] md:text-[14px] font-medium text-[#15171A] hover:bg-white cursor-pointer"
        >
          <FileText className="w-4 h-4 text-[#B45309] shrink-0" />
          <span className="hidden md:inline">{t(lang, 'myReports')}</span>
          {savedCount > 0 && (
            <span className="tabular text-[11px] font-semibold px-1.5 rounded-full bg-[#15171A] text-white">
              {savedCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onOpenAdmin}
          aria-label={t(lang, 'adminPortal')}
          title={t(lang, 'adminPortal')}
          className="press md:hidden flex items-center justify-center p-2 rounded-full sheet-glass text-[#166534] hover:bg-white cursor-pointer"
        >
          <ShieldCheck className="w-4 h-4 shrink-0" />
        </button>

        <button
          type="button"
          onClick={onToggleLang}
          className="press flex items-center gap-1 px-2.5 sm:px-3.5 py-2 rounded-full sheet-glass text-[12.5px] sm:text-[14px] font-medium text-[#15171A] hover:bg-white cursor-pointer whitespace-nowrap"
          title="Switch language"
        >
          <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#5F5C55] shrink-0" />
          <span className="hidden sm:inline">{lang === 'tl' ? 'Taglish' : 'English'}</span>
          <span className="sm:hidden">{lang === 'tl' ? 'TL' : 'EN'}</span>
        </button>

        <button
          type="button"
          onClick={onOpenAdmin}
          className="press hidden md:flex items-center gap-1.5 px-3.5 py-2 rounded-full sheet-glass text-[14px] font-medium text-[#15171A] hover:bg-white cursor-pointer"
        >
          <ShieldCheck className="w-4 h-4 text-[#166534]" />
          <span>{t(lang, 'adminPortal')}</span>
        </button>

        <button
          type="button"
          onClick={onOpenWizard}
          className="press flex items-center gap-1 px-3 sm:px-4 py-2 rounded-full bg-[#C81E28] hover:bg-[#A91620] text-white text-[13px] sm:text-[14px] font-semibold shadow-[0_6px_18px_rgba(200,30,40,0.28)] cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4 stroke-[2.5] shrink-0" />
          <span className="hidden sm:inline">{t(lang, 'reportIssue')}</span>
          <span className="sm:hidden">Report</span>
        </button>
      </div>
    </header>
  );
};
