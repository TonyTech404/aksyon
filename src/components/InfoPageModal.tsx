import React, { useState } from 'react';
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  ChevronDown,
  Code2,
  Eye,
  HandHeart,
  MapPin,
  Shield,
  ShieldCheck,
  Target,
  Users,
  X,
} from 'lucide-react';
import type { InfoPageId } from './BrandMenuModal';
import type { Lang } from '../lib/types';

interface InfoPageModalProps {
  page: InfoPageId;
  lang: Lang;
  onBackToMenu: () => void;
  onClose: () => void;
  onOpenReport: () => void;
  onOpenProgress: () => void;
}

const PAGE_TITLES: Record<InfoPageId, { title: Record<Lang, string>; subtitle: Record<Lang, string> }> = {
  about: {
    title: {
      tl: 'Tungkol sa AksyonPH',
      en: 'About AksyonPH',
      il: 'Maipanggep iti AksyonPH',
      bi: 'Bahin sa AksyonPH',
    },
    subtitle: {
      tl: 'Independent at transparent na pag-report ng problema sa buong Pilipinas',
      en: 'Independent, transparent civic issue reporting for the Philippines',
      il: 'Independent ken transparent a pag-report ti problema iti Pilipinas',
      bi: 'Independent ug transparent nga pag-report sa problema sa Pilipinas',
    },
  },
  'how-it-works': {
    title: {
      tl: 'Paano Ito Gumagana',
      en: 'How It Works',
      il: 'Kasano Daytoy Agandar',
      bi: 'Unsaon Paggamit',
    },
    subtitle: {
      tl: 'Mag-report ng sira o hazard in under a minute. Hindi kailangan ng account.',
      en: 'Report a hazard in under a minute. No account required.',
      il: 'Ag-report ti dadael iti nababa ngem maysa a minuto. Di masapul ti account.',
      bi: 'Pag-report og guba sulod sa usa ka minuto. Dili kinahanglan og account.',
    },
  },
  contribute: {
    title: {
      tl: 'Paano Tumulong',
      en: 'How to Contribute',
      il: 'Kasano Makatulong',
      bi: 'Unsaon Pagtabang',
    },
    subtitle: {
      tl: 'Residents, volunteers, LGU offices, at devs, lahat pwedeng makiisa',
      en: 'Every resident, volunteer, LGU office, and developer can help',
      il: 'Residents, volunteers, LGU offices, ken devs, mabalin makipaset amin',
      bi: 'Residents, volunteers, LGU offices, ug devs, tanan pwede motabang',
    },
  },
  faq: {
    title: {
      tl: 'Mga Tanong (FAQs)',
      en: 'Frequently Asked Questions',
      il: 'Dagiti Saludsod (FAQs)',
      bi: 'Mga Pangutana (FAQs)',
    },
    subtitle: {
      tl: 'Tungkol sa privacy, reporting limits, verification, at LGU onboarding',
      en: 'Privacy, reporting limits, verification, and LGU onboarding',
      il: 'Maipanggep iti privacy, limits, verification, ken LGU onboarding',
      bi: 'Bahin sa privacy, limits, verification, ug LGU onboarding',
    },
  },
  terms: {
    title: { tl: 'Terms of Use', en: 'Terms of Use', il: 'Terms of Use', bi: 'Terms of Use' },
    subtitle: {
      tl: 'Simple guidelines para manatiling safe, tapat, at helpful ang AksyonPH',
      en: 'Simple guidelines to keep AksyonPH safe, honest, and useful',
      il: 'Simple a palagip tapno natalged ken pudno ti AksyonPH',
      bi: 'Simple nga guidelines para safe, tinuod, ug helpful ang AksyonPH',
    },
  },
  privacy: {
    title: { tl: 'Privacy Policy', en: 'Privacy Policy', il: 'Privacy Policy', bi: 'Privacy Policy' },
    subtitle: {
      tl: 'Ginawa talaga para safe at Zero-PII ang bawat citizen',
      en: 'Built from the ground up with Zero-PII anonymity for citizens',
      il: 'Naaramid tapno safe ken Zero-PII ti tunggal citizen',
      bi: 'Gihimo gyud para safe ug Zero-PII ang matag citizen',
    },
  },
};

