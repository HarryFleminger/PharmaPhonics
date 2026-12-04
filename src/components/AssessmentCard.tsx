import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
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
  RotateCw,
  ArrowLeft,
} from 'lucide-react';
import { ClinicalAssessmentItem } from '../types/assessment';
import { ClinicalConditionItem } from '../types/condition';
import { DifferentialConditionLink } from '../utils/differentialConditionMatcher';
import { GlossaryText } from './ClinicalGlossary';
import { AdaptiveSubCardGrid } from './AdaptiveSubCardGrid';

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

type SubCardKey = 'questions' | 'assessments' | 'redFlags' | 'differentials';

interface FlippableSubCardProps {
  canFlip: boolean;
  rotationDeg: number;
  onFlipDirection: (direction: 1 | -1) => void;
  outerClassName?: string;
  front: React.ReactNode;
  back?: React.ReactNode;
}

const FlippableSubCard: React.FC<FlippableSubCardProps> = ({
  canFlip,
  rotationDeg,
  onFlipDirection,
  outerClassName = '',
  front,
  back,
}) => {
  const touchStartRef = useRef<{ x: number; y: number; ignored: boolean } | null>(null);
  const frontRef = useRef<HTMLDivElement | null>(null);
  const backRef = useRef<HTMLDivElement | null>(null);
  const [dragOffsetDeg, setDragOffsetDeg] = useState(0);
  const [heights, setHeights] = useState<{ front: number | null; back: number | null }>({
    front: null,
    back: null,
  });

  const isFlipped = Math.abs(Math.round(rotationDeg / 180)) % 2 === 1;

  useLayoutEffect(() => {
    if (!canFlip || !back) return;
    const frontEl = frontRef.current;
    const backEl = backRef.current;
    if (!frontEl || !backEl) return;

    const measure = () => {
      const nextFront = Math.ceil(frontEl.scrollHeight);
      const nextBack = Math.ceil(backEl.scrollHeight);
      setHeights((prev) =>
        prev.front === nextFront && prev.back === nextBack
          ? prev
          : { front: nextFront, back: nextBack }
      );
    };

    measure();

    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => {
      measure();
    });
    observer.observe(frontEl);
    observer.observe(backEl);
    return () => observer.disconnect();
  }, [canFlip, back, front, isFlipped]);

  if (!canFlip || !back) {
    return outerClassName ? <div className={outerClassName}>{front}</div> : <>{front}</>;
  }

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const targetEl = e.target as HTMLElement | null;
    const isInteractiveTarget = Boolean(targetEl?.closest('button, a'));
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      ignored: isInteractiveTarget,
    };
    setDragOffsetDeg(0);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    const touch = e.touches[0];
    if (!start || start.ignored || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (Math.abs(dx) > 14 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      const clampedTilt = Math.max(-24, Math.min(24, dx * 0.22));
      setDragOffsetDeg(clampedTilt);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    const touch = e.changedTouches[0];
    touchStartRef.current = null;
    setDragOffsetDeg(0);

    if (!start || start.ignored || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      onFlipDirection(dx > 0 ? 1 : -1);
    }
  };

  const handleTouchCancel = () => {
    touchStartRef.current = null;
    setDragOffsetDeg(0);
  };

  const isDragging = dragOffsetDeg !== 0;
  const activeHeight = isFlipped ? heights.back : heights.front;
  const displayRotationDeg = rotationDeg + dragOffsetDeg;

  return (
    <div
      className={`medspeak-flip-scene touch-pan-y ${outerClassName}`}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
    >
      <div
        className={`medspeak-flip-inner ${isDragging ? 'is-dragging select-none' : ''} ${
          activeHeight === null ? 'is-unmeasured' : ''
        }`}
        style={{
          transform: `rotateY(${displayRotationDeg}deg)`,
          height: activeHeight !== null ? `${activeHeight}px` : undefined,
        }}
      >
        <div
          ref={frontRef}
          aria-hidden={isFlipped}
          className={`medspeak-flip-face ${isFlipped ? 'pointer-events-none' : ''}`}
        >
          {front}
        </div>
        <div
          ref={backRef}
          aria-hidden={!isFlipped}
          className={`medspeak-flip-back ${!isFlipped ? 'pointer-events-none' : ''}`}
        >
          {back}
        </div>
      </div>
    </div>
  );
};

