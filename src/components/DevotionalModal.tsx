import React, { useState } from 'react';
import { Devotional, Language } from '../types';
import { uiTranslations } from '../lib/localize';
import { X, Volume2, Copy, Check, BookOpen } from 'lucide-react';
import { SocialShareButtons } from './SocialShareButtons';

interface DevotionalModalProps {
  devotional: Devotional | null;
  currentLanguage?: Language;
  onClose: () => void;
}

export const DevotionalModal: React.FC<DevotionalModalProps> = ({
  devotional,
  currentLanguage = 'English',
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  if (!devotional) return null;

  const t = uiTranslations[currentLanguage];

  const handleCopy = () => {
    const text = `${devotional.title}\nScripture: ${devotional.scriptureRef}\n"${devotional.scriptureText}"\n\n${devotional.bodyText}\n\nPrayer Point: ${devotional.prayerPoint}\n\nGlobal Gospel Missions Initiative (GGMI)`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const shareSummary = `Scripture: ${devotional.scriptureRef}\n"${devotional.scriptureText}"\n\nPrayer Point: ${devotional.prayerPoint}`;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#2D2D2D]/80 backdrop-blur-xs">
      <div className="bg-white border border-[#E6E2DE] rounded-t-2xl sm:rounded-2xl max-w-2xl w-full text-[#2D2D2D] shadow-2xl overflow-hidden flex flex-col max-h-[94dvh] sm:max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-[#F1ECE7] px-4 sm:px-6 py-3.5 sm:py-4 border-b border-[#E6E2DE] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="p-2 rounded-xl bg-[#5A5A40] text-white font-bold shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] text-[#A68B67] font-mono tabular-nums font-bold uppercase block truncate">{devotional.date} • {devotional.theme}</span>
              <h3 className="text-sm sm:text-lg font-serif font-bold text-[#2D2D2D] line-clamp-1">{devotional.title}</h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl text-[#8C8279] hover:text-[#2D2D2D] hover:bg-[#E6E2DE] transition-colors shrink-0"
            aria-label="Close devotional"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 space-y-5 sm:space-y-6 overflow-y-auto flex-1 overscroll-contain">
          
          {/* Scripture Box */}
          <div className="bg-[#F8F5F2] p-4 rounded-xl border-l-4 border-[#5A5A40] space-y-1">
            <div className="font-bold text-[#5A5A40] font-serif text-sm">
              {devotional.scriptureRef}
            </div>
            <p className="text-xs text-[#6B635B] italic leading-relaxed">
              "{devotional.scriptureText}"
            </p>
          </div>

          {/* Audio Player if URL exists */}
          {devotional.audioUrl && (
            <div className="bg-[#F1ECE7] p-4 rounded-xl border border-[#DED4C7] space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#5A5A40]">
                <Volume2 className="w-4 h-4 text-[#A68B67]" />
                <span>{t.audioPlayer}</span>
              </div>
              <audio controls className="w-full h-10 accent-[#5A5A40]">
                <source src={devotional.audioUrl} type="audio/mpeg" />
                Your browser does not support audio playback.
              </audio>
            </div>
          )}

          {/* Main Body */}
          <div className="text-[#2D2D2D] text-sm leading-relaxed space-y-4 font-sans whitespace-pre-line">
            {devotional.bodyText}
          </div>

          {/* Key Takeaway & Prayer Point */}
          <div className="bg-[#F8F5F2] p-5 rounded-2xl border border-[#E6E2DE] space-y-3">
            <div>
              <span className="text-[10px] font-bold uppercase text-[#A68B67] tracking-wider">{t.keyTakeawayLabel}</span>
              <p className="text-xs text-[#6B635B] italic mt-0.5">"{devotional.keyTakeaway}"</p>
            </div>

            <div className="pt-2 border-t border-[#E6E2DE]">
              <span className="text-[10px] font-bold uppercase text-[#A68B67] tracking-wider">{t.prayerPointLabel}</span>
              <p className="text-xs text-[#5A5A40] font-semibold mt-0.5 bg-[#F1ECE7] p-2.5 rounded-lg border border-[#DED4C7]">
                {devotional.prayerPoint}
              </p>
            </div>

            <div className="pt-2 text-[11px] text-[#6B635B] font-medium">
              {t.authorLabel}: <span className="text-[#5A5A40] font-semibold">{devotional.author}</span>
            </div>
          </div>

          {/* Social Media Share Buttons */}
          <SocialShareButtons
            title={devotional.title}
            summary={shareSummary}
            category={`GGMI Daily Devotional (${devotional.date})`}
            currentLanguage={currentLanguage}
          />

        </div>

        {/* Footer actions */}
        <div className="bg-[#F1ECE7] px-4 sm:px-6 py-3.5 sm:py-4 pb-safe border-t border-[#E6E2DE] flex items-center justify-between gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 sm:flex-initial min-h-[44px] px-4 py-2 rounded-xl bg-white hover:bg-[#F8F5F2] text-[#5A5A40] text-xs font-bold inline-flex items-center justify-center gap-2 border border-[#E6E2DE]"
          >
            {copied ? <Check className="w-4 h-4 text-[#5A5A40] shrink-0" /> : <Copy className="w-4 h-4 shrink-0" />}
            <span className="truncate">{copied ? (currentLanguage === 'Tiv' ? 'I Copy!' : 'Copied') : (currentLanguage === 'Tiv' ? 'Copy Aond Oron' : 'Copy Exhortation')}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-[#5A5A40] hover:bg-[#484833] text-white text-xs font-bold shadow-xs shrink-0"
          >
            {currentLanguage === 'Tiv' ? 'Cir' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
};