const FAQ_ITEMS: Array<{ q: { tl: string; en: string }; a: { tl: string; en: string } }> = [
  {
    q: {
      tl: 'Kailangan ko ba ng account o phone number para mag-report?',
      en: 'Do I need an account or phone number to submit a report?',
    },
    a: {
      tl: 'Hindi. 100% anonymous ang pag-report, pag-upvote, at pag-check. Isang local anonymous token lang ang naka-save sa browser mo para mabalikan mo yung mga AKL- reference codes mo.',
      en: 'No. Resident reporting, upvoting, and verification polls are 100% anonymous. Your browser stores only a local anonymous token so you can revisit your submitted AKL- reference codes.',
    },
  },
  {
    q: {
      tl: 'Makikita ba ng iba yung IP address o GPS data galing sa picture ko?',
      en: 'Can anyone see my IP address or phone GPS data from my photo?',
    },
    a: {
      tl: 'Hindi. Bago pa ma-upload, nire-resize at kino-compress sa WebP (max 250 KB) ang photo at tinatanggal lahat ng EXIF/GPS metadata direkta sa phone mo. Hindi rin kasama ang IP hash o reporter token sa public APIs.',
      en: 'No. Photos are resized, re-encoded to WebP (max 250 KB), and stripped of all EXIF/GPS metadata on your device before uploading. Public report APIs never expose IP hashes or reporter tokens.',
    },
  },
  {
    q: {
      tl: 'Paano kung "Awaiting LGU Rep" pa yung nakalagay sa lungsod o bayan namin?',
      en: 'What happens if my city or municipality says "Awaiting LGU Rep"?',
    },
    a: {
      tl: 'Pasok pa rin ang report mo at makikita agad sa mapa! Pwede itong i-upvote at i-check ng mga kapitbahay habang hinihintay pa natin ang verified LGU admin na mag-onboard.',
      en: 'Your report is still accepted and published publicly on the map so neighbors can see, upvote, and verify it while waiting for a verified city or municipal administrator to onboard.',
    },
  },
  {
    q: {
      tl: 'Bakit may limit na 3 reports kada oras?',
      en: 'Why is there a limit of 3 reports per hour?',
    },
    a: {
      tl: 'Para maiwasan ang spam pero sapat pa rin para sa commuters at residents na maraming nakikitang tunay na hazard. CGNAT-friendly rin ito para sa Globe, Smart, DITO, at Converge users.',
      en: 'To protect the platform from spam while still allowing active commuters and barangay residents to report multiple genuine hazards. Limits are CGNAT-friendly for Globe, Smart, DITO, and Converge users.',
    },
  },
  {
    q: {
      tl: 'Paano gumagana yung "Nandiyan pa ba ito?" verification poll?',
      en: 'How does the "Naayos na ba?" citizen verification poll work?',
    },
    a: {
      tl: 'Kahit sinong dumadaan sa lugar pwedeng mag-tap ng Ayos na, Nandiyan pa, o Lumala. Anonymous din ito, at nakakatulong para siguradong totoo sa aktuwal ang status ng bawat report.',
      en: 'Anyone passing by a reported location can anonymously tap Fixed (Ayos na), Still there (Nandiyan pa), or Worse (Lumala). This keeps official LGU updates honest and grounded in reality.',
    },
  },
  {
    q: {
      tl: 'Official government website ba ang AksyonPH?',
      en: 'Is AksyonPH an official government website?',
    },
    a: {
      tl: 'Hindi. Independent civic initiative ang AksyonPH na ginawa para matulungan ang bawat Pinoy na i-document ang local issues at makipagtulungan nang maayos sa LGUs sa lahat ng 1,634 lungsod at bayan.',
      en: 'No. AksyonPH is an independent civic initiative designed to help everyday Filipinos document local issues and partner constructively with LGUs across all 1,634 cities and municipalities.',
    },
  },
];

