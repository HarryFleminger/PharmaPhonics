import React, { useCallback, useEffect, useRef, useState } from 'react';
import { GripVertical } from 'lucide-react';

export type SplitSnapTarget = 'assessments' | 'conditions' | null;

interface SplitViewDividerProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  leftPct: number;
  snapTarget: SplitSnapTarget;
  onChangeLeftPct: (nextPct: number) => void;
  onChangeSnapTarget: (target: SplitSnapTarget) => void;
  onMaximizeSection: (section: 'assessments' | 'conditions') => void;
  onResetSplit: () => void;
}

const MIN_SPLIT_PCT = 24;
const MAX_SPLIT_PCT = 76;
const SNAP_ZONE_PCT = 16;
const IMMEDIATE_SNAP_PCT = 6;

export const SplitViewDivider: React.FC<SplitViewDividerProps> = ({
  containerRef,
  leftPct,
  snapTarget,
  onChangeLeftPct,
  onChangeSnapTarget,
  onMaximizeSection,
  onResetSplit,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const snapTargetRef = useRef<SplitSnapTarget>(snapTarget);
  snapTargetRef.current = snapTarget;

  const restoreBodyStyles = useCallback(() => {
    if (typeof document === 'undefined') return;
    document.body.style.userSelect = '';
    document.body.style.cursor = '';
  }, []);

  useEffect(() => {
    return () => {
      restoreBodyStyles();
    };
  }, [restoreBodyStyles]);

  const finishDrag = useCallback(
    (commitSnap: boolean) => {
      setIsDragging(false);
      restoreBodyStyles();
      const pendingSnap = snapTargetRef.current;
      if (commitSnap && pendingSnap) {
        onMaximizeSection(pendingSnap);
      }
    },
    [onMaximizeSection, restoreBodyStyles]
  );

  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (e: PointerEvent) => {
      const containerEl = containerRef.current;
      if (!containerEl) return;
      const rect = containerEl.getBoundingClientRect();
      if (rect.width <= 0) return;

      const rawPct = ((e.clientX - rect.left) / rect.width) * 100;

      if (rawPct <= IMMEDIATE_SNAP_PCT) {
        snapTargetRef.current = null;
        onChangeSnapTarget(null);
        setIsDragging(false);
        restoreBodyStyles();
        onMaximizeSection('conditions');
        return;
      }

      if (rawPct >= 100 - IMMEDIATE_SNAP_PCT) {
        snapTargetRef.current = null;
        onChangeSnapTarget(null);
        setIsDragging(false);
        restoreBodyStyles();
        onMaximizeSection('assessments');
        return;
      }

      if (rawPct <= SNAP_ZONE_PCT) {
        snapTargetRef.current = 'conditions';
        onChangeSnapTarget('conditions');
        onChangeLeftPct(MIN_SPLIT_PCT);
        return;
      }

      if (rawPct >= 100 - SNAP_ZONE_PCT) {
        snapTargetRef.current = 'assessments';
        onChangeSnapTarget('assessments');
        onChangeLeftPct(MAX_SPLIT_PCT);
        return;
      }

      snapTargetRef.current = null;
      onChangeSnapTarget(null);
      const clamped = Math.min(
        MAX_SPLIT_PCT,
        Math.max(MIN_SPLIT_PCT, Math.round(rawPct * 2) / 2)
      );
      onChangeLeftPct(clamped);
    };

    const handlePointerUp = () => {
      finishDrag(true);
    };

    const handlePointerCancel = () => {
      snapTargetRef.current = null;
      onChangeSnapTarget(null);
      finishDrag(false);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerCancel);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerCancel);
    };
  }, [
    isDragging,
    containerRef,
    finishDrag,
    onChangeLeftPct,
    onChangeSnapTarget,
    onMaximizeSection,
    restoreBodyStyles,
  ]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    snapTargetRef.current = null;
    onChangeSnapTarget(null);
    setIsDragging(true);
    if (typeof document !== 'undefined') {
      document.body.style.userSelect = 'none';
      document.body.style.cursor = 'col-resize';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (leftPct <= MIN_SPLIT_PCT) {
        onMaximizeSection('conditions');
      } else {
        onChangeLeftPct(Math.max(MIN_SPLIT_PCT, leftPct - 5));
      }
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (leftPct >= MAX_SPLIT_PCT) {
        onMaximizeSection('assessments');
      } else {
        onChangeLeftPct(Math.min(MAX_SPLIT_PCT, leftPct + 5));
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      onResetSplit();
    }
  };

  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label="Drag to resize Assessments and Conditions panes"
      aria-valuenow={Math.round(leftPct)}
      aria-valuemin={MIN_SPLIT_PCT}
      aria-valuemax={MAX_SPLIT_PCT}
      tabIndex={0}
      onPointerDown={handlePointerDown}
      onDoubleClick={onResetSplit}
      onKeyDown={handleKeyDown}
      title="Drag to resize · Drag to edge to maximise one side · Double-click to reset 50/50"
      className="w-7 shrink-0 cursor-col-resize select-none touch-none flex flex-col items-center group relative focus:outline-none"
    >
      {/* Full-height divider line */}
      <div
        aria-hidden="true"
        className={`absolute inset-y-0 left-1/2 -translate-x-1/2 w-[3px] rounded-full transition-colors ${
          snapTarget === 'assessments'
            ? 'bg-ambulance-green'
            : snapTarget === 'conditions'
            ? 'bg-nhs-blue'
            : isDragging
            ? 'bg-nhs-blue'
            : 'bg-slate-300/90 group-hover:bg-nhs-blue'
        }`}
      />

      {/* Sticky grip handle that follows viewport scroll */}
      <div className="sticky top-24 z-20 my-2 flex flex-col items-center pointer-events-none">
        <div
          className={`w-6 h-16 rounded-full border-2 shadow-md flex items-center justify-center transition-all ${
            snapTarget === 'assessments'
              ? 'bg-ambulance-green border-ambulance-green text-white scale-105'
              : snapTarget === 'conditions'
              ? 'bg-nhs-blue border-nhs-blue text-white scale-105'
              : isDragging
              ? 'bg-nhs-blue border-nhs-blue text-white scale-105'
              : 'bg-white border-slate-300 text-slate-500 group-hover:border-nhs-blue group-hover:text-nhs-blue group-hover:scale-105 group-focus-visible:border-nhs-blue group-focus-visible:ring-2 group-focus-visible:ring-nhs-blue/30'
          }`}
        >
          <GripVertical className="w-4 h-4" aria-hidden="true" />
        </div>

        {isDragging && (
          <div
            className={`mt-2 px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap shadow-md ${
              snapTarget === 'assessments'
                ? 'bg-ambulance-green text-white'
                : snapTarget === 'conditions'
                ? 'bg-nhs-blue text-white'
                : 'bg-slate-900/90 text-white font-mono'
            }`}
          >
            {snapTarget === 'assessments'
              ? 'Release: Assessments only'
              : snapTarget === 'conditions'
              ? 'Release: Conditions only'
              : `${Math.round(leftPct)}% · ${100 - Math.round(leftPct)}%`}
          </div>
        )}
      </div>
    </div>
  );
};
