import React from 'react';
import {
  BarChart3,
  BookOpen,
  ChevronRight,
  FileCheck2,
  HandHeart,
  HelpCircle,
  Home,
  Info,
  Shield,
  ShieldCheck,
  TrendingUp,
  X,
} from 'lucide-react';
import type { Lang } from '../lib/types';

export type InfoPageId = 'about' | 'how-it-works' | 'contribute' | 'faq' | 'terms' | 'privacy';
export type MenuActionId = 'home' | 'progress' | 'stats' | 'claim' | InfoPageId;

interface BrandMenuModalProps {
  lang: Lang;
  onClose: () => void;
  onSelect: (action: MenuActionId) => void;
}

const MENU_ITEMS: Array<{
  id: MenuActionId;
  label: Record<Lang, string>;
  desc: Record<Lang, string>;
  icon: React.FC<{ className?: string }>;
  iconColor: string;
  iconBg: string;
}> = [
  {
    id: 'home',
    label: { tl: 'Home', en: 'Home', il: 'Home', bi: 'Home' },
    desc: {
      tl: 'Balik sa mapa ng Pilipinas (nakatago ang listahan)',
      en: 'Main Philippine map (Listahan hidden)',
      il: 'Sublian ti mapa ti Pilipinas',
      bi: 'Balik sa mapa sa Pilipinas',
    },
    icon: Home,
    iconColor: '#C81E28',
    iconBg: '#FEE2E2',
  },
  {
    id: 'about',
    label: {
      tl: 'Tungkol sa AksyonPH',
      en: 'About AksyonPH',
      il: 'Maipanggep iti AksyonPH',
      bi: 'Bahin sa AksyonPH',
    },
    desc: {
      tl: 'Mission, vision, at bakit namin ito ginawa',
      en: 'Mission, vision, and civic purpose',
      il: 'Mission, vision, ken no apay inaramid mi daytoy',
      bi: 'Mission, vision, ug nganong gihimo ni namo',
    },
    icon: Info,
    iconColor: '#B45309',
    iconBg: '#FEF3C7',
  },
  {
    id: 'how-it-works',
    label: {
      tl: 'Paano Ito Gumagana',
      en: 'How It Works',
      il: 'Kasano Daytoy Agandar',
      bi: 'Unsaon Paggamit',
    },
    desc: {
      tl: 'Mula picture sa kalsada hanggang maayos na report',
      en: 'From street photo to verified resolution',
      il: 'Manipud litrato agingga masimpa ti report',
      bi: 'Gikan sa litrato hangtod maayo ang report',
    },
    icon: BookOpen,
    iconColor: '#075985',
    iconBg: '#E0F2FE',
  },
  {
    id: 'contribute',
    label: {
      tl: 'Paano Tumulong',
      en: 'How to Contribute',
      il: 'Kasano Makatulong',
      bi: 'Unsaon Pagtabang',
    },
    desc: {
      tl: 'Para sa citizens, barangay volunteers, LGUs at devs',
      en: 'Citizens, barangay volunteers, LGUs & devs',
      il: 'Para kadagiti citizens, volunteers, LGUs ken devs',
      bi: 'Para sa citizens, volunteers, LGUs ug devs',
    },
    icon: HandHeart,
    iconColor: '#166534',
    iconBg: '#DCFCE7',
  },
  {
    id: 'progress',
    label: {
      tl: 'Nationwide Progress',
      en: 'Nationwide Progress',
      il: 'Nationwide Progress',
      bi: 'Nationwide Progress',
    },
    desc: {
      tl: 'Active LGUs vs. naghihintay pa ng rep',
      en: 'Active LGUs vs. awaiting representatives',
      il: 'Active nga LGUs vs. ur-urayen pay ti rep',
      bi: 'Active nga LGUs vs. naghuwat pa og rep',
    },
    icon: BarChart3,
    iconColor: '#3730A3',
    iconBg: '#E0E7FF',
  },
  {
    id: 'stats',
    label: {
      tl: 'Transparency Stats',
      en: 'Transparency Stats',
      il: 'Transparency Stats',
      bi: 'Transparency Stats',
    },
    desc: {
      tl: 'Open data, resolution rate at top LGUs',
      en: 'Open data, resolution rate & top LGUs',
      il: 'Open data, resolution rate ken top LGUs',
      bi: 'Open data, resolution rate ug top LGUs',
    },
    icon: TrendingUp,
    iconColor: '#075985',
    iconBg: '#E0F2FE',
  },
  {
    id: 'claim',
    label: {
      tl: 'Claim Your LGU',
      en: 'Claim Your LGU',
      il: 'I-claim ti LGU Yo',
      bi: 'I-claim Inyong LGU',
    },
    desc: {
      tl: 'Mag-apply bilang verified LGU Admin rep',
      en: 'Apply as a verified LGU Admin representative',
      il: 'Ag-apply kas verified LGU Admin rep',
      bi: 'Pag-apply isip verified LGU Admin rep',
    },
    icon: ShieldCheck,
    iconColor: '#166534',
    iconBg: '#DCFCE7',
  },
  {
    id: 'faq',
    label: {
      tl: 'Mga Tanong (FAQs)',
      en: 'FAQs',
      il: 'Dagiti Saludsod (FAQs)',
      bi: 'Mga Pangutana (FAQs)',
    },
    desc: {
      tl: 'Anonymity, photo privacy, rate limits at iba pa',
      en: 'Anonymity, photo privacy, rate limits & more',
      il: 'Anonymity, photo privacy, rate limits ken dadduma pay',
      bi: 'Anonymity, photo privacy, rate limits ug uban pa',
    },
    icon: HelpCircle,
    iconColor: '#9A3412',
    iconBg: '#FFEDD5',
  },
  {
    id: 'terms',
    label: { tl: 'Terms of Use', en: 'Terms of Use', il: 'Terms of Use', bi: 'Terms of Use' },
    desc: {
      tl: 'Mga paalala para sa maayos at tapat na pag-report',
      en: 'Guidelines for responsible civic reporting',
      il: 'Dagiti palagip para iti nasayaat ken pudno a report',
      bi: 'Mga pahimangno para sa tarong ug tinuod nga report',
    },
    icon: FileCheck2,
    iconColor: '#3F3F46',
    iconBg: '#F4F4F5',
  },
  {
    id: 'privacy',
    label: { tl: 'Privacy Policy', en: 'Privacy Policy', il: 'Privacy Policy', bi: 'Privacy Policy' },
    desc: {
      tl: 'Zero-PII design at pag-strip ng EXIF sa photos',
      en: 'Zero-PII design & EXIF stripping pledge',
      il: 'Zero-PII design ken panangikkat ti EXIF kadagiti litrato',
      bi: 'Zero-PII design ug pagtangtang sa EXIF sa mga litrato',
    },
    icon: Shield,
    iconColor: '#166534',
    iconBg: '#DCFCE7',
  },
];

