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

interface InfoPageModalProps {
  page: InfoPageId;
  onBackToMenu: () => void;
  onClose: () => void;
  onOpenReport: () => void;
  onOpenProgress: () => void;
}

const PAGE_TITLES: Record<InfoPageId, { title: string; subtitle: string }> = {
  about: {
    title: 'About AksyonPH',
    subtitle: 'Independent, transparent civic issue reporting for the Philippines',
  },
  'how-it-works': {
    title: 'How It Works',
    subtitle: 'Report a hazard in under a minute — no account required',
  },
  contribute: {
    title: 'How to Contribute',
    subtitle: 'Every resident, volunteer, LGU office, and developer can help',
  },
  faq: {
    title: 'Frequently Asked Questions',
    subtitle: 'Privacy, reporting limits, verification, and LGU onboarding',
  },
  terms: {
    title: 'Terms of Use',
    subtitle: 'Simple guidelines to keep AksyonPH safe, honest, and useful',
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Built from the ground up with Zero-PII anonymity for citizens',
  },
};

const FAQ_ITEMS = [
  {
    q: 'Do I need an account or phone number to submit a report?',
    a: 'No. Resident reporting, upvoting, and verification polls are 100% anonymous. Your browser stores only a local anonymous token so you can revisit your submitted AKL- reference codes.',
  },
  {
    q: 'Can anyone see my IP address or phone GPS data from my photo?',
    a: 'No. Photos are resized, re-encoded to WebP (max 250 KB), and stripped of all EXIF/GPS metadata on your device before uploading. Public report APIs never expose IP hashes or reporter tokens.',
  },
  {
    q: 'What happens if my city or municipality says "Awaiting LGU Rep"?',
    a: 'Your report is still accepted and published publicly on the map so neighbors can see, upvote, and verify it while waiting for a verified city or municipal administrator to onboard.',
  },
  {
    q: 'Why is there a limit of 3 reports per hour?',
    a: 'To protect the platform from spam while still allowing active commuters and barangay residents to report multiple genuine hazards. Limits are CGNAT-friendly for Globe, Smart, DITO, and Converge users.',
  },
  {
    q: 'How does the "Naayos na ba?" citizen verification poll work?',
    a: 'Anyone passing by a reported location can anonymously tap Fixed (Ayos na), Still there (Nandiyan pa), or Worse (Lumala). This keeps official LGU updates honest and grounded in reality.',
  },
  {
    q: 'Is AksyonPH an official government website?',
    a: 'No. AksyonPH is an independent civic initiative designed to help everyday Filipinos document local issues and partner constructively with LGUs across all 1,634 cities and municipalities.',
  },
];