export const AssessmentCard: React.FC<AssessmentCardProps> = ({
  id,
  assessment,
  isExpanded,
  onToggle,
  differentialLinks,
  onSelectCondition,
  onGenerateCondition,
}) => {
  const [flipAngles, setFlipAngles] = useState<Record<SubCardKey, number>>({
    questions: 0,
    assessments: 0,
    redFlags: 0,
    differentials: 0,
  });

  useEffect(() => {
    setFlipAngles({
      questions: 0,
      assessments: 0,
      redFlags: 0,
      differentials: 0,
    });
  }, [assessment.id, isExpanded]);

  const flipSubCard = (key: SubCardKey, direction: 1 | -1) => {
    setFlipAngles((prev) => ({
      ...prev,
      [key]: prev[key] + direction * 180,
    }));
  };

  const hasWhyQuestions = Boolean(assessment.whyQuestions && assessment.whyQuestions.length > 0);
  const hasWhyAssessments = Boolean(
    assessment.whyAssessments && assessment.whyAssessments.length > 0
  );
  const hasWhyRedFlags = Boolean(assessment.whyRedFlags && assessment.whyRedFlags.length > 0);
  const hasWhyDifferentials = Boolean(
    assessment.whyDifferentials && assessment.whyDifferentials.length > 0
  );
  const hasAnyWhy =
    hasWhyQuestions || hasWhyAssessments || hasWhyRedFlags || hasWhyDifferentials;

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
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50/80 text-ambulance-green border border-emerald-200 shrink-0">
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
          {hasAnyWhy && (
            <div className="mb-3 flex items-center justify-center gap-1.5 rounded-lg bg-emerald-50/80 border border-emerald-200/80 px-3 py-1.5 text-[11px] sm:text-xs font-medium text-emerald-900">
              <RotateCw className="w-3.5 h-3.5 text-ambulance-green shrink-0" aria-hidden="true" />
              <span>
                <strong>Study Mode:</strong> Swipe any card sideways or tap <strong>Why?</strong>{' '}
                to flip for the clinical reasoning
              </span>
            </div>
          )}

          <AdaptiveSubCardGrid
            items={[
              /* 1. Key Questions to Ask */
              <FlippableSubCard
                key="questions"
                canFlip={hasWhyQuestions}
              rotationDeg={flipAngles.questions}
              onFlipDirection={(dir) => flipSubCard('questions', dir)}
              front={
                <section
                  aria-label={`Key questions to ask for ${assessment.title}`}
                  className="bg-white rounded-xl border border-sky-200 p-3.5 sm:p-4 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-sky-100">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="p-1 rounded-md bg-sky-100 text-nhs-blue shrink-0">
                        <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      </div>
                      <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-900">
                        Key Questions to Ask
                      </h3>
                    </div>
                    {hasWhyQuestions && (
                      <button
                        type="button"
                        onClick={() => flipSubCard('questions', 1)}
                        aria-label={`Flip Key Questions to see clinical reasoning for ${assessment.title}`}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-sky-50 hover:bg-nhs-blue text-nhs-blue hover:text-white border border-sky-200 hover:border-nhs-blue text-[11px] font-bold transition-colors cursor-pointer shrink-0"
                      >
                        <RotateCw className="w-3 h-3" aria-hidden="true" />
                        <span>Why?</span>
                      </button>
                    )}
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
              }
              back={
                hasWhyQuestions ? (
                  <section
                    aria-label={`Why we ask these questions for ${assessment.title}`}
                    className="bg-gradient-to-br from-sky-50/90 via-white to-white rounded-xl border-2 border-sky-300 p-3.5 sm:p-4 shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-sky-200/80">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="p-1 rounded-md bg-sky-100 text-nhs-blue shrink-0">
                          <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        </div>
                        <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-nhs-blue">
                          Why We Ask These
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => flipSubCard('questions', -1)}
                        aria-label={`Flip back to Key Questions checklist for ${assessment.title}`}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white hover:bg-sky-100 text-nhs-blue border border-sky-300 text-[11px] font-bold transition-colors cursor-pointer shrink-0"
                      >
                        <ArrowLeft className="w-3 h-3" aria-hidden="true" />
                        <span>Checklist</span>
                      </button>
                    </div>
                    <ul className="space-y-1.5 mt-2.5">
                      {assessment.whyQuestions!.map((reason, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs sm:text-sm leading-snug"
                        >
                          <span className="text-nhs-blue font-bold select-none shrink-0">-</span>
                          <span>{renderChecklistLine(reason, 'text-nhs-blue')}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ) : undefined
              }
            />,

              /* 2. Key Assessments to Make */
              <FlippableSubCard
                key="assessments"
                canFlip={hasWhyAssessments}
              rotationDeg={flipAngles.assessments}
              onFlipDirection={(dir) => flipSubCard('assessments', dir)}
              front={
                <section
                  aria-label={`Key assessments to make for ${assessment.title}`}
                  className="bg-white rounded-xl border border-emerald-200 p-3.5 sm:p-4 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-emerald-100">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="p-1 rounded-md bg-emerald-100 text-ambulance-green shrink-0">
                        <Stethoscope className="w-3.5 h-3.5" aria-hidden="true" />
                      </div>
                      <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-900">
                        Key Assessments to Make
                      </h3>
                    </div>
                    {hasWhyAssessments && (
                      <button
                        type="button"
                        onClick={() => flipSubCard('assessments', 1)}
                        aria-label={`Flip Key Assessments to see clinical reasoning for ${assessment.title}`}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 hover:bg-ambulance-green text-ambulance-green hover:text-white border border-emerald-200 hover:border-ambulance-green text-[11px] font-bold transition-colors cursor-pointer shrink-0"
                      >
                        <RotateCw className="w-3 h-3" aria-hidden="true" />
                        <span>Why?</span>
                      </button>
                    )}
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
              }
              back={
                hasWhyAssessments ? (
                  <section
                    aria-label={`Why we check these assessments for ${assessment.title}`}
                    className="bg-gradient-to-br from-emerald-50/90 via-white to-white rounded-xl border-2 border-emerald-300 p-3.5 sm:p-4 shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-emerald-200/80">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="p-1 rounded-md bg-emerald-100 text-ambulance-green shrink-0">
                          <Stethoscope className="w-3.5 h-3.5" aria-hidden="true" />
                        </div>
                        <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-ambulance-green">
                          Why We Check These
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => flipSubCard('assessments', -1)}
                        aria-label={`Flip back to Key Assessments checklist for ${assessment.title}`}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white hover:bg-emerald-100 text-ambulance-green border border-emerald-300 text-[11px] font-bold transition-colors cursor-pointer shrink-0"
                      >
                        <ArrowLeft className="w-3 h-3" aria-hidden="true" />
                        <span>Checklist</span>
                      </button>
                    </div>
                    <ul className="space-y-1.5 mt-2.5">
                      {assessment.whyAssessments!.map((reason, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs sm:text-sm leading-snug"
                        >
                          <span className="text-ambulance-green font-bold select-none shrink-0">-</span>
                          <span>{renderChecklistLine(reason, 'text-ambulance-green')}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ) : undefined
              }
            />,

              /* 3. Red Flags */
              <FlippableSubCard
                key="redFlags"
                canFlip={hasWhyRedFlags}
              rotationDeg={flipAngles.redFlags}
              onFlipDirection={(dir) => flipSubCard('redFlags', dir)}
              front={
                <section
                  aria-label={`Red flags for ${assessment.title}`}
                  className="bg-rose-50/80 rounded-xl border-2 border-rose-200 p-3.5 sm:p-4 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-rose-200/80">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="p-1 rounded-md bg-rose-100 text-rose-700 shrink-0">
                        <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                      </div>
                      <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-rose-900">
                        Red Flags
                      </h3>
                    </div>
                    {hasWhyRedFlags && (
                      <button
                        type="button"
                        onClick={() => flipSubCard('redFlags', 1)}
                        aria-label={`Flip Red Flags to see why they are urgent for ${assessment.title}`}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/90 hover:bg-rose-700 text-rose-700 hover:text-white border border-rose-300 hover:border-rose-700 text-[11px] font-bold transition-colors cursor-pointer shrink-0"
                      >
                        <RotateCw className="w-3 h-3" aria-hidden="true" />
                        <span>Why?</span>
                      </button>
                    )}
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
              }
              back={
                hasWhyRedFlags ? (
                  <section
                    aria-label={`Why these red flags matter for ${assessment.title}`}
                    className="bg-gradient-to-br from-rose-100/85 via-rose-50/60 to-white rounded-xl border-2 border-rose-300 p-3.5 sm:p-4 shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-rose-200/90">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="p-1 rounded-md bg-rose-100 text-rose-700 shrink-0">
                          <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                        </div>
                        <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-rose-900">
                          Why These Are Red Flags
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => flipSubCard('redFlags', -1)}
                        aria-label={`Flip back to Red Flags for ${assessment.title}`}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white hover:bg-rose-100 text-rose-700 border border-rose-300 text-[11px] font-bold transition-colors cursor-pointer shrink-0"
                      >
                        <ArrowLeft className="w-3 h-3" aria-hidden="true" />
                        <span>Red Flags</span>
                      </button>
                    </div>
                    <ul className="space-y-1.5 mt-2.5">
                      {assessment.whyRedFlags!.map((reason, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs sm:text-sm leading-snug"
                        >
                          <span className="text-rose-600 font-bold select-none shrink-0">-</span>
                          <span>{renderChecklistLine(reason, 'text-rose-800')}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ) : undefined
              }
            />,

              /* 4. Smart Differentials ("What Could This Be?" / "What Else Could It Be?") */
              assessment.differentials.length > 0 ? (
                <FlippableSubCard
                  key="differentials"
                  canFlip={hasWhyDifferentials}
                rotationDeg={flipAngles.differentials}
                onFlipDirection={(dir) => flipSubCard('differentials', dir)}
                front={
                  <section
                    aria-label={
                      assessment.presentationType === 'condition'
                        ? `What else ${assessment.title} could be`
                        : `What ${assessment.title} could be`
                    }
                    className="bg-white rounded-xl border border-amber-200 p-3.5 sm:p-4 shadow-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-amber-100">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="p-1 rounded-md bg-amber-100 text-amber-700 shrink-0">
                          <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                        </div>
                        <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-900">
                          {assessment.presentationType === 'condition'
                            ? 'What Else Could It Be?'
                            : 'What Could This Be?'}
                        </h3>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[11px] font-medium text-amber-800/80">
                          {assessment.presentationType === 'condition'
                            ? 'Mimics to rule out'
                            : 'Key differentials'}
                        </span>
                        {hasWhyDifferentials && (
                          <button
                            type="button"
                            onClick={() => flipSubCard('differentials', 1)}
                            aria-label={`Flip differentials to see clinical traps and how to distinguish for ${assessment.title}`}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 hover:bg-amber-600 text-amber-800 hover:text-white border border-amber-300 hover:border-amber-600 text-[11px] font-bold transition-colors cursor-pointer"
                          >
                            <RotateCw className="w-3 h-3" aria-hidden="true" />
                            <span>Why?</span>
                          </button>
                        )}
                      </div>
                    </div>
                    <ul className="space-y-1.5 mt-2.5">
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
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-100/75 hover:bg-nhs-blue text-nhs-darkBlue hover:text-white border border-sky-300 hover:border-nhs-blue text-xs sm:text-sm font-semibold transition-all cursor-pointer active:scale-[0.98]"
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
                                className="group/pill inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-100/80 hover:bg-purple-700 text-purple-900 hover:text-white border border-dashed border-purple-400 hover:border-purple-700 hover:border-solid text-xs sm:text-sm font-semibold transition-all cursor-pointer active:scale-[0.98]"
                              >
                                <Sparkles className="w-3.5 h-3.5 shrink-0 text-purple-700 group-hover/pill:text-white transition-colors" aria-hidden="true" />
                                <span>{link.label}</span>
                                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-purple-700 group-hover/pill:bg-white/25 text-white transition-colors">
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
                }
                back={
                  hasWhyDifferentials ? (
                    <section
                      aria-label={`Clinical traps and how to distinguish differentials for ${assessment.title}`}
                      className="bg-gradient-to-br from-amber-50/90 via-white to-white rounded-xl border-2 border-amber-300 p-3.5 sm:p-4 shadow-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-amber-200/80">
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="p-1 rounded-md bg-amber-100 text-amber-700 shrink-0">
                            <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                          </div>
                          <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-amber-900">
                            Clinical Traps &amp; How to Distinguish
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => flipSubCard('differentials', -1)}
                          aria-label={`Flip back to Differentials for ${assessment.title}`}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white hover:bg-amber-100 text-amber-800 border border-amber-300 text-[11px] font-bold transition-colors cursor-pointer shrink-0"
                        >
                          <ArrowLeft className="w-3 h-3" aria-hidden="true" />
                          <span>Differentials</span>
                        </button>
                      </div>
                      <ul className="space-y-1.5 mt-2.5">
                        {assessment.whyDifferentials!.map((trap, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs sm:text-sm leading-snug"
                          >
                            <span className="text-amber-600 font-bold select-none shrink-0">-</span>
                            <span>{renderChecklistLine(trap, 'text-amber-800')}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ) : undefined
                  }
                />
              ) : null,
            ]}
          />

          {/* Gemini AI Attribution / Disclaimer */}
          <p className="mt-3.5 pt-2.5 border-t border-slate-200/70 text-xs text-slate-400 text-center">
            This content was generated by Gemini Ai which can make mistakes
          </p>
        </div>
      )}
    </article>
  );
};
