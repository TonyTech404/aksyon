import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Construction,
  FileText,
  Footprints,
  Globe,
  Lamp,
  Map as MapIcon,
  MapPin,
  Plus,
  Search,
  ShieldCheck,
  SignpostBig,
  ThumbsUp,
  Trash2,
  Trees,
  Waves,
  X,
} from 'lucide-react';
import type { CategoryId, CivicReport, Lang, Lgu } from '../lib/types';
import { CATEGORIES, getCategoryLabel } from '../lib/categories';
import { LANG_NAMES, STATUS_LABELS, t } from '../lib/i18n';
import { ReportList } from './ReportList';

interface GrabMobileHomeProps {
  lang: Lang;
  activeLgu: Lgu;
  lguReports: CivicReport[];
  filteredReports: CivicReport[];
  searchQuery: string;
  onSearchChange: (val: string) => void;
  categoryFilter: CategoryId | 'all';
  onCategoryChange: (cat: CategoryId | 'all') => void;
  statusFilter: 'all' | 'open' | 'in_progress' | 'resolved';
  onStatusChange: (status: 'all' | 'open' | 'in_progress' | 'resolved') => void;
  savedCount: number;
  onToggleLang: () => void;
  onOpenMenu: () => void;
  onOpenMyReports: () => void;
  onOpenAdmin: () => void;
  onOpenPicker: () => void;
  onOpenMap: () => void;
  onOpenProgress: () => void;
  onOpenWizard: (preselectedCategory?: CategoryId) => void;
  onSelectReport: (report: CivicReport) => void;
  onUpvote: (report: CivicReport, e: React.MouseEvent) => void;
}

const CAT_ICON: Record<CategoryId, React.FC<{ className?: string }>> = {
  garbage: Trash2,
  pothole: Construction,
  streetlight: Lamp,
  drainage: Waves,
  dumping: AlertTriangle,
  signage: SignpostBig,
  sidewalk: Footprints,
  other: Trees,
};

const CAT_SHORT: Record<CategoryId, Record<Lang, string>> = {
  garbage: { tl: 'Basura', en: 'Garbage', il: 'Basura', bi: 'Basura' },
  pothole: { tl: 'Lubak', en: 'Pothole', il: 'Abut', bi: 'Lungag' },
  streetlight: { tl: 'Ilaw', en: 'Lights', il: 'Silaw', bi: 'Suga' },
  drainage: { tl: 'Kanal', en: 'Drainage', il: 'Kanal', bi: 'Kanal' },
  dumping: { tl: 'Tambak', en: 'Dumping', il: 'Tambak', bi: 'Labay' },
  signage: { tl: 'Trapiko', en: 'Traffic', il: 'Trapiko', bi: 'Trapiko' },
  sidewalk: { tl: 'Bangketa', en: 'Sidewalk', il: 'Bangketa', bi: 'Sidewalk' },
  other: { tl: 'Iba pa', en: 'Other', il: 'Sabali', bi: 'Uban pa' },
};