export const InfoPageModal: React.FC<InfoPageModalProps> = ({
  page,
  onBackToMenu,
  onClose,
  onOpenReport,
  onOpenProgress,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const meta = PAGE_TITLES[page];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-[2px] p-0 sm:p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={meta.title}
        onClick={(e) => e.stopPropagation()}
        className="w-full h-[100dvh] rounded-none pt-[env(safe-area-inset-top)] sm:h-auto sm:pt-0 sm:max-w-[680px] sm:max-h-[92dvh] sm:rounded-3xl bg-[#F6F5F1] border-0 sm:border sm:border-[#15171A]/12 shadow-2xl flex flex-col overflow-hidden animate-sheet-in"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 py-4 bg-white border-b border-[#15171A]/10">
          <div className="flex items-start gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackToMenu}
              className="press shrink-0 mt-0.5 w-8 h-8 rounded-full bg-[#F0EEE8] hover:bg-[#E5E2D9] flex items-center justify-center text-[#15171A] cursor-pointer"
              aria-label="Back to menu"
              title="Back to menu"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <h2 className="font-head font-bold text-[21px] leading-tight text-[#15171A]">{meta.title}</h2>
              <p className="text-[12.5px] text-[#5F5C55] mt-0.5">{meta.subtitle}</p>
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

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto sheet-scroll p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-4 text-[14.5px] leading-relaxed text-[#15171A]/90">
          {page === 'about' && (
            <>
              <div className="bg-white rounded-2xl border border-[#15171A]/10 p-5 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[#C81E28]">
                  <Target className="w-4 h-4" /> Our Mission
                </div>
                <p className="text-[15px] text-[#15171A]">
                  To give every Filipino — in every city and municipality — a fast, safe, and anonymous way to document everyday civic hazards and track them openly until they are fixed.
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-[#15171A]/10 p-5 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[#B45309]">
                  <Eye className="w-4 h-4" /> Our Vision
                </div>
                <p className="text-[15px] text-[#15171A]">
                  A Philippines where potholes, uncollected garbage, dark streets, clogged drains, and broken sidewalks are spotted early, prioritized by real citizen impact, and resolved transparently through open collaboration between communities and LGUs.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    icon: Shield,
                    title: 'Anonymous First',
                    text: 'Zero resident accounts. No names, emails, or phone numbers required.',
                  },
                  {
                    icon: MapPin,
                    title: 'All 1,634 LGUs',
                    text: 'Every official Philippine city and municipality mapped with PSGC codes.',
                  },
                  {
                    icon: CheckCircle2,
                    title: 'Dual Verification',
                    text: 'Pairs official LGU updates with real-world citizen ground-truth checks.',
                  },
                ].map((card) => (
                  <div key={card.title} className="bg-white rounded-2xl border border-[#15171A]/10 p-4 space-y-1.5">
                    <card.icon className="w-5 h-5 text-[#C81E28]" />
                    <div className="font-semibold text-[14.5px] text-[#15171A]">{card.title}</div>
                    <p className="text-[12.5px] text-[#5F5C55] leading-snug">{card.text}</p>
                  </div>
                ))}
              </div>

              <div className="bg-[#FEF3C7]/70 border border-[#F59E0B]/30 rounded-2xl p-4 text-[13px] text-[#92400E]">
                <strong>Disclaimer:</strong> AksyonPH is an independent, citizen-built platform. It is not affiliated with or operated by any government agency. For life-threatening emergencies, always call <strong>911</strong>.
              </div>
            </>
          )}

          {page === 'how-it-works' && (
            <>
              <div className="space-y-3">
                {[
                  {
                    step: '01',
                    title: 'Spot an issue & pin it',
                    text: 'Tap + Report, choose one of the 8 civic categories, and tap Autofill via GPS to detect your city, barangay, and nearby street automatically.',
                    icon: MapPin,
                  },
                  {
                    step: '02',
                    title: 'Attach optimized photo proof',
                    text: 'Add up to 3 guided photos (wide view, close-up, landmark). Images are auto-compressed to ≤ 250 KB WebP and stripped of EXIF/GPS metadata right on your phone.',
                    icon: Camera,
                  },
                  {
                    step: '03',
                    title: 'Get your anonymous AKL- code',
                    text: 'Your report goes live immediately on the map — even if the LGU is still Awaiting Rep. Save your AKL- reference code to check progress anytime in My Reports.',
                    icon: ShieldCheck,
                  },
                  {
                    step: '04',
                    title: 'Upvote, resolve & verify',
                    text: 'Neighbors upvote existing pins to avoid duplicates. Verified LGU admins post updates and "After" proof photos, and citizens confirm via the 1-tap poll.',
                    icon: CheckCircle2,
                  },
                ].map((s) => (
                  <div key={s.step} className="bg-white rounded-2xl border border-[#15171A]/10 p-4 flex items-start gap-3.5">
                    <span className="font-head font-bold text-[15px] w-10 h-10 rounded-xl bg-[#FEE2E2] text-[#C81E28] flex items-center justify-center shrink-0 tabular">
                      {s.step}
                    </span>
                    <div>
                      <h3 className="font-semibold text-[15.5px] text-[#15171A]">{s.title}</h3>
                      <p className="text-[13.5px] text-[#5F5C55] mt-1 leading-snug">{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={onOpenReport}
                  className="press px-5 py-2.5 rounded-xl bg-[#C81E28] hover:bg-[#A91620] text-white text-[14px] font-semibold cursor-pointer"
                >
                  Submit a Report
                </button>
                <button
                  type="button"
                  onClick={onOpenProgress}
                  className="press px-5 py-2.5 rounded-xl bg-white border border-[#15171A]/14 text-[#15171A] text-[14px] font-semibold cursor-pointer"
                >
                  View Nationwide Progress
                </button>
              </div>
            </>
          )}

          {page === 'contribute' && (
            <div className="space-y-3">
              {[
                {
                  icon: MapPin,
                  title: 'Everyday Citizens',
                  desc: 'Report real hazards you encounter on your commute, upvote existing issues instead of duplicating them, and answer "Naayos na ba?" polls when you pass by again.',
                },
                {
                  icon: Users,
                  title: 'Barangay & Youth Volunteers',
                  desc: 'Help verify open tickets with clear follow-up photos, encourage neighbors to use accurate barangay names, and share public report links (/reports/AKL-...) in local groups.',
                },
                {
                  icon: ShieldCheck,
                  title: 'City & Municipal LGU Offices',
                  desc: 'Claim your LGU to move it from "Awaiting Rep" to "Active". Verified reps get a scoped Admin Console with triage queue, SLA tracking, "After" proof uploads, and CSV exports.',
                },
                {
                  icon: Code2,
                  title: 'Developers & Open-Source Contributors',
                  desc: 'Help improve regional language translations (Bisaya, Ilocano, Hiligaynon), accessibility, PSGC data accuracy, and mobile performance.',
                },
              ].map((item) => (
                <div key={item.title} className="bg-white rounded-2xl border border-[#15171A]/10 p-4 flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#F0EEE8] text-[#15171A] flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-[#B45309]" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-[15.5px] text-[#15171A]">{item.title}</h3>
                    <p className="text-[13.5px] text-[#5F5C55] mt-1 leading-snug">{item.desc}</p>
                  </div>
                </div>
              ))}
              <div className="bg-[#15171A] text-white rounded-2xl p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-[13.5px]">
                  <HandHeart className="w-5 h-5 text-[#FFDF9A] shrink-0" />
                  <span>Every small check helps keep our streets safer and cleaner.</span>
                </div>
              </div>
            </div>
          )}

          {page === 'faq' && (
            <div className="bg-white rounded-2xl border border-[#15171A]/10 divide-y divide-[#15171A]/8 overflow-hidden">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left cursor-pointer hover:bg-[#F6F5F1]"
                    >
                      <span className="font-semibold text-[14.5px] text-[#15171A]">{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#5F5C55] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 text-[13.5px] text-[#5F5C55] leading-relaxed">{item.a}</div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {page === 'terms' && (
            <div className="bg-white rounded-2xl border border-[#15171A]/10 p-5 space-y-4 text-[14px]">
              <section className="space-y-1">
                <h3 className="font-semibold text-[15.5px] text-[#15171A]">1. Purpose of AksyonPH</h3>
                <p className="text-[#5F5C55]">
                  AksyonPH is a public civic reporting platform meant for documenting real infrastructure, sanitation, lighting, drainage, and safety issues across the Philippines. It is not an emergency dispatch service.
                </p>
              </section>
              <section className="space-y-1">
                <h3 className="font-semibold text-[15.5px] text-[#15171A]">2. Responsible &amp; Truthful Reporting</h3>
                <p className="text-[#5F5C55]">
                  Do not submit fake reports, spam, harassment, defamatory claims targeting private individuals, or photos containing minors, license plates, or private home interiors where avoidable.
                </p>
              </section>
              <section className="space-y-1">
                <h3 className="font-semibold text-[15.5px] text-[#15171A]">3. Public Visibility &amp; Moderation</h3>
                <p className="text-[#5F5C55]">
                  All submitted reports (title, description, approximate location, category, and optimized photos) are publicly viewable on the map. Verified admins may mark duplicates, dismiss abusive posts, or update statuses with public notes.
                </p>
              </section>
              <section className="space-y-1">
                <h3 className="font-semibold text-[15.5px] text-[#15171A]">4. No Warranty</h3>
                <p className="text-[#5F5C55]">
                  Information is provided &ldquo;as reported by citizens&rdquo; without guarantee of completeness or government action timelines.
                </p>
              </section>
            </div>
          )}

          {page === 'privacy' && (
            <div className="bg-white rounded-2xl border border-[#15171A]/10 p-5 space-y-4 text-[14px]">
              <section className="space-y-1">
                <h3 className="font-semibold text-[15.5px] text-[#15171A]">1. Zero Personal Data for Residents</h3>
                <p className="text-[#5F5C55]">
                  We do not ask for your name, email address, mobile number, or account to submit reports, upvote, or vote in verification polls.
                </p>
              </section>
              <section className="space-y-1">
                <h3 className="font-semibold text-[15.5px] text-[#15171A]">2. Photo Metadata Stripping</h3>
                <p className="text-[#5F5C55]">
                  Every uploaded image is re-encoded inside your browser to WebP/JPEG (max 250 KB), automatically stripping EXIF metadata — including phone model, timestamp, and embedded camera GPS — before it ever leaves your device.
                </p>
              </section>
              <section className="space-y-1">
                <h3 className="font-semibold text-[15.5px] text-[#15171A]">3. Anti-Spam &amp; IP Privacy</h3>
                <p className="text-[#5F5C55]">
                  We do <strong>not</strong> store IP addresses or IP hashes on public report records. Rate limiting uses short-lived, daily-rotated SHA-256 hashes stored separately and automatically purged. Public API responses expose only public report fields.
                </p>
              </section>
              <section className="space-y-1">
                <h3 className="font-semibold text-[15.5px] text-[#15171A]">4. Local Storage &amp; Admin Accounts</h3>
                <p className="text-[#5F5C55]">
                  Your browser stores a random anonymous device token (for 1-per-device upvotes and &ldquo;My Reports&rdquo; history). Only authorized LGU Admin Representatives sign in via Clerk to triage reports.
                </p>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