export const InfoPageModal: React.FC<InfoPageModalProps> = ({
  page,
  lang,
  onBackToMenu,
  onClose,
  onOpenReport,
  onOpenProgress,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const meta = PAGE_TITLES[page];
  const contentLang: 'tl' | 'en' = lang === 'en' ? 'en' : 'tl';
  const isTl = contentLang === 'tl';

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#F6F5F1] sm:bg-black/45 sm:backdrop-blur-[2px] p-0 sm:p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={meta.title[lang]}
        onClick={(e) => e.stopPropagation()}
        className="w-full h-[100dvh] rounded-none pt-[env(safe-area-inset-top)] sm:h-auto sm:pt-0 sm:max-w-[680px] sm:max-h-[92dvh] sm:rounded-3xl bg-[#F6F5F1] border-0 sm:border sm:border-[#15171A]/12 sm:shadow-2xl flex flex-col overflow-hidden animate-page-in"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 py-4 bg-white border-b border-[#15171A]/10">
          <div className="flex items-start gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackToMenu}
              className="press shrink-0 mt-0.5 w-8 h-8 rounded-full bg-[#F0EEE8] hover:bg-[#E5E2D9] flex items-center justify-center text-[#15171A] cursor-pointer"
              aria-label={isTl ? 'Balik sa menu' : 'Back to menu'}
              title={isTl ? 'Balik sa menu' : 'Back to menu'}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <h2 className="font-head font-bold text-[21px] leading-tight text-[#15171A]">
                {meta.title[lang]}
              </h2>
              <p className="text-[13px] text-[#5F5C55] mt-0.5">{meta.subtitle[lang]}</p>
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

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto sheet-scroll p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-4 text-[14px] leading-relaxed text-[#15171A]/90">
          {page === 'about' && (
            <>
              <div className="bg-white rounded-2xl border border-[#15171A]/10 p-5 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[#C81E28]">
                  <Target className="w-4 h-4" /> {isTl ? 'Mission Namin' : 'Our Mission'}
                </div>
                <p className="text-[14px] leading-relaxed text-[#15171A]">
                  {isTl
                    ? 'Bigyan ang bawat Pinoy sa kahit anong lungsod o bayan ng mabilis, safe, at anonymous na paraan para i-report ang mga everyday civic hazards at i-track ito nang open hanggang maayos.'
                    : 'To give every Filipino in every city and municipality a fast, safe, and anonymous way to document everyday civic hazards and track them openly until they are fixed.'}
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-[#15171A]/10 p-5 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[#B45309]">
                  <Eye className="w-4 h-4" /> {isTl ? 'Vision Namin' : 'Our Vision'}
                </div>
                <p className="text-[14px] leading-relaxed text-[#15171A]">
                  {isTl
                    ? 'Isang Pilipinas kung saan ang lubak, tambak na basura, madilim na kalsada, baradong kanal, at sirang bangketa ay nakikita agad, naaayos ayon sa tunay na pangangailangan ng residents, at transparent sa tulong ng open collaboration ng community at LGUs.'
                    : 'A Philippines where potholes, uncollected garbage, dark streets, clogged drains, and broken sidewalks are spotted early, prioritized by real citizen impact, and resolved transparently through open collaboration between communities and LGUs.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    icon: Shield,
                    title: isTl ? 'Anonymous First' : 'Anonymous First',
                    text: isTl
                      ? 'Walang resident accounts. Hindi kailangan ng pangalan, email, o phone number.'
                      : 'Zero resident accounts. No names, emails, or phone numbers required.',
                  },
                  {
                    icon: MapPin,
                    title: isTl ? 'Lahat ng 1,634 LGUs' : 'All 1,634 LGUs',
                    text: isTl
                      ? 'Kasama lahat ng official na lungsod at bayan sa Pilipinas gamit ang PSGC codes.'
                      : 'Every official Philippine city and municipality mapped with PSGC codes.',
                  },
                  {
                    icon: CheckCircle2,
                    title: isTl ? 'Dual Verification' : 'Dual Verification',
                    text: isTl
                      ? 'Sabay ang official LGU updates at totoong check mula sa mga dumadaang citizens.'
                      : 'Pairs official LGU updates with real-world citizen ground-truth checks.',
                  },
                ].map((card) => (
                  <div key={card.title} className="bg-white rounded-2xl border border-[#15171A]/10 p-4 space-y-1.5">
                    <card.icon className="w-5 h-5 text-[#C81E28]" />
                    <div className="font-semibold text-[15px] text-[#15171A]">{card.title}</div>
                    <p className="text-[14px] text-[#5F5C55] leading-relaxed">{card.text}</p>
                  </div>
                ))}
              </div>

              <div className="bg-[#FEF3C7]/70 border border-[#F59E0B]/30 rounded-2xl p-4 text-[14px] leading-relaxed text-[#92400E]">
                {isTl ? (
                  <>
                    <strong>Paalala:</strong> Independent at citizen-built ang AksyonPH. Hindi ito connected o operated ng kahit anong government agency. Kapag life-threatening emergency, tumawag agad sa <strong>911</strong>.
                  </>
                ) : (
                  <>
                    <strong>Disclaimer:</strong> AksyonPH is an independent, citizen-built platform. It is not affiliated with or operated by any government agency. For life-threatening emergencies, always call <strong>911</strong>.
                  </>
                )}
              </div>
            </>
          )}

          {page === 'how-it-works' && (
            <>
              <div className="space-y-3">
                {[
                  {
                    step: '01',
                    title: isTl ? 'May nakita kang problema? I-pin mo' : 'Spot an issue & pin it',
                    text: isTl
                      ? 'I-tap ang + Report, pumili sa 8 categories, tapos i-tap ang Autofill via GPS para kusang makuha ang city, barangay, at kalapit na street.'
                      : 'Tap + Report, choose one of the 8 civic categories, and tap Autofill via GPS to detect your city, barangay, and nearby street automatically.',
                    icon: MapPin,
                  },
                  {
                    step: '02',
                    title: isTl ? 'Mag-attach ng optimized na photo proof' : 'Attach optimized photo proof',
                    text: isTl
                      ? 'Magdagdag ng hanggang 3 photos (wide view, close-up, landmark). Auto-compressed ito sa ≤ 250 KB WebP at tanggal lahat ng EXIF/GPS metadata direkta sa phone mo.'
                      : 'Add up to 3 guided photos (wide view, close-up, landmark). Images are auto-compressed to ≤ 250 KB WebP and stripped of EXIF/GPS metadata right on your phone.',
                    icon: Camera,
                  },
                  {
                    step: '03',
                    title: isTl ? 'Kunin ang anonymous mong AKL- code' : 'Get your anonymous AKL- code',
                    text: isTl
                      ? 'Live agad sa mapa ang report mo, kahit Awaiting Rep pa ang LGU. I-save ang AKL- code para ma-check mo anytime sa Mga Report Ko.'
                      : 'Your report goes live immediately on the map, even if the LGU is still Awaiting Rep. Save your AKL- reference code to check progress anytime in My Reports.',
                    icon: ShieldCheck,
                  },
                  {
                    step: '04',
                    title: isTl ? 'I-upvote, ayusin, at i-verify' : 'Upvote, resolve & verify',
                    text: isTl
                      ? 'Pwedeng i-upvote ng kapitbahay para iwas duplicate. Nagpo-post ng updates at "After" proof photo ang verified LGU admins, tapos citizens ang magko-confirm sa 1-tap poll.'
                      : 'Neighbors upvote existing pins to avoid duplicates. Verified LGU admins post updates and "After" proof photos, and citizens confirm via the 1-tap poll.',
                    icon: CheckCircle2,
                  },
                ].map((s) => (
                  <div key={s.step} className="bg-white rounded-2xl border border-[#15171A]/10 p-4 flex items-start gap-3.5">
                    <span className="font-head font-bold text-[15px] w-10 h-10 rounded-xl bg-[#FEE2E2] text-[#C81E28] flex items-center justify-center shrink-0 tabular">
                      {s.step}
                    </span>
                    <div>
                      <h3 className="font-semibold text-[15px] text-[#15171A]">{s.title}</h3>
                      <p className="text-[14px] text-[#5F5C55] mt-1 leading-relaxed">{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-col items-center sm:flex-row sm:justify-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onOpenReport}
                  className="press w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#C81E28] hover:bg-[#A91620] text-white text-[14px] font-semibold text-center cursor-pointer"
                >
                  {isTl ? 'Mag-submit ng Report' : 'Submit a Report'}
                </button>
                <button
                  type="button"
                  onClick={onOpenProgress}
                  className="press w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white border border-[#15171A]/14 text-[#15171A] text-[14px] font-semibold text-center cursor-pointer"
                >
                  {isTl ? 'Tingnan ang Nationwide Progress' : 'View Nationwide Progress'}
                </button>
              </div>
            </>
          )}

          {page === 'contribute' && (
            <div className="space-y-3">
              {[
                {
                  icon: MapPin,
                  title: isTl ? 'Everyday Citizens' : 'Everyday Citizens',
                  desc: isTl
                    ? 'I-report ang totoong hazards sa daan, i-upvote yung mga existing na report imbes na gumawa ng duplicate, at sagutan ang "Nandiyan pa ba ito?" poll kapag napadaan ka ulit.'
                    : 'Report real hazards you encounter on your commute, upvote existing issues instead of duplicating them, and answer "Naayos na ba?" polls when you pass by again.',
                },
                {
                  icon: Users,
                  title: isTl ? 'Barangay & Youth Volunteers' : 'Barangay & Youth Volunteers',
                  desc: isTl
                    ? 'Tumulong mag-verify ng open tickets gamit ang malinaw na follow-up photos, siguraduhing tama ang barangay name, at i-share ang public report links (/reports/AKL-...) sa local groups.'
                    : 'Help verify open tickets with clear follow-up photos, encourage neighbors to use accurate barangay names, and share public report links (/reports/AKL-...) in local groups.',
                },
                {
                  icon: ShieldCheck,
                  title: isTl ? 'City & Municipal LGU Offices' : 'City & Municipal LGU Offices',
                  desc: isTl
                    ? 'I-claim ang LGU ninyo para maging "Active" imbes na "Awaiting Rep". May scoped Admin Console ang verified reps na may queue, SLA tracking, "After" proof upload, at CSV export.'
                    : 'Claim your LGU to move it from "Awaiting Rep" to "Active". Verified reps get a scoped Admin Console with triage queue, SLA tracking, "After" proof uploads, and CSV exports.',
                },
                {
                  icon: Code2,
                  title: isTl ? 'Developers & Open-Source Contributors' : 'Developers & Open-Source Contributors',
                  desc: isTl
                    ? 'Tumulong sa ibang Philippine languages (Bisaya, Ilocano, Hiligaynon), accessibility, PSGC data accuracy, at mobile speed.'
                    : 'Help improve regional language translations (Bisaya, Ilocano, Hiligaynon), accessibility, PSGC data accuracy, and mobile performance.',
                },
              ].map((item) => (
                <div key={item.title} className="bg-white rounded-2xl border border-[#15171A]/10 p-4 flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#F0EEE8] text-[#15171A] flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-[#B45309]" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-[15px] text-[#15171A]">{item.title}</h3>
                    <p className="text-[14px] text-[#5F5C55] mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
              <div className="bg-[#15171A] text-white rounded-2xl p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-[14px]">
                  <HandHeart className="w-5 h-5 text-[#FFDF9A] shrink-0" />
                  <span>
                    {isTl
                      ? 'Malaking tulong bawat simpleng check para mas safe at malinis ang kalsada natin.'
                      : 'Every small check helps keep our streets safer and cleaner.'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {page === 'faq' && (
            <div className="bg-white rounded-2xl border border-[#15171A]/10 divide-y divide-[#15171A]/8 overflow-hidden">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q.en}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left cursor-pointer hover:bg-[#F6F5F1]"
                    >
                      <span className="font-semibold text-[15px] text-[#15171A]">{item.q[contentLang]}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#5F5C55] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 text-[14px] text-[#5F5C55] leading-relaxed">{item.a[contentLang]}</div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {page === 'terms' && (
            <div className="bg-white rounded-2xl border border-[#15171A]/10 p-5 space-y-4 text-[14px]">
              <section className="space-y-1">
                <h3 className="font-semibold text-[15px] text-[#15171A]">
                  {isTl ? '1. Para Saan ang AksyonPH' : '1. Purpose of AksyonPH'}
                </h3>
                <p className="text-[#5F5C55]">
                  {isTl
                    ? 'Isang public civic reporting platform ang AksyonPH para i-document ang totoong problema sa kalsada, basura, ilaw, kanal, at safety sa Pilipinas. Hindi ito emergency hotline.'
                    : 'AksyonPH is a public civic reporting platform meant for documenting real infrastructure, sanitation, lighting, drainage, and safety issues across the Philippines. It is not an emergency dispatch service.'}
                </p>
              </section>
              <section className="space-y-1">
                <h3 className="font-semibold text-[15px] text-[#15171A]">
                  {isTl ? '2. Maayos at Tapat na Pag-report' : '2. Responsible & Truthful Reporting'}
                </h3>
                <p className="text-[#5F5C55]">
                  {isTl
                    ? 'Huwag mag-submit ng fake reports, spam, paninira ng pribadong tao, o photos na may bata, plate numbers, o loob ng pribadong bahay kung maiiwasan.'
                    : 'Do not submit fake reports, spam, harassment, defamatory claims targeting private individuals, or photos containing minors, license plates, or private home interiors where avoidable.'}
                </p>
              </section>
              <section className="space-y-1">
                <h3 className="font-semibold text-[15px] text-[#15171A]">
                  {isTl ? '3. Public Visibility & Moderation' : '3. Public Visibility & Moderation'}
                </h3>
                <p className="text-[#5F5C55]">
                  {isTl
                    ? 'Lahat ng submitted reports (title, description, approximate location, category, at compressed photos) ay makikita ng publiko sa mapa. Pwedeng mag-mark ng duplicate, mag-dismiss ng abusive posts, o mag-update ng status ang verified admins.'
                    : 'All submitted reports (title, description, approximate location, category, and optimized photos) are publicly viewable on the map. Verified admins may mark duplicates, dismiss abusive posts, or update statuses with public notes.'}
                </p>
              </section>
              <section className="space-y-1">
                <h3 className="font-semibold text-[15px] text-[#15171A]">
                  {isTl ? '4. Walang Guarantee' : '4. No Warranty'}
                </h3>
                <p className="text-[#5F5C55]">
                  {isTl
                    ? 'Lahat ng info ay "ayon sa report ng citizens" kaya walang guarantee sa completeness o kung kailan ito maaayos ng gobyerno.'
                    : 'Information is provided “as reported by citizens” without guarantee of completeness or government action timelines.'}
                </p>
              </section>
            </div>
          )}

          {page === 'privacy' && (
            <div className="bg-white rounded-2xl border border-[#15171A]/10 p-5 space-y-4 text-[14px]">
              <section className="space-y-1">
                <h3 className="font-semibold text-[15px] text-[#15171A]">
                  {isTl ? '1. Walang Personal Data para sa Residents' : '1. Zero Personal Data for Residents'}
                </h3>
                <p className="text-[#5F5C55]">
                  {isTl
                    ? 'Hindi kami humihingi ng pangalan, email, mobile number, o account para mag-submit ng report, mag-upvote, o sumagot sa verification poll.'
                    : 'We do not ask for your name, email address, mobile number, or account to submit reports, upvote, or vote in verification polls.'}
                </p>
              </section>
              <section className="space-y-1">
                <h3 className="font-semibold text-[15px] text-[#15171A]">
                  {isTl ? '2. Tanggal Lahat ng Photo Metadata' : '2. Photo Metadata Stripping'}
                </h3>
                <p className="text-[#5F5C55]">
                  {isTl
                    ? 'Lahat ng uploaded image ay nire-encode sa browser mo to WebP/JPEG (max 250 KB), kaya automatic na natatanggal ang EXIF metadata (kasama ang phone model, timestamp, at camera GPS) bago pa ito umalis sa phone mo.'
                    : 'Every uploaded image is re-encoded inside your browser to WebP/JPEG (max 250 KB), automatically stripping EXIF metadata (including phone model, timestamp, and embedded camera GPS) before it ever leaves your device.'}
                </p>
              </section>
              <section className="space-y-1">
                <h3 className="font-semibold text-[15px] text-[#15171A]">
                  {isTl ? '3. Anti-Spam & IP Privacy' : '3. Anti-Spam & IP Privacy'}
                </h3>
                <p className="text-[#5F5C55]">
                  {isTl ? (
                    <>
                      <strong>Hindi</strong> kami nagse-save ng IP addresses o IP hashes sa public report records. Gumagamit lang ang rate limiting ng short-lived, daily-rotated SHA-256 hashes na naka-store nang hiwalay at auto-deleted. Public fields lang ang nilalabas ng API.
                    </>
                  ) : (
                    <>
                      We do <strong>not</strong> store IP addresses or IP hashes on public report records. Rate limiting uses short-lived, daily-rotated SHA-256 hashes stored separately and automatically purged. Public API responses expose only public report fields.
                    </>
                  )}
                </p>
              </section>
              <section className="space-y-1">
                <h3 className="font-semibold text-[15px] text-[#15171A]">
                  {isTl ? '4. Local Storage & Admin Accounts' : '4. Local Storage & Admin Accounts'}
                </h3>
                <p className="text-[#5F5C55]">
                  {isTl
                    ? 'Isang random anonymous device token lang ang naka-save sa browser mo (para sa 1-per-device upvotes at "Mga Report Ko" history). Authorized LGU Admin Reps lang ang nagla-login via Clerk para mag-manage ng reports.'
                    : 'Your browser stores a random anonymous device token (for 1-per-device upvotes and “My Reports” history). Only authorized LGU Admin Representatives sign in via Clerk to triage reports.'}
                </p>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