export const GrabMobileHome: React.FC<GrabMobileHomeProps> = ({
  lang,
  activeLgu,
  lguReports,
  filteredReports,
  searchQuery,
  onSearchChange,
  categoryFilter,
  onCategoryChange,
  statusFilter,
  onStatusChange,
  savedCount,
  onToggleLang,
  onOpenMenu,
  onOpenMyReports,
  onOpenAdmin,
  onOpenPicker,
  onOpenMap,
  onOpenProgress,
  onOpenWizard,
  onSelectReport,
  onUpvote,
}) => {
  const [reportsPageOpen, setReportsPageOpen] = useState(false);
  const isTl = lang !== 'en';
  const copy = {
    locationLabel: { tl: 'Lokasyon mo ngayon', en: 'Viewing LGU', il: 'Lokasion mo ita', bi: 'Imong location karon' },
    whatsProblem: { tl: 'Anong problema?', en: 'Report Categories', il: 'Ania ti problema?', bi: 'Unsay problema?' },
    showAll: { tl: 'Ipakita lahat', en: 'Show all', il: 'Ipakita amin', bi: 'Ipakita tanan' },
    openReports: { tl: 'open na report', en: 'open reports', il: 'open a report', bi: 'open nga report' },
    resolvedWord: { tl: 'naayos', en: 'resolved', il: 'nasimpa', bi: 'naayo' },
    viewAllPins: { tl: 'Tingnan lahat ng pins sa mapa', en: 'Explore every pin on the map', il: 'Kitaen amin a pin iti mapa', bi: 'Tan-awa tanang pin sa mapa' },
    recentReports: { tl: 'Mga Recent na Report', en: 'Recent Reports', il: 'Dagiti Baro a Report', bi: 'Mga Bag-ong Report' },
    filterBrowse: { tl: 'I-filter at i-browse lahat', en: 'Filter & browse all', il: 'I-filter ken kitaen amin', bi: 'I-filter ug tan-awa tanan' },
    trending: { tl: 'Pinaka-inupvote sa area', en: 'Trending near you', il: 'Kaaduan ti upvote ditoy', bi: 'Daghang upvote diri' },
    viewBtn: { tl: 'Tingnan →', en: 'View →', il: 'Kitaen →', bi: 'Tan-awa →' },
    searchPlaceholder: { tl: 'Hanapin ang street o barangay', en: 'Search street or barangay', il: 'Biroken ti street wenno barangay', bi: 'Pangita og street o barangay' },
    backHome: { tl: 'Balik sa home', en: 'Back to home', il: 'Sublian ti home', bi: 'Balik sa home' },
  };
  const openCount = lguReports.filter(
    (r) => r.official_status === 'submitted' || r.official_status === 'awaiting_lgu_rep' || r.official_status === 'assigned'
  ).length;
  const resolvedCount = lguReports.filter((r) => r.official_status === 'resolved').length;
  const trending = [...lguReports]
    .filter((r) => r.official_status !== 'resolved' && r.official_status !== 'rejected')
    .sort((a, b) => b.upvote_count - a.upvote_count)
    .slice(0, 6);

  if (reportsPageOpen) {
    return (
      <div className="md:hidden fixed inset-0 z-20 bg-[#F6F5F1] flex flex-col overflow-hidden animate-page-in">
        {/* Dedicated Reports Page Header */}
        <div className="bg-white border-b border-[#15171A]/10 px-4 pt-[max(0.85rem,env(safe-area-inset-top))] pb-3 space-y-3 shrink-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => {
                  setReportsPageOpen(false);
                  onCategoryChange('all');
                }}
                aria-label={copy.backHome[lang]}
                className="press shrink-0 w-9 h-9 rounded-full bg-[#F0EEE8] hover:bg-[#E5E2D9] flex items-center justify-center text-[#15171A] cursor-pointer"
              >
                <ArrowLeft className="w-4.5 h-4.5" />
              </button>
              <div className="min-w-0">
                <h1 className="font-head font-bold text-[18px] leading-tight text-[#15171A] truncate">
                  {categoryFilter !== 'all'
                    ? getCategoryLabel(categoryFilter, lang)
                    : copy.recentReports[lang]}
                </h1>
                <p className="text-[12px] text-[#5F5C55] truncate">
                  {activeLgu.name} · <span className="tabular">{filteredReports.length}</span> {t(lang, 'reportsCount')}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenMap}
              className="press shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#15171A] text-white text-[12.5px] font-semibold cursor-pointer"
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>{t(lang, 'viewMap')}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex-1 min-w-0 flex items-center gap-2 bg-[#F6F5F1] rounded-xl border border-[#15171A]/10 pl-3 pr-2 py-2">
              <Search className="w-4 h-4 text-[#5F5C55] shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={copy.searchPlaceholder[lang]}
                className="flex-1 min-w-0 bg-transparent text-[15px] text-[#15171A] placeholder:text-[#5F5C55]/75 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="p-1 rounded-lg text-[#5F5C55] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <select
              value={categoryFilter}
              onChange={(e) => onCategoryChange(e.target.value as CategoryId | 'all')}
              aria-label="Filter by category"
              className="shrink-0 max-w-[120px] rounded-xl bg-white border border-[#15171A]/12 px-2.5 py-2.5 text-[13px] font-normal text-[#15171A] focus:outline-none focus:border-[#C81E28] shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
            >
              <option value="all" className="bg-white text-[#15171A]">{isTl ? 'Lahat' : 'All'}</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id} className="bg-white text-[#15171A]">
                  {CAT_SHORT[cat.id][lang]}
                </option>
              ))}
            </select>
          </div>

          {/* Clean underline status tabs (no stacked pill clutter) */}
          <div className="grid grid-cols-4 border-b border-[#15171A]/10 -mx-4 px-2 -mb-3">
            {(
              [
                ['all', t(lang, 'all')],
                ['open', t(lang, 'open')],
                ['in_progress', t(lang, 'inProgress')],
                ['resolved', t(lang, 'resolved')],
              ] as const
            ).map(([key, label]) => {
              const active = statusFilter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onStatusChange(key)}
                  className={`relative py-2.5 text-[13px] text-center transition-colors cursor-pointer whitespace-nowrap ${
                    active ? 'font-bold text-[#C81E28]' : 'font-medium text-[#5F5C55]'
                  }`}
                >
                  {label}
                  {active && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2.5px] rounded-full bg-[#C81E28]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Report List */}
        <div className="flex-1 overflow-y-auto sheet-scroll p-4 pb-[max(5.5rem,calc(env(safe-area-inset-bottom)+4.5rem))]">
          <ReportList
            reports={filteredReports}
            selectedId={null}
            lang={lang}
            onSelect={onSelectReport}
            onUpvote={onUpvote}
          />
        </div>

        {/* Single Floating Primary CTA */}
        <button
          type="button"
          onClick={() => onOpenWizard(categoryFilter !== 'all' ? categoryFilter : undefined)}
          className="press fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-30 flex items-center gap-1.5 px-5 py-3 rounded-full bg-[#C81E28] hover:bg-[#A91620] text-white text-[14.5px] font-semibold shadow-[0_10px_28px_rgba(200,30,40,0.38)] cursor-pointer"
        >
          <Plus className="w-4.5 h-4.5 stroke-[2.5]" />
          <span>{isTl ? 'Mag-report' : 'Report'}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="md:hidden fixed inset-0 z-20 h-[100dvh] bg-[#F6F5F1] overflow-y-auto overscroll-y-none flex flex-col">
      {/* Grab-style Red Header */}
      <div className="shrink-0 bg-gradient-to-br from-[#C81E28] via-[#B41922] to-[#8F121B] text-white px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-8">
        {/* Top Action Row */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open AksyonPH menu"
            className="press flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-white cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-white shadow-[0_0_0_3px_rgba(255,255,255,0.22)]" />
            <span className="font-head font-bold tracking-[0.05em] text-[14.5px] uppercase">AksyonPH</span>
            <ChevronDown className="w-3.5 h-3.5 text-white/80" />
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenMyReports}
              aria-label={t(lang, 'myReports')}
              className="press relative w-9 h-9 rounded-full bg-white/15 border border-white/20 flex items-center justify-center text-white cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              {savedCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#15171A] text-white text-[10px] font-bold flex items-center justify-center tabular">
                  {savedCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={onOpenAdmin}
              aria-label={t(lang, 'adminPortal')}
              className="press w-9 h-9 rounded-full bg-white/15 border border-white/20 flex items-center justify-center text-white cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onToggleLang}
              aria-label="Switch language"
              className="press h-9 px-2.5 rounded-full bg-white/15 border border-white/20 flex items-center gap-1 text-[12px] font-semibold text-white cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{LANG_NAMES[lang].short}</span>
            </button>
          </div>
        </div>

        {/* Location Row */}
        <button
          type="button"
          onClick={onOpenPicker}
          className="press mt-4 w-full text-left flex items-center justify-between gap-2 cursor-pointer"
        >
          <div className="min-w-0">
            <div className="text-[11.5px] font-medium text-white/80 uppercase tracking-wider">
              {copy.locationLabel[lang]}
            </div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <MapPin className="w-4 h-4 text-[#FFE082] shrink-0" />
              <span className="font-head font-bold text-[20px] leading-tight truncate">{activeLgu.name}</span>
              <ChevronDown className="w-4 h-4 text-white/85 shrink-0" />
            </div>
          </div>
          {activeLgu.admin_status === 'active' ? (
            <span className="shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#166534]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" /> Active
            </span>
          ) : (
            <span className="shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/20 text-white border border-white/25">
              Inactive
            </span>
          )}
        </button>
      </div>

      {/* Overlapping Grab-style Search Pill */}
      <div className="shrink-0 px-4 -mt-5 relative z-10">
        <div className="flex items-center gap-2 bg-white rounded-2xl shadow-[0_8px_24px_rgba(21,23,26,0.10)] border border-[#15171A]/8 pl-3.5 pr-2 py-2">
          <Search className="w-4.5 h-4.5 text-[#C81E28] shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              onSearchChange(e.target.value);
              if (e.target.value.trim()) setReportsPageOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setReportsPageOpen(true);
            }}
            placeholder={copy.searchPlaceholder[lang]}
            className="flex-1 min-w-0 bg-transparent text-[15px] text-[#15171A] placeholder:text-[#5F5C55]/75 focus:outline-none"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="p-1.5 rounded-xl bg-[#F0EEE8] text-[#5F5C55] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenMap}
              className="press shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#15171A] text-white text-[12.5px] font-semibold cursor-pointer"
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>{t(lang, 'viewMap')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-4 pt-3.5 pb-[max(1rem,env(safe-area-inset-bottom))] space-y-3">
        {/* 4×2 Grab-style Category Shortcut Grid */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-head font-semibold text-[15px] text-[#15171A]">
              {copy.whatsProblem[lang]}
            </h2>
            {categoryFilter !== 'all' && (
              <button
                type="button"
                onClick={() => onCategoryChange('all')}
                className="text-[12.5px] font-semibold text-[#C81E28] cursor-pointer"
              >
                {copy.showAll[lang]}
              </button>
            )}
          </div>
          <div className="grid grid-cols-4 gap-2">
            {CATEGORIES.map((cat) => {
              const Icon = CAT_ICON[cat.id];
              const active = categoryFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    onCategoryChange(cat.id);
                    setReportsPageOpen(true);
                  }}
                  className={`press flex flex-col items-center gap-1 py-2 px-1 rounded-2xl bg-white border transition-all cursor-pointer ${
                    active
                      ? 'border-[#C81E28] ring-2 ring-[#C81E28]/15 shadow-sm'
                      : 'border-[#15171A]/8'
                  }`}
                >
                  <span
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: cat.bg, color: cat.color }}
                  >
                    <Icon className="w-[18px] h-[18px]" />
                  </span>
                  <span className="text-[11px] font-semibold text-[#15171A] leading-tight text-center">
                    {CAT_SHORT[cat.id][lang]}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Quick Live Map Banner Card */}
        <button
          type="button"
          onClick={onOpenMap}
          className="press w-full text-left rounded-2xl bg-white border border-[#15171A]/10 px-4 py-3.5 flex items-center justify-between gap-3 shadow-sm cursor-pointer"
        >
          <div className="min-w-0">
            <div className="font-head font-semibold text-[15.5px] text-[#15171A] truncate">
              {openCount} {copy.openReports[lang]} · {resolvedCount} {copy.resolvedWord[lang]}
            </div>
            <div className="text-[12.5px] text-[#5F5C55] mt-0.5">
              {activeLgu.province} · {copy.viewAllPins[lang]}
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#5F5C55] shrink-0" />
        </button>

        {/* Compact CTA Card to open dedicated Recent Reports page */}
        <button
          type="button"
          onClick={() => {
            onCategoryChange('all');
            setReportsPageOpen(true);
          }}
          className="press w-full text-left rounded-2xl bg-white border border-[#15171A]/10 px-4 py-3.5 flex items-center justify-between gap-3 shadow-sm cursor-pointer"
        >
          <div className="min-w-0">
            <div className="font-head font-semibold text-[15.5px] text-[#15171A] truncate">
              {copy.recentReports[lang]}
            </div>
            <div className="text-[12.5px] text-[#5F5C55] mt-0.5">
              <span className="tabular font-semibold">{lguReports.length}</span> {t(lang, 'reportsCount')} · {copy.filterBrowse[lang]}
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-[#5F5C55] shrink-0" />
        </button>

        {/* Horizontal Swipe Trending Cards */}
        {trending.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-2.5">
              <h2 className="font-head font-semibold text-[15px] text-[#15171A]">
                {copy.trending[lang]}
              </h2>
              <button
                type="button"
                onClick={onOpenProgress}
                className="text-[12.5px] font-semibold text-[#5F5C55] hover:text-[#C81E28] cursor-pointer"
              >
                {t(lang, 'ourProgress')} →
              </button>
            </div>
            <div className="flex gap-3 overflow-x-auto overscroll-x-contain no-scrollbar pb-1 -mx-4 px-4">
              {trending.map((r) => {
                const st = STATUS_LABELS[r.official_status];
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => onSelectReport(r)}
                    className="press shrink-0 w-[236px] text-left bg-white rounded-2xl border border-[#15171A]/10 p-3.5 shadow-sm flex flex-col justify-between gap-2.5 cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span
                          className="inline-flex items-center gap-1 text-[10.5px] font-semibold px-2 py-0.5 rounded-full"
                          style={{ backgroundColor: st.bg, color: st.color }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: st.dot }} />
                          {st[lang]}
                        </span>
                        <span className="text-[11px] font-mono text-[#5F5C55]">{r.ref_code}</span>
                      </div>
                      <div className="font-semibold text-[14px] text-[#15171A] leading-snug line-clamp-2">
                        {r.title}
                      </div>
                      <div className="text-[12px] text-[#5F5C55] mt-1 truncate">
                        {r.barangay} · {getCategoryLabel(r.category_id, lang)}
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-[#15171A]/8">
                      <span className="text-[12px] font-semibold text-[#15171A] inline-flex items-center gap-1 tabular">
                        <ThumbsUp className="w-3.5 h-3.5 text-[#C81E28]" />
                        {r.upvote_count}
                      </span>
                      <span className="text-[12px] font-semibold text-[#C81E28]">
                        {copy.viewBtn[lang]}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
