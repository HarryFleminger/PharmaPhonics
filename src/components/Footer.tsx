import React from 'react';
import { HelpCircle, History, MessageSquare } from 'lucide-react';

interface FooterProps {
  isToxicityMode: boolean;
  isWideLayout?: boolean;
  latestVersion: string;
  hasUnreadUpdates: boolean;
  onOpenFeedback: () => void;
  onOpenUpdates: () => void;
  onOpenGuide?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  isToxicityMode,
  isWideLayout = false,
  latestVersion,
  hasUnreadUpdates,
  onOpenFeedback,
  onOpenUpdates,
  onOpenGuide,
}) => {
  const accentTextClass = isToxicityMode ? 'text-rose-600' : 'text-ambulance-green';

  return (
    <footer className="border-t border-slate-200 bg-white mt-auto">
      <div
        className={`${
          isWideLayout ? 'max-w-6xl md:max-w-[1600px]' : 'max-w-6xl'
        } mx-auto px-4 py-5 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3.5`}
      >
        {/* Action Buttons (Shown first on mobile for quick access, right-aligned on desktop) */}
        <div className="flex flex-wrap items-center justify-center sm:order-2 gap-2">
          <button
            type="button"
            onClick={onOpenFeedback}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
              isToxicityMode
                ? 'bg-rose-50 hover:bg-rose-100 text-rose-800 border-rose-200'
                : 'bg-emerald-50 hover:bg-emerald-100 text-ambulance-green border-emerald-200'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Feedback</span>
          </button>

          <button
            type="button"
            onClick={onOpenUpdates}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 transition-colors cursor-pointer"
          >
            <History className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
            <span>Updates</span>
            <span className="px-1.5 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-mono font-bold text-slate-600">
              {latestVersion}
            </span>
            {hasUnreadUpdates && (
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  isToxicityMode ? 'bg-rose-500' : 'bg-emerald-500'
                }`}
                aria-label="New updates available"
              />
            )}
          </button>

          {onOpenGuide && (
            <button
              type="button"
              onClick={onOpenGuide}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 transition-colors cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
              <span>Welcome Guide</span>
            </button>
          )}
        </div>

        {/* Attribution Text */}
        <p className="text-xs text-slate-500 text-center sm:text-left sm:order-1">
          <strong>MedSpeak</strong> — Powered by{' '}
          <a
            href="https://openprescribing.net/api/"
            target="_blank"
            rel="noopener noreferrer"
            className={`hover:underline font-medium ${accentTextClass}`}
          >
            OpenPrescribing BNF API
          </a>
          , Google Gemini AI
        </p>
      </div>
    </footer>
  );
};
