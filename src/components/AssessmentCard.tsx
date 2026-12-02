import React from 'react';
import {
  HelpCircle,
  Stethoscope,
  AlertTriangle,
  Lightbulb,
  HeartPulse,
  ChevronRight,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { ClinicalAssessmentItem } from '../types/assessment';
import { ClinicalConditionItem } from '../types/condition';
import { DifferentialConditionLink } from '../utils/differentialConditionMatcher';
import { GlossaryText } from './ClinicalGlossary';

interface AssessmentCardProps {
  id?: string;
  assessment: ClinicalAssessmentItem;
  isExpanded: boolean;
  onToggle: (assessment: ClinicalAssessmentItem) => void;
  differentialLinks?: DifferentialConditionLink[];
  onSelectCondition?: (condition: ClinicalConditionItem, assessmentTitle: string) => void;
  onGenerateCondition?: (conditionLabel: string, assessmentTitle: string) => void;
}

/**
 * Formats a concise pocketbook line such as `"Onset: When did it start?"`
 * so the keyword prefix stands out cleanly for rapid scanning.
 */
function renderChecklistLine(line: string, accentClass: string): React.ReactNode {
  const colonIdx = line.indexOf(':');
  if (colonIdx > 0 && colonIdx <= 60) {
    const prefix = line.slice(0, colonIdx).trim();
    const wordCount = prefix.split(/\s+/).length;
    const nextChar = line[colonIdx + 1] ?? '';
    if (wordCount <= 8 && /[a-zA-Z]/.test(prefix) && (nextChar === '' || /\s/.test(nextChar))) {
      const label = line.slice(0, colonIdx + 1);
      const body = line.slice(colonIdx + 1);
      return (
        <>
          <span className={`font-bold uppercase tracking-wide ${accentClass}`}>
            <GlossaryText text={label} />
          </span>
          <span className="text-slate-800">
            <GlossaryText text={body} />
          </span>
        </>
      );
    }
  }
  return (
    <span className="text-slate-800">
      <GlossaryText text={line} />
    </span>
  );
}

export function getAssessmentCardDomId(assessmentId: string): string {
  return `assessment-card-${assessmentId.toLowerCase().replace(/[^a-z0-9-_]/g, '-')}`;
}

export const AssessmentCard: React.FC<AssessmentCardProps> = ({
  id,
  assessment,
  isExpanded,
  onToggle,
  differentialLinks,
  onSelectCondition,
  onGenerateCondition,
}) => {
  const visibleLinks = (differentialLinks ?? []).filter((link) =>
    link.type === 'existing' ? Boolean(onSelectCondition) : Boolean(onGenerateCondition)
  );
  const hasExistingLinks = visibleLinks.some((link) => link.type === 'existing');
  const hasGenerateLinks = visibleLinks.some((link) => link.type === 'generate');
  return (
    <article
      id={id}
      onClick={() => onToggle(assessment)}
      className={`group bg-white rounded-2xl border transition-all duration-200 overflow-hidden cursor-pointer ${
        isExpanded
          ? 'border-ambulance-green ring-2 ring-ambulance-green/25 shadow-md'
          : 'border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300'
      }`}
    >
      {/* Compact Pocketbook Card Header */}
      <div className="px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 min-w-0">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight leading-snug">
            {assessment.title}
          </h2>
          <span className="inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200 shrink-0">
            {assessment.category}
          </span>
          {assessment.id.startsWith('ai-') && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-sky-50 text-nhs-blue border border-sky-200 shrink-0">
              <Sparkles className="w-3 h-3" aria-hidden="true" />
              <span>AI</span>
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggle(assessment);
          }}
          aria-expanded={isExpanded}
          aria-label={
            isExpanded
              ? `Hide ${assessment.title} assessment`
              : `View ${assessment.title} assessment`
          }
          className="inline-flex items-center gap-1 text-xs font-semibold text-ambulance-green hover:text-emerald-800 transition-colors cursor-pointer shrink-0"
        >
          <span>{isExpanded ? 'Hide' : 'Open'}</span>
          {isExpanded ? (
            <ChevronUp className="w-4 h-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Expanded Checklist Body */}
      {isExpanded && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="border-t border-slate-100 bg-slate-50/40 px-4 pb-4 pt-3 sm:px-5 sm:pb-5 cursor-default"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
            {/* 1. Key Questions to Ask */}
            <section
              aria-label={`Key questions to ask for ${assessment.title}`}
              className="bg-white rounded-xl border border-sky-200 p-3.5 sm:p-4 shadow-xs"
            >
              <div className="flex items-center gap-2 pb-2 border-b border-sky-100">
                <div className="p-1 rounded-md bg-sky-100 text-nhs-blue shrink-0">
                  <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-900">
                  Key Questions to Ask
                </h3>
              </div>
              <ul className="space-y-1.5 mt-2.5">
                {assessment.keyQuestions.map((question, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs sm:text-sm leading-snug"
                  >
                    <span className="text-nhs-blue font-bold select-none shrink-0">-</span>
                    <span>{renderChecklistLine(question, 'text-nhs-blue')}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 2. Key Assessments to Make */}
            <section
              aria-label={`Key assessments to make for ${assessment.title}`}
              className="bg-white rounded-xl border border-emerald-200 p-3.5 sm:p-4 shadow-xs"
            >
              <div className="flex items-center gap-2 pb-2 border-b border-emerald-100">
                <div className="p-1 rounded-md bg-emerald-100 text-ambulance-green shrink-0">
                  <Stethoscope className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-900">
                  Key Assessments to Make
                </h3>
              </div>
              <ul className="space-y-1.5 mt-2.5">
                {assessment.keyAssessments.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs sm:text-sm leading-snug"
                  >
                    <span className="text-ambulance-green font-bold select-none shrink-0">-</span>
                    <span>{renderChecklistLine(item, 'text-ambulance-green')}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 3. Red Flags */}
            <section
              aria-label={`Red flags for ${assessment.title}`}
              className="lg:col-span-2 bg-rose-50/80 rounded-xl border-2 border-rose-200 p-3.5 sm:p-4 shadow-xs"
            >
              <div className="flex items-center gap-2 pb-2 border-b border-rose-200/80">
                <div className="p-1 rounded-md bg-rose-100 text-rose-700 shrink-0">
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-rose-900">
                  Red Flags
                </h3>
              </div>
              <ul className="space-y-1.5 mt-2.5">
                {assessment.redFlags.map((flag, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs sm:text-sm text-rose-950 font-semibold leading-snug"
                  >
                    <span className="text-rose-600 font-bold select-none shrink-0">-</span>
                    <span>
                      <GlossaryText text={flag} />
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 4. Smart Differentials ("What Could This Be?" / "What Else Could It Be?") */}
            {assessment.differentials.length > 0 && (
              <section
                aria-label={
                  assessment.presentationType === 'condition'
                    ? `What else ${assessment.title} could be`
                    : `What ${assessment.title} could be`
                }
                className="lg:col-span-2 bg-white rounded-xl border border-amber-200 p-3.5 sm:p-4 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-amber-100">
                  <div className="flex items-center gap-2">
                    <div className="p-1 rounded-md bg-amber-100 text-amber-700 shrink-0">
                      <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                    <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-900">
                      {assessment.presentationType === 'condition'
                        ? 'What Else Could It Be?'
                        : 'What Could This Be?'}
                    </h3>
                  </div>
                  <span className="text-[11px] font-medium text-amber-800/80">
                    {assessment.presentationType === 'condition'
                      ? 'Mimics to rule out'
                      : 'Key differentials'}
                  </span>
                </div>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-1.5 mt-2.5">
                  {assessment.differentials.map((differential, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs sm:text-sm leading-snug"
                    >
                      <span className="text-amber-600 font-bold select-none shrink-0">-</span>
                      <span>{renderChecklistLine(differential, 'text-amber-800')}</span>
                    </li>
                  ))}
                </ul>

                {visibleLinks.length > 0 && (
                  <div className="mt-3.5 pt-3 border-t border-amber-100">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                      {hasExistingLinks && hasGenerateLinks
                        ? 'Condition Refreshers (tap to open or generate with AI)'
                        : hasExistingLinks
                        ? 'Related Condition Refreshers (tap to open in Conditions)'
                        : 'Condition Refreshers (tap to generate with AI in Conditions)'}
                    </p>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {visibleLinks.map((link) =>
                        link.type === 'existing' ? (
                          <button
                            key={`existing-${link.condition.id}`}
                            type="button"
                            onClick={() => onSelectCondition?.(link.condition, assessment.title)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-ambulance-green text-ambulance-green hover:text-white border border-emerald-200 hover:border-ambulance-green text-xs sm:text-sm font-semibold transition-all cursor-pointer active:scale-[0.98]"
                          >
                            <HeartPulse className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{link.condition.title}</span>
                            <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-75" aria-hidden="true" />
                          </button>
                        ) : (
                          <button
                            key={`gen-${link.label.toLowerCase()}`}
                            type="button"
                            title={`Generate ${link.label} refresher with Gemini AI`}
                            onClick={() => onGenerateCondition?.(link.label, assessment.title)}
                            className="group/pill inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-50/80 hover:bg-nhs-blue text-nhs-blue hover:text-white border border-dashed border-sky-300 hover:border-nhs-blue hover:border-solid text-xs sm:text-sm font-semibold transition-all cursor-pointer active:scale-[0.98]"
                          >
                            <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{link.label}</span>
                            <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-sky-100/90 group-hover/pill:bg-white/20 text-nhs-blue group-hover/pill:text-white transition-colors">
                              AI
                            </span>
                            <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-75" aria-hidden="true" />
                          </button>
                        )
                      )}
                    </div>
                  </div>
                )}
              </section>
            )}
          </div>

          {/* Gemini AI Attribution / Disclaimer */}
          <p className="mt-3.5 pt-2.5 border-t border-slate-200/70 text-xs text-slate-400 text-center">
            This content was generated by Gemini Ai which can make mistakes
          </p>
        </div>
      )}
    </article>
  );
};
