import React from 'react';
import { Loader2, LocateFixed, MapPin } from 'lucide-react';
import type { Lang } from '../lib/types';
import { t } from '../lib/i18n';

interface WelcomeOverlayProps {
  lang: Lang;
  locating?: boolean;
  locationError?: string | null;
  onUseLocation: () => void;
  onPickLgu: () => void;
  onOpenProgress: () => void;
}

export const WelcomeOverlay: React.FC<WelcomeOverlayProps> = ({
  lang,
  locating = false,
  locationError = null,
  onUseLocation,
  onPickLgu,
  onOpenProgress,
}) => {
  return (
    <div className="fixed inset-0 z-40 flex items-end md:items-center pointer-events-none">
      {/* Light Editorial Gradient Scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#F6F5F1] via-[#F6F5F1]/82 to-transparent md:bg-gradient-to-r md:from-[#F6F5F1] md:via-[#F6F5F1]/88 md:to-transparent" />

      <div className="relative pointer-events-auto w-full md:max-w-[460px] px-5 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-10 md:ml-8 space-y-4 sm:space-y-5 animate-sheet-in">
        <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/90 border border-[#15171A]/10 text-[11px] sm:text-[12px] font-semibold tracking-wider uppercase text-[#B45309]">
          <span className="w-2 h-2 rounded-full bg-[#C81E28]" />
          Philippines Civic Reporting Portal
        </div>

        <h1 className="font-head font-bold text-[42px] sm:text-[60px] leading-[0.98] tracking-tight text-[#15171A]">
          AKSYON<span className="text-[#C81E28]">PH</span>
        </h1>

        <p className="text-[16.5px] sm:text-[18px] leading-relaxed text-[#5F5C55] max-w-[400px]">{t(lang, 'tagline')}</p>

        <div className="grid grid-cols-1 gap-2.5 sm:gap-3 pt-1 w-full sm:max-w-[360px]">
          <button
            type="button"
            disabled={locating}
            onClick={onUseLocation}
            className="press w-full whitespace-nowrap flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#C81E28] hover:bg-[#A91620] disabled:opacity-75 text-white text-[15.5px] font-semibold shadow-[0_10px_24px_rgba(200,30,40,0.28)] cursor-pointer disabled:cursor-wait"
          >
            {locating ? (
              <Loader2 className="w-4.5 h-4.5 shrink-0 animate-spin" />
            ) : (
              <LocateFixed className="w-4.5 h-4.5 shrink-0" />
            )}
            {locating
              ? lang === 'tl'
                ? 'Kinukuha ang location...'
                : 'Finding your location...'
              : t(lang, 'useLocation')}
          </button>

          {locationError && (
            <p className="text-[13px] leading-snug text-[#991B1B] bg-[#FEE2E2]/80 border border-[#C81E28]/20 rounded-xl px-3.5 py-2.5">
              {locationError}
            </p>
          )}

          <button
            type="button"
            onClick={onPickLgu}
            className="press w-full whitespace-nowrap flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white hover:bg-[#F0EEE8] text-[#15171A] border border-[#15171A]/14 text-[15.5px] font-semibold cursor-pointer"
          >
            <MapPin className="w-4.5 h-4.5 text-[#B45309] shrink-0" />
            {t(lang, 'pickLgu')}
          </button>
        </div>

        <button
          type="button"
          onClick={onOpenProgress}
          className="text-[14.5px] font-semibold text-[#15171A]/85 hover:text-[#C81E28] underline underline-offset-4 cursor-pointer"
        >
          {t(lang, 'ourProgress')} →
        </button>
      </div>
    </div>
  );
};