export const BrandMenuModal: React.FC<BrandMenuModalProps> = ({ lang, onClose, onSelect }) => {
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#F6F5F1] sm:bg-black/45 sm:backdrop-blur-[2px] p-0 sm:p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="AksyonPH Menu"
        onClick={(e) => e.stopPropagation()}
        className="w-full h-[100dvh] rounded-none pt-[env(safe-area-inset-top)] sm:h-auto sm:pt-0 sm:max-w-[440px] sm:max-h-[90dvh] sm:rounded-3xl bg-[#F6F5F1] border-0 sm:border sm:border-[#15171A]/12 sm:shadow-2xl flex flex-col overflow-hidden animate-page-in"
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-white border-b border-[#15171A]/10">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C81E28] shadow-[0_0_0_3px_rgba(200,30,40,0.18)]" />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-head font-bold tracking-[0.05em] text-[17px] text-[#15171A] uppercase">
                  Aksyon<span className="text-[#C81E28]">PH</span>
                </span>
              </div>
              <p className="text-[12px] text-[#5F5C55]">
                {lang === 'tl'
                  ? 'Anonymous na sumbungan ng problema sa barangay'
                  : 'Philippine Civic Issue Reporting Portal'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'tl' ? 'Isara ang menu' : 'Close menu'}
            className="press w-8 h-8 rounded-full bg-[#F0EEE8] hover:bg-[#E5E2D9] flex items-center justify-center text-[#15171A] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto sheet-scroll p-3 pb-[max(1rem,env(safe-area-inset-bottom))] space-y-1.5">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item.id)}
                className="press w-full flex items-center gap-3 p-3 rounded-2xl bg-white border border-[#15171A]/8 hover:border-[#C81E28]/35 text-left cursor-pointer group"
              >
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: item.iconBg, color: item.iconColor }}
                >
                  <Icon className="w-[18px] h-[18px]" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-[14.5px] text-[#15171A] group-hover:text-[#C81E28] transition-colors">
                    {item.label[lang] ?? item.label.tl}
                  </div>
                  <div className="text-[12px] text-[#5F5C55] truncate">{item.desc[lang] ?? item.desc.tl}</div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#5F5C55]/70 shrink-0" />
              </button>
            );
          })}

          <p className="text-[11.5px] text-center text-[#5F5C55] pt-2 pb-1">
            {lang === 'tl'
              ? 'Gawa ng citizens para sa citizens · Hindi ito official government website.'
              : 'Independent citizen-built platform · Not an official government website.'}
          </p>
        </div>
      </div>
    </div>
  );
};
