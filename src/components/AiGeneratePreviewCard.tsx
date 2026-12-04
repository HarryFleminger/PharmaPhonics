import React from 'react';
import {
  Activity,
  AlertTriangle,
  BookOpen,
  HelpCircle,
  Lightbulb,
  Loader2,
  Pill,
  Skull,
  Sparkles,
  Stethoscope,
  Volume2,
  X,
  Zap,
} from 'lucide-react';
import { AdaptiveSubCardGrid } from './AdaptiveSubCardGrid';

export interface AiGeneratePreviewCardProps {
  variant: 'assessment' | 'condition' | 'medication';
  query: string;
  isGenerating: boolean;
  isToxicityMode?: boolean;
  onGenerate: () => void;
  onClear?: () => void;
}

function formatDisplayTitle(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return 'Custom Lookup';
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

export const AiGeneratePreviewCard: React.FC<AiGeneratePreviewCardProps> = ({
  variant,
  query,
  isGenerating,
  isToxicityMode = false,
  onGenerate,
  onClear,
}) => {
  const trimmed = query.trim();
  const displayTitle = formatDisplayTitle(trimmed);
  const minChars = variant === 'medication' ? 3 : 2;
  const canGenerate = trimmed.length >= minChars && !isGenerating;
  const isToxMed = variant === 'medication' && isToxicityMode;

  const shimmerBarClass = `medspeak-shimmer ${
    isGenerating ? 'medspeak-shimmer-fast' : ''
  }`;

  const variantLabel =
    variant === 'assessment'
      ? 'assessment checklist'
      : variant === 'condition'
      ? 'condition refresher'
      : isToxMed
      ? 'overdose & toxicity flashcard'
      : 'medication flashcard';

  const handleCardKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!canGenerate) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onGenerate();
    }
  };

  const isAssessment = variant === 'assessment';
  const isCondition = variant === 'condition';

  const outerCardToneClass = isGenerating
    ? isToxMed
      ? 'border-2 border-rose-500 ring-4 ring-rose-500/15 shadow-md'
      : isAssessment
      ? 'border-2 border-ambulance-green ring-4 ring-emerald-500/15 shadow-md'
      : isCondition
      ? 'border-2 border-nhs-blue ring-4 ring-nhs-blue/15 shadow-md'
      : 'border-2 border-amber-500 ring-4 ring-amber-500/15 shadow-md'
    : canGenerate
    ? isToxMed
      ? 'border-2 border-dashed border-rose-300 hover:border-rose-600 ring-4 ring-rose-500/10 hover:ring-rose-500/20 shadow-sm hover:shadow-md cursor-pointer active:scale-[0.995]'
      : isAssessment
      ? 'border-2 border-dashed border-emerald-400/90 hover:border-ambulance-green ring-4 ring-emerald-500/10 hover:ring-emerald-500/20 shadow-sm hover:shadow-md cursor-pointer active:scale-[0.995]'
      : isCondition
      ? 'border-2 border-dashed border-sky-400/90 hover:border-nhs-blue ring-4 ring-nhs-blue/10 hover:ring-nhs-blue/20 shadow-sm hover:shadow-md cursor-pointer active:scale-[0.995]'
      : 'border-2 border-dashed border-amber-400/90 hover:border-amber-600 ring-4 ring-amber-500/10 hover:ring-amber-500/20 shadow-sm hover:shadow-md cursor-pointer active:scale-[0.995]'
    : 'border-2 border-dashed border-slate-300 shadow-sm';

  const bannerToneClass = isToxMed
    ? 'bg-gradient-to-r from-rose-50 via-rose-50/70 to-white border-rose-200/80'
    : isAssessment
    ? 'bg-gradient-to-r from-emerald-50 via-emerald-50/70 to-white border-emerald-200/80'
    : isCondition
    ? 'bg-gradient-to-r from-sky-50 via-sky-50/70 to-white border-sky-200/80'
    : 'bg-gradient-to-r from-amber-50 via-amber-50/70 to-white border-amber-200/80';

  const bannerIconClass = isToxMed
    ? 'bg-rose-100 text-rose-600 border-rose-200'
    : isAssessment
    ? 'bg-emerald-100 text-ambulance-green border-emerald-200'
    : isCondition
    ? 'bg-sky-100 text-nhs-blue border-sky-200'
    : 'bg-amber-100 text-amber-700 border-amber-200';

  const bannerTextAccentClass = isToxMed
    ? 'text-rose-700'
    : isAssessment
    ? 'text-ambulance-green'
    : isCondition
    ? 'text-nhs-blue'
    : 'text-amber-800';

  const ctaButtonClass = isToxMed
    ? 'bg-rose-600 group-hover:bg-rose-700'
    : isAssessment
    ? 'bg-ambulance-green group-hover:bg-emerald-800'
    : isCondition
    ? 'bg-nhs-blue group-hover:bg-nhs-darkBlue'
    : 'bg-amber-700 group-hover:bg-amber-800';

  const generatingPillClass = isToxMed
    ? 'bg-rose-600'
    : isAssessment
    ? 'bg-ambulance-green'
    : isCondition
    ? 'bg-nhs-blue'
    : 'bg-amber-700';

  return (
    <div
      role={isGenerating ? 'status' : canGenerate ? 'button' : undefined}
      tabIndex={canGenerate ? 0 : undefined}
      aria-live={isGenerating ? 'polite' : undefined}
      aria-busy={isGenerating ? 'true' : undefined}
      aria-label={
        canGenerate
          ? `Generate ${variantLabel} for ${displayTitle} with Gemini AI`
          : undefined
      }
      onClick={() => {
        if (canGenerate) onGenerate();
      }}
      onKeyDown={handleCardKeyDown}
      className={`group rounded-2xl bg-white overflow-hidden transition-all duration-200 ${outerCardToneClass}`}
    >
      {/* Top Interactive Call-to-Action Banner */}
      <div
        className={`px-3.5 py-2 sm:px-5 sm:py-2.5 border-b flex items-center justify-between gap-2 ${bannerToneClass}`}
      >
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <div
            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 border ${bannerIconClass}`}
          >
            {isGenerating ? (
              <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin" aria-hidden="true" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
            )}
          </div>
          <p className="text-xs sm:text-sm font-semibold text-slate-800 truncate">
            {isGenerating ? (
              <>
                Generating{' '}
                <strong className="text-slate-950">&ldquo;{displayTitle}&rdquo;</strong>…
              </>
            ) : canGenerate ? (
              <>
                <span className={`sm:hidden font-bold ${bannerTextAccentClass}`}>
                  Tap to generate
                </span>
                <span className={`hidden sm:inline font-bold ${bannerTextAccentClass}`}>
                  Tap preview card or press Enter ↵ to generate
                </span>
              </>
            ) : (
              <>Keep typing to generate…</>
            )}
          </p>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {isGenerating ? (
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-xl text-xs sm:text-sm font-bold text-white shadow-xs ${generatingPillClass}`}
            >
              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
              <span>Generating…</span>
            </span>
          ) : (
            <>
              {onClear && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onClear();
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Clear</span>
                </button>
              )}
              {canGenerate && (
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-xl text-xs sm:text-sm font-bold text-white shadow-xs transition-transform group-hover:scale-[1.02] ${ctaButtonClass}`}
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Generate</span>
                  <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-black/20 text-[10px] font-mono font-semibold tracking-tight">
                    Enter ↵
                  </kbd>
                </span>
              )}
            </>
          )}
        </div>
      </div>

      {/* Shimmering Skeleton Card Frame matching real card layout */}
      {variant === 'assessment' && (
        <div className="p-3 sm:p-5 space-y-2.5 sm:space-y-3.5">
          {/* Card Header Preview */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                {displayTitle}
              </h2>
              <span
                className={`inline-block h-5 w-24 rounded-full bg-emerald-100/80 border border-emerald-200/70 ${shimmerBarClass}`}
                aria-hidden="true"
              />
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-ambulance-green border border-emerald-200">
                <Sparkles className="w-3 h-3" aria-hidden="true" />
                <span>AI Pocketbook</span>
              </span>
            </div>
          </div>

          {/* 3-Section Assessment Skeleton Body */}
          <div className="bg-slate-50/50 rounded-xl border border-slate-100 p-2.5 sm:p-4">
            <AdaptiveSubCardGrid
              colGapClassName="gap-2.5 sm:gap-3.5"
              stackClassName="space-y-2.5 sm:space-y-3.5"
              items={[
                /* 1. Key Questions */
                <div
                  key="questions"
                  className="bg-white rounded-xl border border-sky-200/90 p-2.5 sm:p-3.5 shadow-2xs"
                >
                <div className="flex items-center gap-2 pb-1.5 sm:pb-2 border-b border-sky-100">
                  <div className="p-1 rounded-md bg-sky-100 text-nhs-blue shrink-0">
                    <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                    Key Questions to Ask
                  </span>
                </div>
                <div className="space-y-2 mt-2" aria-hidden="true">
                  {[
                    ['w-16', 'w-full'],
                    ['w-20', 'w-5/6'],
                  ].map(([labelW, bodyW], idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className={`h-3 ${labelW} rounded bg-sky-100 shrink-0 ${shimmerBarClass}`} />
                      <span className={`h-3 ${bodyW} rounded bg-slate-200/80 ${shimmerBarClass}`} />
                    </div>
                  ))}
                </div>
              </div>,

                /* 2. Key Assessments */
                <div
                  key="assessments"
                  className="bg-white rounded-xl border border-emerald-200/90 p-2.5 sm:p-3.5 shadow-2xs"
                >
                <div className="flex items-center gap-2 pb-1.5 sm:pb-2 border-b border-emerald-100">
                  <div className="p-1 rounded-md bg-emerald-100 text-ambulance-green shrink-0">
                    <Stethoscope className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                    Key Assessments to Make
                  </span>
                </div>
                <div className="space-y-2 mt-2" aria-hidden="true">
                  {[
                    ['w-14', 'w-full'],
                    ['w-20', 'w-5/6'],
                  ].map(([labelW, bodyW], idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span
                        className={`h-3 ${labelW} rounded bg-emerald-100 shrink-0 ${shimmerBarClass}`}
                      />
                      <span className={`h-3 ${bodyW} rounded bg-slate-200/80 ${shimmerBarClass}`} />
                    </div>
                  ))}
                </div>
              </div>,

                /* 3. Red Flags */
                <div
                  key="redFlags"
                  className="bg-rose-50/60 rounded-xl border-2 border-rose-200/90 p-2.5 sm:p-3.5 shadow-2xs"
                >
                <div className="flex items-center gap-2 pb-1.5 sm:pb-2 border-b border-rose-200/80">
                  <div className="p-1 rounded-md bg-rose-100 text-rose-700 shrink-0">
                    <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-rose-900">
                    Red Flags
                  </span>
                </div>
                <div className="space-y-2 mt-2" aria-hidden="true">
                  {['w-11/12', 'w-4/5'].map((w, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-300 shrink-0" />
                      <span className={`h-3 ${w} rounded bg-rose-200/75 ${shimmerBarClass}`} />
                    </div>
                  ))}
                </div>
              </div>,

                /* 4. What Could This Be? / Differentials */
                <div
                  key="differentials"
                  className="bg-white rounded-xl border border-amber-200/90 p-2.5 sm:p-3.5 shadow-2xs"
                >
                <div className="flex items-center gap-2 pb-1.5 sm:pb-2 border-b border-amber-100">
                  <div className="p-1 rounded-md bg-amber-100 text-amber-700 shrink-0">
                    <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                    What Could This Be?
                  </span>
                </div>
                <div className="space-y-2 mt-2" aria-hidden="true">
                  {[
                    ['w-20', 'w-5/6'],
                    ['w-24', 'w-3/4'],
                  ].map(([labelW, bodyW], idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span
                        className={`h-3 ${labelW} rounded bg-amber-100 shrink-0 ${shimmerBarClass}`}
                      />
                      <span className={`h-3 ${bodyW} rounded bg-slate-200/80 ${shimmerBarClass}`} />
                    </div>
                  ))}
                </div>
              </div>,
              ]}
            />
          </div>
        </div>
      )}

      {variant === 'condition' && (
        <div className="p-3 sm:p-5 space-y-2.5 sm:space-y-3.5">
          {/* Card Header Preview */}
          <div className="space-y-1.5 sm:space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                {displayTitle}
              </h2>
              <span
                className={`inline-block h-5 w-24 rounded-full bg-sky-100/80 border border-sky-200/70 ${shimmerBarClass}`}
                aria-hidden="true"
              />
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-sky-50 text-nhs-blue border border-sky-200">
                <Sparkles className="w-3 h-3" aria-hidden="true" />
                <span>AI Refresher</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2" aria-hidden="true">
              <span
                className={`inline-block h-5 w-28 sm:w-36 rounded-md bg-slate-100 border border-slate-200 ${shimmerBarClass}`}
              />
              <span className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg text-[11px] sm:text-xs font-semibold bg-slate-50 text-slate-400 border border-slate-200">
                <Volume2 className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                <span>Listen</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg text-[11px] sm:text-xs font-semibold bg-emerald-50/70 text-emerald-700/70 border border-emerald-200/70">
                <Stethoscope className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                <span>Search in Assessments</span>
              </span>
            </div>
          </div>

          {/* Condition Skeleton Body */}
          <div className="bg-slate-50/50 rounded-xl border border-slate-100 p-2.5 sm:p-4 space-y-2.5 sm:space-y-3.5">
            {/* What It Is */}
            <div className="bg-white rounded-xl border border-slate-200 p-2.5 sm:p-3.5 shadow-2xs">
              <div className="flex items-center gap-2 pb-1.5 sm:pb-2 border-b border-slate-100">
                <div className="p-1 rounded-md bg-sky-100 text-nhs-blue shrink-0">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                  What It Is
                </span>
              </div>
              <div className="space-y-1.5 sm:space-y-2 mt-2" aria-hidden="true">
                <div className={`h-3 w-full rounded bg-slate-200/80 ${shimmerBarClass}`} />
                <div className={`h-3 w-4/5 rounded bg-slate-200/80 ${shimmerBarClass}`} />
              </div>
            </div>

            <AdaptiveSubCardGrid
              colGapClassName="gap-2.5 sm:gap-3.5"
              stackClassName="space-y-2.5 sm:space-y-3.5"
              items={[
                /* Causes & Pathophysiology */
                <div
                  key="causes"
                  className="bg-white rounded-xl border border-sky-200/90 p-2.5 sm:p-3.5 shadow-2xs"
                >
                <div className="flex items-center gap-2 pb-1.5 sm:pb-2 border-b border-sky-100">
                  <div className="p-1 rounded-md bg-sky-100 text-nhs-blue shrink-0">
                    <Activity className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                    Causes &amp; Pathophysiology
                  </span>
                </div>
                <div className="space-y-2 mt-2" aria-hidden="true">
                  {[
                    ['w-16', 'w-full'],
                    ['w-20', 'w-5/6'],
                  ].map(([labelW, bodyW], idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className={`h-3 ${labelW} rounded bg-sky-100 shrink-0 ${shimmerBarClass}`} />
                      <span className={`h-3 ${bodyW} rounded bg-slate-200/80 ${shimmerBarClass}`} />
                    </div>
                  ))}
                </div>
              </div>,

                /* Symptoms & Typical Baseline */
                <div
                  key="symptoms"
                  className="bg-white rounded-xl border border-teal-200/90 p-2.5 sm:p-3.5 shadow-2xs"
                >
                <div className="flex items-center gap-2 pb-1.5 sm:pb-2 border-b border-teal-100">
                  <div className="p-1 rounded-md bg-teal-100 text-teal-700 shrink-0">
                    <Stethoscope className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                    Symptoms &amp; Typical Baseline
                  </span>
                </div>
                <div className="space-y-2 mt-2" aria-hidden="true">
                  {[
                    ['w-20', 'w-11/12'],
                    ['w-16', 'w-4/5'],
                  ].map(([labelW, bodyW], idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span
                        className={`h-3 ${labelW} rounded bg-teal-100 shrink-0 ${shimmerBarClass}`}
                      />
                      <span className={`h-3 ${bodyW} rounded bg-slate-200/80 ${shimmerBarClass}`} />
                    </div>
                  ))}
                </div>
              </div>,

                /* Treatments & Common Medications */
                <div
                  key="treatments"
                  className="bg-white rounded-xl border border-emerald-200/90 p-2.5 sm:p-3.5 shadow-2xs"
                >
                <div className="flex items-center gap-2 pb-1.5 sm:pb-2 border-b border-emerald-100">
                  <div className="p-1 rounded-md bg-emerald-100 text-ambulance-green shrink-0">
                    <Pill className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                    Treatments &amp; Common Medications
                  </span>
                </div>
                <div className="space-y-2 mt-2" aria-hidden="true">
                  <div className="flex items-center gap-2">
                    <span className={`h-3 w-20 rounded bg-emerald-100 shrink-0 ${shimmerBarClass}`} />
                    <span className={`h-3 w-5/6 rounded bg-slate-200/80 ${shimmerBarClass}`} />
                  </div>
                  <div className="flex flex-wrap gap-2 pt-0.5">
                    {['w-24', 'w-28', 'w-20'].map((w, idx) => (
                      <span
                        key={idx}
                        className={`h-7 ${w} rounded-lg bg-amber-50 border border-amber-200/80 ${shimmerBarClass}`}
                      />
                    ))}
                  </div>
                </div>
              </div>,

                /* Acute Complications & Crises */
                <div
                  key="complications"
                  className="bg-white rounded-xl border border-amber-200/90 p-2.5 sm:p-3.5 shadow-2xs"
                >
                <div className="flex items-center gap-2 pb-1.5 sm:pb-2 border-b border-amber-100">
                  <div className="p-1 rounded-md bg-amber-100 text-amber-700 shrink-0">
                    <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                    Acute Complications &amp; Crises
                  </span>
                </div>
                <div className="space-y-2 mt-2" aria-hidden="true">
                  <div className="flex items-center gap-2">
                    <span className={`h-3 w-24 rounded bg-amber-100 shrink-0 ${shimmerBarClass}`} />
                    <span className={`h-3 w-11/12 rounded bg-slate-200/80 ${shimmerBarClass}`} />
                  </div>
                </div>
              </div>,
              ]}
            />
          </div>
        </div>
      )}

      {variant === 'medication' && (
        <div className="p-4 sm:p-5 space-y-4">
          {/* Medication Card Header Preview */}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider border ${
                    isToxMed
                      ? 'bg-rose-50 text-rose-800 border-rose-200'
                      : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}
                >
                  AI Direct Lookup
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                {displayTitle}
              </h2>
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="text-xs text-slate-400 font-medium">BNF / Brand:</span>
                <span className={`h-5 w-28 rounded-md bg-slate-100 border border-slate-200 ${shimmerBarClass}`} />
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0" aria-hidden="true">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-white/80 ${
                  isToxMed ? 'bg-rose-400' : 'bg-amber-700/75'
                }`}
              >
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Listen</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-rose-100 text-rose-700/80 border border-rose-200">
                <Skull className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isToxMed ? 'Toxicity: ON' : 'Toxicity Mode'}</span>
              </span>
            </div>
          </div>

          {/* Medication Card Skeleton Body */}
          {isToxMed ? (
            <div className="pt-3 border-t border-slate-100 space-y-3.5">
              <div className="rounded-xl bg-rose-50/70 border border-rose-200 p-3.5">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" aria-hidden="true" />
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-rose-800">
                    Known Toxic Threshold
                  </span>
                </div>
                <div className={`h-4 w-3/4 rounded bg-rose-200/75 ${shimmerBarClass}`} aria-hidden="true" />
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                <div className="flex items-center gap-2 mb-2">
                  <Activity className="w-4 h-4 text-rose-600 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-bold text-slate-900">
                    Overdose Presentation &amp; Vital Signs
                  </span>
                </div>
                <div className="space-y-2" aria-hidden="true">
                  <div className={`h-3 w-full rounded bg-slate-200/80 ${shimmerBarClass}`} />
                  <div className={`h-3 w-5/6 rounded bg-slate-200/80 ${shimmerBarClass}`} />
                  <div className={`h-3 w-2/3 rounded bg-slate-200/80 ${shimmerBarClass}`} />
                </div>
              </div>
            </div>
          ) : (
            <div className="pt-3 border-t border-slate-100 space-y-3.5">
              {/* Phonetic & Drug Class Shimmer */}
              <div className="flex flex-wrap items-center gap-3" aria-hidden="true">
                <span
                  className={`h-8 w-44 rounded-xl bg-slate-100 border border-slate-200/80 ${shimmerBarClass}`}
                />
                <div className="flex items-center gap-2">
                  <Pill className="w-4 h-4 text-nhs-blue/60 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Class:
                  </span>
                  <span className={`h-4 w-36 rounded bg-sky-100 ${shimmerBarClass}`} />
                </div>
              </div>

              {/* On-Scene Context */}
              <div className="rounded-xl bg-amber-50/60 border border-amber-200/80 p-3.5">
                <div className="flex items-center gap-2 mb-2">
                  <Stethoscope className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-bold text-slate-900">On-Scene Context</span>
                </div>
                <div className="space-y-2" aria-hidden="true">
                  <div className={`h-3 w-full rounded bg-amber-200/60 ${shimmerBarClass}`} />
                  <div className={`h-3 w-11/12 rounded bg-amber-200/60 ${shimmerBarClass}`} />
                  <div className={`h-3 w-3/4 rounded bg-amber-200/60 ${shimmerBarClass}`} />
                </div>
              </div>

              {/* Common Indications */}
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Common Indications
                </span>
                <div className="space-y-2" aria-hidden="true">
                  {['w-3/4', 'w-2/3', 'w-1/2'].map((w, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="w-3.5 h-3.5 rounded-full bg-amber-100 shrink-0" />
                      <span className={`h-3 ${w} rounded bg-slate-200/80 ${shimmerBarClass}`} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
