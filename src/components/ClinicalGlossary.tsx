import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { BookOpen, X } from 'lucide-react';
import { GlossaryEntry, tokenizeGlossaryText } from '../data/clinicalGlossary';
import { trackEvent } from '../services/analyticsService';

interface ActiveGlossaryBubble {
  triggerId: string;
  entry: GlossaryEntry;
  anchorRect: DOMRect;
}

interface ClinicalGlossaryContextValue {
  activeTriggerId: string | null;
  toggleTerm: (
    triggerId: string,
    entry: GlossaryEntry,
    triggerEl: HTMLButtonElement
  ) => void;
  closeBubble: () => void;
}

const ClinicalGlossaryContext = createContext<ClinicalGlossaryContextValue | null>(null);

const BUBBLE_EDGE_MARGIN_PX = 12;
const BUBBLE_MAX_WIDTH_PX = 320;
const BUBBLE_GAP_PX = 10;

export const ClinicalGlossaryProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [activeBubble, setActiveBubble] = useState<ActiveGlossaryBubble | null>(null);
  const bubbleRef = useRef<HTMLDivElement | null>(null);
  const activeTriggerElRef = useRef<HTMLButtonElement | null>(null);

  const closeBubble = useCallback(() => {
    activeTriggerElRef.current = null;
    setActiveBubble(null);
  }, []);

  const toggleTerm = useCallback(
    (triggerId: string, entry: GlossaryEntry, triggerEl: HTMLButtonElement) => {
      if (activeBubble?.triggerId === triggerId) {
        closeBubble();
        return;
      }

      activeTriggerElRef.current = triggerEl;
      setActiveBubble({
        triggerId,
        entry,
        anchorRect: triggerEl.getBoundingClientRect(),
      });
      trackEvent('glossary_term_clicked', {
        term: entry.term,
        is_acronym: Boolean(entry.expansion),
      });
    },
    [activeBubble?.triggerId, closeBubble]
  );

  useEffect(() => {
    if (!activeBubble) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (bubbleRef.current?.contains(target)) return;
      if (activeTriggerElRef.current?.contains(target)) return;
      closeBubble();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeBubble();
      }
    };

    const handleViewportChange = () => {
      closeBubble();
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleViewportChange, { passive: true });
    window.addEventListener('resize', handleViewportChange);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleViewportChange);
      window.removeEventListener('resize', handleViewportChange);
    };
  }, [activeBubble, closeBubble]);

  const contextValue = useMemo<ClinicalGlossaryContextValue>(
    () => ({
      activeTriggerId: activeBubble?.triggerId ?? null,
      toggleTerm,
      closeBubble,
    }),
    [activeBubble?.triggerId, toggleTerm, closeBubble]
  );

  // Compute viewport-safe bubble coordinates anchored to the tapped term
  const bubblePosition = useMemo(() => {
    if (!activeBubble || typeof window === 'undefined') return null;

    const vw = window.innerWidth;
    const bubbleWidth = Math.min(BUBBLE_MAX_WIDTH_PX, vw - BUBBLE_EDGE_MARGIN_PX * 2);
    const anchorCenterX = activeBubble.anchorRect.left + activeBubble.anchorRect.width / 2;

    const minLeft = BUBBLE_EDGE_MARGIN_PX;
    const maxLeft = Math.max(minLeft, vw - bubbleWidth - BUBBLE_EDGE_MARGIN_PX);
    const left = Math.min(Math.max(anchorCenterX - bubbleWidth / 2, minLeft), maxLeft);

    // Clamp caret diamond horizontally inside the bubble so it still points at the word
    const arrowLeft = Math.min(Math.max(anchorCenterX - left, 18), bubbleWidth - 18);

    const showBelow = activeBubble.anchorRect.top < 165;
    const top = showBelow
      ? activeBubble.anchorRect.bottom + BUBBLE_GAP_PX
      : activeBubble.anchorRect.top - BUBBLE_GAP_PX;

    return {
      left,
      top,
      width: bubbleWidth,
      arrowLeft,
      showBelow,
    };
  }, [activeBubble]);

  return (
    <ClinicalGlossaryContext.Provider value={contextValue}>
      {children}
      {activeBubble &&
        bubblePosition &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={bubbleRef}
            role="tooltip"
            aria-live="polite"
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'fixed',
              left: `${bubblePosition.left}px`,
              top: `${bubblePosition.top}px`,
              width: `${bubblePosition.width}px`,
              transform: bubblePosition.showBelow ? 'translateY(0)' : 'translateY(-100%)',
            }}
            className="z-[60] rounded-xl bg-slate-900 text-white shadow-xl border border-slate-700/90 px-3.5 py-2.5 text-left"
          >
            {/* Caret Pointer Diamond */}
            <span
              aria-hidden="true"
              style={{ left: `${bubblePosition.arrowLeft}px` }}
              className={`absolute -translate-x-1/2 w-2.5 h-2.5 rotate-45 bg-slate-900 border-slate-700/90 ${
                bubblePosition.showBelow
                  ? '-top-[6px] border-t border-l'
                  : '-bottom-[6px] border-b border-r'
              }`}
            />

            <div className="relative flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <BookOpen
                    className="w-3.5 h-3.5 text-emerald-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold text-white tracking-tight">
                    {activeBubble.entry.term}
                  </span>
                </div>
                {activeBubble.entry.expansion && (
                  <p className="text-[11px] font-semibold text-emerald-300 leading-snug mt-0.5">
                    {activeBubble.entry.expansion}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={closeBubble}
                aria-label="Close definition"
                className="p-1 -mr-1 -mt-0.5 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-1.5 text-xs text-slate-200 leading-relaxed">
              {activeBubble.entry.definition}
            </p>
          </div>,
          document.body
        )}
    </ClinicalGlossaryContext.Provider>
  );
};

interface GlossaryTextProps {
  text: string;
}

/**
 * Renders clinical prose while subtly underlining recognised medical jargon and
 * UK clinical acronyms so tapping any term pops up a plain-English bubble.
 */
export const GlossaryText: React.FC<GlossaryTextProps> = ({ text }) => {
  const glossary = useContext(ClinicalGlossaryContext);
  const instanceId = useId();
  const segments = useMemo(() => tokenizeGlossaryText(text), [text]);

  if (!glossary || segments.length === 0) {
    return <>{text}</>;
  }

  return (
    <>
      {segments.map((segment, idx) => {
        if (segment.type === 'text') {
          return <React.Fragment key={idx}>{segment.value}</React.Fragment>;
        }

        const triggerId = `${instanceId}-${idx}`;
        const isActive = glossary.activeTriggerId === triggerId;

        return (
          <button
            key={triggerId}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              glossary.toggleTerm(triggerId, segment.entry, e.currentTarget);
            }}
            aria-expanded={isActive}
            aria-label={`${segment.value}: tap for plain-English definition`}
            style={{
              font: 'inherit',
              color: 'inherit',
              letterSpacing: 'inherit',
              textTransform: 'inherit',
              textDecorationColor: isActive
                ? 'currentColor'
                : 'color-mix(in srgb, currentColor 45%, transparent)',
            }}
            className={`inline p-0 m-0 border-0 align-baseline underline underline-offset-[3px] rounded-sm cursor-pointer transition-colors ${
              isActive
                ? 'bg-emerald-500/20 decoration-solid decoration-slate-600'
                : 'bg-transparent decoration-dotted decoration-slate-400/75 hover:bg-emerald-500/10 hover:decoration-slate-600'
            }`}
          >
            {segment.value}
          </button>
        );
      })}
    </>
  );
};
