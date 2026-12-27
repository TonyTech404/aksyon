import React, { useEffect, useMemo, useState } from 'react';
import { List, Map as MapIcon, Search } from 'lucide-react';
import type { CategoryId, CivicReport, Lang, Lgu, PollVote } from './lib/types';
import { CATEGORIES, getCategoryLabel } from './lib/categories';
import { t } from './lib/i18n';
import { fetchLgus, fetchReports, submitPollVote, toggleUpvote } from './lib/api';
import { findNearestLgu, SEED_LGUS } from './lib/seedData';
import { getSavedReportRefs } from './lib/deviceToken';
import { MapCanvas } from './components/MapCanvas';
import { TopBar } from './components/TopBar';
import { SummaryCard } from './components/SummaryCard';
import { ReportList } from './components/ReportList';
import { ReportDetailSheet } from './components/ReportDetailSheet';
import { ReportWizardModal } from './components/ReportWizardModal';
import { LguPickerModal } from './components/LguPickerModal';
import { MyReportsModal } from './components/MyReportsModal';
import { AdminConsoleModal } from './components/AdminConsoleModal';
import { ProgressModal } from './components/ProgressModal';
import { WelcomeOverlay } from './components/WelcomeOverlay';

export default function App() {
  const [lang, setLang] = useState<Lang>('tl');
  const [showWelcome, setShowWelcome] = useState(true);
  const [lgus, setLgus] = useState<Lgu[]>(SEED_LGUS);
  const [activeLgu, setActiveLgu] = useState<Lgu>(SEED_LGUS[0]);
  const [reports, setReports] = useState<CivicReport[]>([]);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryId | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'open' | 'in_progress' | 'resolved'>('all');
  const [mobileShowMap, setMobileShowMap] = useState(false);

  const [wizardOpen, setWizardOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [myReportsOpen, setMyReportsOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [progressOpen, setProgressOpen] = useState(false);
  const [pickedCoords, setPickedCoords] = useState<{ lat: number; lng: number }>({
    lat: SEED_LGUS[0].center_lat,
    lng: SEED_LGUS[0].center_lng,
  });

  useEffect(() => {
    fetchLgus().then((data) => {
      setLgus(data);
      if (data.length > 0) setActiveLgu(data[0]);
    });
    fetchReports().then(setReports);
  }, []);

  const lguReports = useMemo(
    () => reports.filter((r) => r.lgu_id === activeLgu.id),
    [reports, activeLgu.id]
  );

  const filteredReports = useMemo(() => {
    return lguReports.filter((r) => {
      if (categoryFilter !== 'all' && r.category_id !== categoryFilter) return false;
      if (statusFilter === 'open' && !['submitted', 'awaiting_lgu_rep'].includes(r.official_status)) return false;
      if (statusFilter === 'in_progress' && !['assigned', 'in_progress'].includes(r.official_status)) return false;
      if (statusFilter === 'resolved' && r.official_status !== 'resolved') return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const hay = `${r.title} ${r.barangay} ${r.ref_code} ${r.address_hint || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [lguReports, categoryFilter, statusFilter, searchQuery]);

  const selectedReport = useMemo(
    () => reports.find((r) => r.id === selectedReportId) ?? null,
    [reports, selectedReportId]
  );

  const handleUseLocation = () => {
    setShowWelcome(false);
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const nearest = findNearestLgu(pos.coords.latitude, pos.coords.longitude, lgus);
        setActiveLgu(nearest);
        setPickedCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      },
      () => {},
      { timeout: 6000 }
    );
  };

  const handleSelectLgu = (lgu: Lgu) => {
    setActiveLgu(lgu);
    setSelectedReportId(null);
    setPickedCoords({ lat: lgu.center_lat, lng: lgu.center_lng });
    setShowWelcome(false);
  };

  const handleUpvote = async (report: CivicReport, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const res = await toggleUpvote(report);
    setReports((prev) =>
      prev.map((r) =>
        r.id === report.id ? { ...r, has_upvoted: res.has_upvoted, upvote_count: res.upvote_count } : r
      )
    );
  };

  const handlePollVote = async (report: CivicReport, vote: PollVote) => {
    const res = await submitPollVote(report, vote);
    setReports((prev) =>
      prev.map((r) =>
        r.id === report.id
          ? {
              ...r,
              poll_fixed: res.poll_fixed,
              poll_open: res.poll_open,
              poll_worse: res.poll_worse,
              citizen_status: res.citizen_status,
              user_poll_vote: vote,
            }
          : r
      )
    );
  };

  const handleReportCreated = (created: CivicReport) => {
    setReports((prev) => [created, ...prev]);
    const targetLgu = lgus.find((l) => l.id === created.lgu_id);
    if (targetLgu) setActiveLgu(targetLgu);
    setSelectedReportId(created.id);
    setShowWelcome(false);
    setMobileShowMap(false);
  };

  const handleAdminUpdated = (updated: CivicReport) => {
    setReports((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
  };

  const openNeedingVerify = lguReports.filter(
    (r) => r.official_status !== 'resolved' && r.photos.length === 0
  ).length;

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#F6F5F1]">
      <MapCanvas
        lgu={activeLgu}
        reports={reports}
        selectedReportId={selectedReportId}
        showWelcome={showWelcome}
        onSelectReport={(report) => {
          const owning = lgus.find((l) => l.id === report.lgu_id);
          if (owning && owning.id !== activeLgu.id) setActiveLgu(owning);
          setSelectedReportId(report.id);
          setShowWelcome(false);
          setMobileShowMap(false);
        }}
        pickMode={wizardOpen}
        pickedCoords={pickedCoords}
        onPickCoords={setPickedCoords}
        onUserLocate={(coords) => {
          setPickedCoords(coords);
          const nearest = findNearestLgu(coords.lat, coords.lng, lgus);
          setActiveLgu(nearest);
        }}
      />

      {showWelcome ? (
        <WelcomeOverlay
          lang={lang}
          onUseLocation={handleUseLocation}
          onPickLgu={() => setPickerOpen(true)}
          onOpenProgress={() => setProgressOpen(true)}
        />
      ) : (
        <>
          <TopBar
            lang={lang}
            onToggleLang={() => setLang((prev) => (prev === 'tl' ? 'en' : 'tl'))}
            onOpenMyReports={() => setMyReportsOpen(true)}
            onOpenAdmin={() => setAdminOpen(true)}
            onOpenWizard={() => {
              setPickedCoords({ lat: activeLgu.center_lat, lng: activeLgu.center_lng });
              setWizardOpen(true);
            }}
            savedCount={getSavedReportRefs().length}
          />

          <button
            type="button"
            onClick={() => setMobileShowMap((v) => !v)}
            className="md:hidden fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-30 press flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#15171A] text-white text-[13.5px] font-semibold shadow-xl cursor-pointer"
          >
            {mobileShowMap ? <List className="w-4 h-4" /> : <MapIcon className="w-4 h-4" />}
            <span>{mobileShowMap ? t(lang, 'viewList') : t(lang, 'viewMap')}</span>
          </button>

          <aside
            className={`fixed z-20 sheet-glass transition-transform duration-300 ease-out
              left-0 right-0 bottom-0 top-[calc(64px+env(safe-area-inset-top))] rounded-t-[24px] px-4 pt-3 pb-[env(safe-area-inset-bottom)]
              md:top-[76px] md:left-7 md:bottom-7 md:right-auto md:w-[432px] md:h-auto md:rounded-[26px] md:p-4
              flex flex-col
              ${mobileShowMap ? 'translate-y-full md:translate-y-0' : 'translate-y-0'}
            `}
          >
            {/* Subtle mobile grab handle */}
            <div className="md:hidden w-10 h-1 rounded-full bg-[#15171A]/18 mx-auto mb-2.5 shrink-0" />
            {selectedReport ? (
              <ReportDetailSheet
                report={selectedReport}
                lang={lang}
                onBack={() => setSelectedReportId(null)}
                onUpvote={(r) => handleUpvote(r)}
                onVotePoll={handlePollVote}
              />
            ) : (
              <div className="flex flex-col h-full min-h-0">
                <div className="relative mb-3">
                  <Search className="w-4 h-4 text-[#5F5C55] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t(lang, 'searchPlaceholder')}
                    className="w-full rounded-xl bg-white/95 border border-[#15171A]/12 pl-10 pr-3 py-2.5 text-[15px] placeholder:text-[#5F5C55]/80 focus:outline-none focus:border-[#C81E28]"
                  />
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2.5">
                  {(
                    [
                      ['all', t(lang, 'all')],
                      ['open', t(lang, 'open')],
                      ['in_progress', t(lang, 'inProgress')],
                      ['resolved', t(lang, 'resolved')],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setStatusFilter(key)}
                      className={`press shrink-0 px-3.5 py-1.5 rounded-full text-[13px] font-semibold border cursor-pointer ${
                        statusFilter === key
                          ? 'bg-[#15171A] text-white border-[#15171A]'
                          : 'bg-white text-[#5F5C55] border-[#15171A]/10 hover:text-[#15171A]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="flex-1 overflow-y-auto sheet-scroll space-y-3 pr-0.5 pb-24 md:pb-2">
                  <SummaryCard
                    lgu={activeLgu}
                    reports={lguReports}
                    lang={lang}
                    onChangeLgu={() => setPickerOpen(true)}
                    onOpenProgress={() => setProgressOpen(true)}
                  />

                  {openNeedingVerify > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setPickedCoords({ lat: activeLgu.center_lat, lng: activeLgu.center_lng });
                        setWizardOpen(true);
                      }}
                      className="press w-full text-left rounded-2xl bg-[#FEE2E2]/70 border border-[#C81E28]/18 px-3.5 py-2.5 flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div>
                        <div className="text-[14px] font-semibold text-[#991B1B]">{t(lang, 'missionBannerTitle')}</div>
                        <div className="text-[12.5px] text-[#7F1D1D]/85">
                          <span className="font-bold tabular">{openNeedingVerify}</span> {t(lang, 'missionBannerSub')}
                        </div>
                      </div>
                      <span className="text-[12.5px] font-semibold px-3 py-1 rounded-full bg-[#C81E28] text-white shrink-0">
                        + {t(lang, 'photo')}
                      </span>
                    </button>
                  )}

                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                    <button
                      type="button"
                      onClick={() => setCategoryFilter('all')}
                      className={`press shrink-0 px-3 py-1 rounded-full text-[12.5px] font-semibold border cursor-pointer ${
                        categoryFilter === 'all'
                          ? 'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]/40'
                          : 'bg-white text-[#5F5C55] border-[#15171A]/10'
                      }`}
                    >
                      {t(lang, 'all')}
                    </button>
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCategoryFilter(categoryFilter === cat.id ? 'all' : cat.id)}
                        className={`press shrink-0 px-3 py-1 rounded-full text-[12.5px] font-medium border cursor-pointer ${
                          categoryFilter === cat.id
                            ? 'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]/40 font-semibold'
                            : 'bg-white text-[#5F5C55] border-[#15171A]/10 hover:text-[#15171A]'
                        }`}
                      >
                        {getCategoryLabel(cat.id, lang)}
                      </button>
                    ))}
                  </div>

                  <ReportList
                    reports={filteredReports}
                    lang={lang}
                    selectedId={selectedReportId}
                    onSelect={(r) => setSelectedReportId(r.id)}
                    onUpvote={handleUpvote}
                  />

                  <p className="text-[12px] text-center text-[#5F5C55] pt-2 pb-1">{t(lang, 'footerNotice')}</p>
                </div>
              </div>
            )}
          </aside>
        </>
      )}

      {wizardOpen && (
        <ReportWizardModal
          lang={lang}
          lgu={activeLgu}
          lgus={lgus}
          pickedCoords={pickedCoords}
          onClose={() => setWizardOpen(false)}
          onCreated={handleReportCreated}
        />
      )}

      {pickerOpen && (
        <LguPickerModal
          lgus={lgus}
          selectedId={activeLgu.id}
          onSelect={handleSelectLgu}
          onClose={() => setPickerOpen(false)}
        />
      )}

      {myReportsOpen && (
        <MyReportsModal
          lang={lang}
          reports={reports}
          onClose={() => setMyReportsOpen(false)}
          onOpenReport={(r) => {
            const owning = lgus.find((l) => l.id === r.lgu_id);
            if (owning) setActiveLgu(owning);
            setSelectedReportId(r.id);
            setShowWelcome(false);
            setMobileShowMap(false);
          }}
        />
      )}

      {adminOpen && (
        <AdminConsoleModal
          lang={lang}
          lgu={activeLgu}
          lgus={lgus}
          reports={reports}
          onClose={() => setAdminOpen(false)}
          onUpdated={handleAdminUpdated}
        />
      )}

      {progressOpen && (
        <ProgressModal
          lgus={lgus}
          reports={reports}
          onClose={() => setProgressOpen(false)}
          onSelectLgu={handleSelectLgu}
        />
      )}
    </div>
  );
}
