import React, { useEffect } from 'react';
import { History, MessageSquare, Sparkles, X } from 'lucide-react';
import { CHANGELOG_ENTRIES, ChangelogBadge } from '../data/changelog';

interface UpdatesModalProps {
  isOpen: boolean;
  isToxicityMode?: boolean;
  onClose: () => void;
  onOpenFeedback: () => void;
}

function getBadgeStyle(badge: ChangelogBadge): string {
  switch (badge) {
    case 'New Feature':
      return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    case 'Improvement':
      return 'bg-sky-50 text-sky-800 border-sky-200';
    case 'Fix':
      return 'bg-amber-50 text-amber-800 border-amber-200';
  }
}

export const UpdatesModal: React.FC<UpdatesModalProps> = ({
  isOpen,
  isToxicityMode = false,
  onClose,
  onOpenFeedback,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="updates-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[85vh] flex flex-col bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden"
      >
        {/* Sticky Header */}
        <div
          className={`px-5 py-4 flex items-center justify-between gap-3 border-b shrink-0 ${
            isToxicityMode
              ? 'bg-rose-50 border-rose-200 text-rose-950'
              : 'bg-emerald-50 border-emerald-200 text-emerald-950'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`p-2 rounded-xl flex items-center justify-center shrink-0 ${
                isToxicityMode
                  ? 'bg-rose-100 text-rose-700 border border-rose-300/80'
                  : 'bg-emerald-100 text-ambulance-green border border-emerald-300/80'
              }`}
            >
              <History className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                id="updates-modal-title"
                className="text-base sm:text-lg font-bold tracking-tight"
              >
                MedSpeak Update Log
              </h2>
              <p className="text-xs text-slate-600">
                Recent releases, clinical improvements &amp; bug fixes
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close update log"
            className="p-1.5 rounded-lg transition-colors cursor-pointer text-slate-400 hover:text-slate-700 hover:bg-black/5"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Changelog Timeline */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {CHANGELOG_ENTRIES.map((entry, idx) => {
            const isLatest = idx === 0;
            return (
              <section
                key={entry.version}
                aria-label={`${entry.version} ${entry.title}`}
                className={`rounded-xl border p-4 ${
                  isLatest
                    ? isToxicityMode
                      ? 'border-rose-200 bg-rose-50/40'
                      : 'border-emerald-200 bg-emerald-50/35'
                    : 'border-slate-200 bg-slate-50/60'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold font-mono border ${
                        isLatest
                          ? isToxicityMode
                            ? 'bg-rose-600 text-white border-rose-600'
                            : 'bg-ambulance-green text-white border-ambulance-green'
                          : 'bg-white text-slate-700 border-slate-300'
                      }`}
                    >
                      {entry.version}
                    </span>
                    {isLatest && (
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold ${
                          isToxicityMode
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        <Sparkles className="w-3 h-3" aria-hidden="true" />
                        <span>Latest</span>
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-medium text-slate-500">{entry.date}</span>
                </div>

                <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                  {entry.title}
                </h3>

                {entry.summary && (
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    {entry.summary}
                  </p>
                )}

                <ul className="mt-3 space-y-2">
                  {entry.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-2 text-xs sm:text-sm">
                      <span
                        className={`inline-flex items-center px-1.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide border shrink-0 mt-0.5 ${getBadgeStyle(
                          item.badge
                        )}`}
                      >
                        {item.badge}
                      </span>
                      <span className="text-slate-700 leading-snug">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        {/* Sticky Modal Footer */}
        <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenFeedback();
            }}
            className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold hover:underline cursor-pointer ${
              isToxicityMode ? 'text-rose-700' : 'text-ambulance-green'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Spot a bug or want a feature? Send Feedback</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-200/80 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
