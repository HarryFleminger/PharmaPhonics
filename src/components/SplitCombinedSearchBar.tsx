import React, { useEffect, useRef } from 'react';
import {
  Search,
  X,
  Stethoscope,
  HeartPulse,
  Link2,
  Unlink2,
} from 'lucide-react';

interface SplitCombinedSearchBarProps {
  isOpen: boolean;
  query: string;
  onQueryChange: (nextQuery: string) => void;
  onClear: () => void;
  onSeparate: () => void;
  assessmentMatchCount: number;
  conditionMatchCount: number;
}

export const SplitCombinedSearchBar: React.FC<SplitCombinedSearchBarProps> = ({
  isOpen,
  query,
  onQueryChange,
  onClear,
  onSeparate,
  assessmentMatchCount,
  conditionMatchCount,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      const frameId = requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
      wasOpenRef.current = true;
      return () => cancelAnimationFrame(frameId);
    }
    wasOpenRef.current = isOpen;
  }, [isOpen]);

  const hasQuery = query.trim() !== '';

  return (
    <div
      aria-hidden={!isOpen}
      className={`medspeak-collapse-grid ${
        isOpen ? 'medspeak-collapse-open' : 'medspeak-collapse-closed-top'
      }`}
    >
      <div className="medspeak-collapse-inner">
        <div className="pb-4 pt-0.5 px-0.5">
          <section
            aria-label="Combined Assessments and Conditions search"
            className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md border border-slate-200/90 overflow-hidden"
          >
            {/* Dual-colour gradient accent bar */}
            <div
              aria-hidden="true"
              className="h-1.5 w-full bg-gradient-to-r from-ambulance-green via-teal-600 to-nhs-blue"
            />

            <div className="p-3.5 sm:p-4 space-y-2.5">
              {/* Top row: Dual badge + title + live match pills + Separate button */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 min-w-0">
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-gradient-to-r from-emerald-50 to-sky-50 border border-slate-200/90 shrink-0">
                    <Stethoscope
                      className="w-3.5 h-3.5 text-ambulance-green"
                      aria-hidden="true"
                    />
                    <Link2 className="w-3 h-3 text-slate-400" aria-hidden="true" />
                    <HeartPulse className="w-3.5 h-3.5 text-nhs-blue" aria-hidden="true" />
                  </span>

                  <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider bg-gradient-to-r from-ambulance-green to-nhs-blue bg-clip-text text-transparent">
                    Combined Split Search
                  </span>

                  {hasQuery && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-ambulance-green border border-emerald-200">
                        {assessmentMatchCount}{' '}
                        {assessmentMatchCount === 1 ? 'Assessment' : 'Assessments'}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-sky-50 text-nhs-blue border border-sky-200">
                        {conditionMatchCount}{' '}
                        {conditionMatchCount === 1 ? 'Condition' : 'Conditions'}
                      </span>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onSeparate}
                  tabIndex={isOpen ? 0 : -1}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 hover:text-slate-900 border border-slate-200/90 text-xs font-bold transition-all cursor-pointer active:scale-[0.98]"
                >
                  <Unlink2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Separate Search</span>
                </button>
              </div>

              {/* Unified Search Input */}
              <div className="relative">
                <Search
                  className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  ref={inputRef}
                  id="medspeak-combined-search"
                  type="search"
                  tabIndex={isOpen ? 0 : -1}
                  value={query}
                  onChange={(e) => onQueryChange(e.target.value)}
                  placeholder="Search any 999 call-out, symptom, or condition across both sides (e.g. Chest Pain, Asthma, Sepsis)..."
                  aria-label="Search Assessments and Conditions simultaneously"
                  className="w-full pl-11 pr-10 py-3 rounded-xl border border-slate-300 bg-slate-50/70 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600 focus:bg-white transition-all"
                />
                {query !== '' && (
                  <button
                    type="button"
                    onClick={onClear}
                    tabIndex={isOpen ? 0 : -1}
                    aria-label="Clear combined search"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/70 absolute right-2.5 top-1/2 -translate-y-1/2 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
