import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  X,
  Folder,
  FolderOpen,
  Stethoscope,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Loader2,
  AlertCircle,
  Link2,
} from 'lucide-react';
import {
  ASSESSMENT_CATEGORIES,
  COMMON_CALLOUT_CATEGORY,
  COMMON_CALLOUT_IDS,
  PREGENERATED_ASSESSMENTS,
} from '../data/pregeneratedAssessments';
import {
  fetchConditionAssessment,
  getAllCachedAiAssessments,
  getAllCachedAiConditions,
} from '../services/geminiClinicalService';
import { PREGENERATED_CONDITIONS } from '../data/pregeneratedConditions';
import { ClinicalAssessmentItem } from '../types/assessment';
import { ClinicalConditionItem } from '../types/condition';
import { AssessmentCard, getAssessmentCardDomId } from './AssessmentCard';
import { AiGeneratePreviewCard } from './AiGeneratePreviewCard';
import { trackEvent, scrubSearchTermForAnalytics } from '../services/analyticsService';
import { scrollElementBelowStickyHeader } from '../utils/scrollUtils';
import { buildDifferentialConditionLinks } from '../utils/differentialConditionMatcher';
import { useIsNarrowContainer } from '../hooks/useIsNarrowContainer';

interface AssessmentViewProps {
  onOpenAssessment?: () => void;
  onSelectCondition?: (condition: ClinicalConditionItem, assessmentTitle: string) => void;
  onGenerateCondition?: (conditionLabel: string, assessmentTitle: string) => void;
  isActive?: boolean;
  isSplitPane?: boolean;
  conditionCacheVersion?: number;
  isQuickCategoriesMinimized?: boolean;
  onSetQuickCategoriesMinimized?: (minimized: boolean | ((prev: boolean) => boolean)) => void;
  externalSearchRequest?: { query: string; trigger: number } | null;
  searchQuery?: string;
  onSearchQueryChange?: (nextQuery: string) => void;
  combinedSearchRevision?: number;
  isCombinedSearchActive?: boolean;
  onToggleCombinedSearch?: () => void;
  onMatchCountChange?: (count: number) => void;
  splitBrowseCollapseTrigger?: number;
  onBrowseItemSelected?: (itemTitle: string) => void;
}

function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[/&-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function searchAssessments(
  rawQuery: string,
  items: ClinicalAssessmentItem[]
): ClinicalAssessmentItem[] {
  const qRaw = rawQuery.trim().toLowerCase();
  const qNorm = normalizeSearchText(rawQuery);
  if (!qRaw) return [];

  const scored: Array<{ item: ClinicalAssessmentItem; score: number }> = [];

  for (const item of items) {
    const titleLower = item.title.toLowerCase();
    const titleNorm = normalizeSearchText(item.title);
    const categoryNorm = normalizeSearchText(item.category);

    let score = 0;

    if (titleLower === qRaw || titleNorm === qNorm) {
      score = 100;
    } else if (
      item.aliases.some(
        (alias) =>
          alias.toLowerCase() === qRaw || normalizeSearchText(alias) === qNorm
      )
    ) {
      score = 95;
    } else if (titleLower.startsWith(qRaw) || titleNorm.startsWith(qNorm)) {
      score = 85;
    } else if (
      item.aliases.some(
        (alias) =>
          alias.toLowerCase().startsWith(qRaw) ||
          normalizeSearchText(alias).startsWith(qNorm)
      )
    ) {
      score = 75;
    } else if (titleLower.includes(qRaw) || titleNorm.includes(qNorm)) {
      score = 65;
    } else if (
      item.aliases.some(
        (alias) =>
          alias.toLowerCase().includes(qRaw) ||
          normalizeSearchText(alias).includes(qNorm)
      )
    ) {
      score = 55;
    } else if (categoryNorm.includes(qNorm)) {
      score = 40;
    } else if (
      item.keyQuestions.some((line) => normalizeSearchText(line).includes(qNorm)) ||
      item.keyAssessments.some((line) => normalizeSearchText(line).includes(qNorm)) ||
      item.differentials.some((line) => normalizeSearchText(line).includes(qNorm)) ||
      item.redFlags.some((line) => normalizeSearchText(line).includes(qNorm)) ||
      item.whyQuestions.some((line) => normalizeSearchText(line).includes(qNorm)) ||
      item.whyAssessments.some((line) => normalizeSearchText(line).includes(qNorm)) ||
      item.whyRedFlags.some((line) => normalizeSearchText(line).includes(qNorm)) ||
      item.whyDifferentials.some((line) => normalizeSearchText(line).includes(qNorm))
    ) {
      score = 25;
    }

    if (score > 0) {
      scored.push({ item, score });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  return scored.map((entry) => entry.item);
}

export const AssessmentView: React.FC<AssessmentViewProps> = ({
  onOpenAssessment,
  onSelectCondition,
  onGenerateCondition,
  isActive,
  isSplitPane = false,
  conditionCacheVersion = 0,
  isQuickCategoriesMinimized,
  onSetQuickCategoriesMinimized,
  externalSearchRequest,
  searchQuery,
  onSearchQueryChange,
  combinedSearchRevision,
  isCombinedSearchActive = false,
  onToggleCombinedSearch,
  onMatchCountChange,
  splitBrowseCollapseTrigger,
  onBrowseItemSelected,
}) => {
  const [internalQuery, setInternalQuery] = useState('');
  const query = searchQuery ?? internalQuery;
  const setQuery = onSearchQueryChange ?? setInternalQuery;
  const [activeCategory, setActiveCategory] = useState<string | null>(COMMON_CALLOUT_CATEGORY);
  const [isCategoryDrawerMinimized, setIsCategoryDrawerMinimized] = useState(false);
  const [selectedAssessmentId, setSelectedAssessmentId] = useState<string | null>(null);
  const [internalQuickCategoriesMinimized, setInternalQuickCategoriesMinimized] = useState<boolean>(
    () => {
      if (typeof window === 'undefined') return false;
      return window.innerWidth < 768;
    }
  );
  const quickCategoriesMinimized =
    isQuickCategoriesMinimized ?? internalQuickCategoriesMinimized;
  const setQuickCategoriesMinimized =
    onSetQuickCategoriesMinimized ?? setInternalQuickCategoriesMinimized;
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [aiAssessments, setAiAssessments] = useState<ClinicalAssessmentItem[]>(() =>
    getAllCachedAiAssessments()
  );
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const searchSectionRef = useRef<HTMLElement | null>(null);
  const pendingScrollRef = useRef(false);
  const settleTimerRef = useRef<number | null>(null);
  const pendingCardScrollIdRef = useRef<string | null>(null);
  const [cardScrollTrigger, setCardScrollTrigger] = useState(0);
  const lastTrackedNoMatchRef = useRef('');
  const lastTrackedSingleMatchIdRef = useRef<string | null>(null);
  const isNarrowSplitPane = useIsNarrowContainer(searchSectionRef, 620, isSplitPane);

  useEffect(() => {
    return () => {
      if (settleTimerRef.current !== null && typeof window !== 'undefined') {
        window.clearTimeout(settleTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!pendingScrollRef.current) return;
    pendingScrollRef.current = false;

    const frameId = requestAnimationFrame(() => {
      scrollElementBelowStickyHeader(searchSectionRef.current, 8, 'smooth');
      if (typeof window !== 'undefined') {
        if (settleTimerRef.current !== null) {
          window.clearTimeout(settleTimerRef.current);
        }
        settleTimerRef.current = window.setTimeout(() => {
          settleTimerRef.current = null;
          scrollElementBelowStickyHeader(searchSectionRef.current, 8, 'auto', 10);
        }, 220);
      }
    });
    return () => cancelAnimationFrame(frameId);
  }, [query, activeCategory, quickCategoriesMinimized]);

  useEffect(() => {
    const targetAssessmentId = pendingCardScrollIdRef.current;
    if (!targetAssessmentId || isAiLoading) return;

    const frameId = requestAnimationFrame(() => {
      const targetEl = document.getElementById(getAssessmentCardDomId(targetAssessmentId));
      if (targetEl) {
        pendingCardScrollIdRef.current = null;
        scrollElementBelowStickyHeader(targetEl, 12, 'smooth', 0);
      }
    });

    return () => cancelAnimationFrame(frameId);
  }, [selectedAssessmentId, expandedIds, isAiLoading, cardScrollTrigger]);

  const allAssessments = useMemo(() => {
    const mergedMap = new Map<string, ClinicalAssessmentItem>();
    for (const item of PREGENERATED_ASSESSMENTS) {
      mergedMap.set(item.id, item);
    }
    for (const item of aiAssessments) {
      if (!mergedMap.has(item.id)) {
        mergedMap.set(item.id, item);
      }
    }
    return Array.from(mergedMap.values());
  }, [aiAssessments]);

  const availableConditions = useMemo(() => {
    const mergedMap = new Map<string, ClinicalConditionItem>();
    for (const item of PREGENERATED_CONDITIONS) {
      mergedMap.set(item.id, item);
    }
    for (const item of getAllCachedAiConditions()) {
      if (!mergedMap.has(item.id)) {
        mergedMap.set(item.id, item);
      }
    }
    return Array.from(mergedMap.values());
  }, [isActive, conditionCacheVersion]);

  const lastHandledExternalTriggerRef = useRef<number>(0);
  const handleLookupWithAiRef = useRef<((rawCondition: string) => Promise<void>) | null>(null);

  useEffect(() => {
    if (
      !externalSearchRequest ||
      externalSearchRequest.trigger === lastHandledExternalTriggerRef.current
    ) {
      return;
    }
    lastHandledExternalTriggerRef.current = externalSearchRequest.trigger;
    const nextQuery = externalSearchRequest.query.trim();
    setActiveCategory(null);
    setIsCategoryDrawerMinimized(false);
    setSelectedAssessmentId(null);
    setAiError(null);
    setQuickCategoriesMinimized(true);

    const matches = searchAssessments(nextQuery, allAssessments);
    if (matches.length === 0 && nextQuery.length >= 2) {
      setExpandedIds({});
      pendingScrollRef.current = true;
      setQuery(nextQuery);
      void handleLookupWithAiRef.current?.(nextQuery);
      return;
    }

    if (matches.length > 1 && matches[0]) {
      setExpandedIds({ [matches[0].id]: true });
    } else {
      setExpandedIds({});
    }

    pendingScrollRef.current = true;
    setQuery(nextQuery);
  }, [externalSearchRequest, allAssessments, setQuickCategoriesMinimized]);

  const assessmentsByCategory = useMemo(() => {
    const map: Record<string, ClinicalAssessmentItem[]> = {};
    for (const category of ASSESSMENT_CATEGORIES) {
      map[category] = [];
    }
    map[COMMON_CALLOUT_CATEGORY] = COMMON_CALLOUT_IDS.map((id) =>
      allAssessments.find((item) => item.id === id)
    ).filter((item): item is ClinicalAssessmentItem => Boolean(item));

    for (const item of allAssessments) {
      if (item.category === COMMON_CALLOUT_CATEGORY) continue;
      if (!map[item.category]) {
        map[item.category] = [];
      }
      map[item.category].push(item);
    }
    return map;
  }, [allAssessments]);

  const activeCategoryItems = activeCategory ? assessmentsByCategory[activeCategory] ?? [] : [];

  const searchResults = useMemo(
    () => searchAssessments(query, allAssessments),
    [query, allAssessments]
  );

  useEffect(() => {
    onMatchCountChange?.(selectedAssessmentId ? 1 : searchResults.length);
  }, [searchResults.length, selectedAssessmentId, onMatchCountChange]);

  const lastCombinedRevisionRef = useRef<number>(combinedSearchRevision ?? 0);
  const prevCombinedWasEmptyRef = useRef<boolean>(true);

  useEffect(() => {
    if (
      combinedSearchRevision === undefined ||
      combinedSearchRevision === lastCombinedRevisionRef.current
    ) {
      return;
    }
    lastCombinedRevisionRef.current = combinedSearchRevision;
    if (query !== '') {
      setActiveCategory(null);
      setIsCategoryDrawerMinimized(false);
      setSelectedAssessmentId(null);
      if (prevCombinedWasEmptyRef.current || selectedAssessmentId !== null) {
        setExpandedIds({});
      }
      prevCombinedWasEmptyRef.current = false;
      setQuickCategoriesMinimized(true);
    } else {
      prevCombinedWasEmptyRef.current = true;
      setSelectedAssessmentId(null);
    }
    setAiError(null);
  }, [combinedSearchRevision, query, selectedAssessmentId, setQuickCategoriesMinimized]);

  const lastBrowseCollapseRef = useRef<number>(splitBrowseCollapseTrigger ?? 0);

  useEffect(() => {
    if (
      splitBrowseCollapseTrigger === undefined ||
      splitBrowseCollapseTrigger === lastBrowseCollapseRef.current
    ) {
      return;
    }
    lastBrowseCollapseRef.current = splitBrowseCollapseTrigger;
    setIsCategoryDrawerMinimized(true);
  }, [splitBrowseCollapseTrigger]);

  const selectedAssessment = useMemo(
    () =>
      selectedAssessmentId
        ? allAssessments.find((item) => item.id === selectedAssessmentId) ?? null
        : null,
    [selectedAssessmentId, allAssessments]
  );

  const handleToggleCard = (assessment: ClinicalAssessmentItem) => {
    const isCurrentlyExpanded =
      Boolean(expandedIds[assessment.id]) ||
      (query.trim() !== '' && searchResults.length === 1);
    if (!isCurrentlyExpanded) {
      if (isSplitPane) {
        setSelectedAssessmentId(assessment.id);
        setActiveCategory((prev) =>
          prev && assessmentsByCategory[prev]?.some((item) => item.id === assessment.id)
            ? prev
            : assessment.category
        );
        setIsCategoryDrawerMinimized(true);
      }
      pendingCardScrollIdRef.current = assessment.id;
      setCardScrollTrigger((prev) => prev + 1);
      trackEvent('assessment_viewed', {
        condition_title: assessment.title,
        category: assessment.category,
        is_ai_generated: assessment.id.startsWith('ai-'),
        source: 'search',
      });
    }

    setExpandedIds((prev) => {
      const nextExpanded = !prev[assessment.id];
      if (nextExpanded) {
        onOpenAssessment?.();
      }
      return {
        ...prev,
        [assessment.id]: nextExpanded,
      };
    });
  };

  const handleSelectCategory = (category: string | null) => {
    if (category === null) {
      setActiveCategory(null);
      setIsCategoryDrawerMinimized(false);
      return;
    }

    setQuery('');

    if (activeCategory === category) {
      if (isCategoryDrawerMinimized) {
        setIsCategoryDrawerMinimized(false);
      } else {
        setActiveCategory(null);
        setIsCategoryDrawerMinimized(false);
      }
    } else {
      trackEvent('assessment_category_selected', { category });
      setActiveCategory(category);
      setIsCategoryDrawerMinimized(false);
      setSelectedAssessmentId(null);
    }
  };

  const handleSelectAssessmentFromList = (assessment: ClinicalAssessmentItem) => {
    setQuery('');
    setAiError(null);
    setSelectedAssessmentId(assessment.id);
    setActiveCategory((prev) =>
      prev && assessmentsByCategory[prev]?.some((item) => item.id === assessment.id)
        ? prev
        : assessment.category
    );
    setIsCategoryDrawerMinimized(true);
    setExpandedIds((prev) => ({
      ...prev,
      [assessment.id]: true,
    }));
    if (isSplitPane && onBrowseItemSelected) {
      onBrowseItemSelected(assessment.title);
    } else {
      pendingCardScrollIdRef.current = assessment.id;
      setCardScrollTrigger((prev) => prev + 1);
    }
    trackEvent('assessment_viewed', {
      condition_title: assessment.title,
      category: assessment.category,
      is_ai_generated: assessment.id.startsWith('ai-'),
      source: 'category_drawer',
    });
    onOpenAssessment?.();
  };

  const handleResetAll = () => {
    setQuery('');
    setAiError(null);
    setSelectedAssessmentId(null);
    setActiveCategory((prev) => prev ?? COMMON_CALLOUT_CATEGORY);
    setIsCategoryDrawerMinimized(false);
  };

  const handleLookupWithAi = async (rawCondition: string) => {
    const trimmed = rawCondition.trim();
    if (trimmed.length < 2 || isAiLoading) return;

    onOpenAssessment?.();
    setIsAiLoading(true);
    setAiError(null);

    try {
      const generated = await fetchConditionAssessment(trimmed);
      setAiAssessments((prev) => {
        const cached = getAllCachedAiAssessments();
        const combined = new Map<string, ClinicalAssessmentItem>();
        for (const item of prev) combined.set(item.id, item);
        for (const item of cached) combined.set(item.id, item);
        if (generated.id.startsWith('ai-')) {
          combined.set(generated.id, generated);
        }
        return Array.from(combined.values());
      });
      setQuery('');
      setSelectedAssessmentId(generated.id);
      setActiveCategory(generated.category);
      setIsCategoryDrawerMinimized(true);
      setExpandedIds((prev) => ({
        ...prev,
        [generated.id]: true,
      }));
      pendingCardScrollIdRef.current = generated.id;
      setCardScrollTrigger((prev) => prev + 1);
      const scrubbed = scrubSearchTermForAnalytics(trimmed);
      trackEvent('assessment_ai_generated', {
        search_term: scrubbed.term,
        query_redacted: scrubbed.redacted,
        resolved_title: generated.title,
        category: generated.category,
      });
      trackEvent('assessment_viewed', {
        condition_title: generated.title,
        category: generated.category,
        is_ai_generated: true,
        source: 'ai_generated',
      });
    } catch (err) {
      setAiError(
        err instanceof Error ? err.message : 'Unable to generate assessment checklist.'
      );
    } finally {
      setIsAiLoading(false);
    }
  };
  handleLookupWithAiRef.current = handleLookupWithAi;

  const trimmedQuery = query.trim();
  const hasSearchQuery = trimmedQuery !== '';
  const hasSingleSearchMatch = hasSearchQuery && searchResults.length === 1;
  const hasExactTitleMatch =
    hasSearchQuery &&
    searchResults.some((item) => item.title.toLowerCase() === trimmedQuery.toLowerCase());
  const showEnterGenerateHint =
    trimmedQuery.length >= 2 && searchResults.length === 0 && !isAiLoading;

  useEffect(() => {
    if (hasSingleSearchMatch && searchResults[0]) {
      onOpenAssessment?.();
      const match = searchResults[0];
      if (isSplitPane) {
        setSelectedAssessmentId(match.id);
        setActiveCategory((prev) =>
          prev && assessmentsByCategory[prev]?.some((item) => item.id === match.id)
            ? prev
            : match.category
        );
        setIsCategoryDrawerMinimized(true);
      }
      if (lastTrackedSingleMatchIdRef.current !== match.id) {
        lastTrackedSingleMatchIdRef.current = match.id;
        trackEvent('assessment_viewed', {
          condition_title: match.title,
          category: match.category,
          is_ai_generated: match.id.startsWith('ai-'),
          source: 'search',
        });
      }
    } else {
      lastTrackedSingleMatchIdRef.current = null;
    }
  }, [hasSingleSearchMatch, searchResults, onOpenAssessment, isSplitPane, assessmentsByCategory]);

  useEffect(() => {
    if (trimmedQuery.length < 3 || isAiLoading || searchResults.length > 0) {
      return;
    }
    const normalized = trimmedQuery.toLowerCase();
    if (lastTrackedNoMatchRef.current === normalized) {
      return;
    }

    const timer = window.setTimeout(() => {
      lastTrackedNoMatchRef.current = normalized;
      const scrubbed = scrubSearchTermForAnalytics(trimmedQuery);
      trackEvent('assessment_search_no_match', {
        search_term: scrubbed.term,
        query_redacted: scrubbed.redacted,
      });
    }, 1200);

    return () => window.clearTimeout(timer);
  }, [trimmedQuery, isAiLoading, searchResults.length]);

  return (
    <div
      className={`space-y-3 sm:space-y-4 ${
        !isSplitPane && (query !== '' || selectedAssessmentId !== null)
          ? 'min-h-[calc(100vh+22rem)] lg:min-h-0'
          : ''
      }`}
    >
      {/* Gemini Assessment Error Alert */}
      {aiError && (
        <div
          role="alert"
          className="flex items-start justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 shadow-sm"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">Gemini AI Lookup Error</p>
              <p className="mt-0.5 text-amber-900">{aiError}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setAiError(null)}
            aria-label="Dismiss AI lookup error"
            className="p-1 rounded-lg text-amber-600 hover:bg-amber-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Search Bar & Collapsible Quick Categories Panel */}
      <section
        ref={searchSectionRef}
        aria-label="Clinical assessment search and Quick Categories"
        className="bg-white rounded-2xl shadow-sm border border-slate-200 border-t-4 border-t-ambulance-green p-3 sm:p-5 space-y-2.5 sm:space-y-3.5"
      >
        {/* Section Identity Strip */}
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <div className="inline-flex items-center gap-2 min-w-0">
            <span className="p-1 rounded-lg bg-emerald-50 border border-emerald-200 text-ambulance-green shrink-0">
              <Stethoscope className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-ambulance-green">
              999 Clinical Assessments
            </span>
          </div>
          {isSplitPane && onToggleCombinedSearch ? (
            <button
              type="button"
              onClick={onToggleCombinedSearch}
              aria-pressed={isCombinedSearchActive}
              title={
                isCombinedSearchActive
                  ? 'Separate Assessments and Conditions search bars'
                  : 'Combine Assessments and Conditions search bars'
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer active:scale-[0.98] ${
                isCombinedSearchActive
                  ? 'bg-teal-50 hover:bg-slate-100 text-teal-800 hover:text-slate-800 border-teal-300 shadow-2xs'
                  : 'bg-gradient-to-r from-ambulance-green via-teal-600 to-nhs-blue hover:brightness-105 text-white border-transparent shadow-sm hover:shadow-md ring-2 ring-teal-500/15'
              }`}
            >
              <Link2
                className={`w-3.5 h-3.5 shrink-0 ${
                  isCombinedSearchActive ? 'text-teal-700' : 'text-white'
                }`}
                aria-hidden="true"
              />
              <span>{isCombinedSearchActive ? 'Synced Search' : 'Combine Search'}</span>
            </button>
          ) : (
            <span className="text-[11px] sm:text-xs font-medium text-slate-500">
              On-scene questions, checks, red flags &amp; differentials
            </span>
          )}
        </div>

        {/* 1. Search Input */}
        <div
          aria-hidden={isCombinedSearchActive}
          className={`medspeak-collapse-grid ${
            isCombinedSearchActive
              ? 'medspeak-collapse-closed-left !mt-0'
              : 'medspeak-collapse-open'
          }`}
        >
          <div className="medspeak-collapse-inner">
            <div className="p-0.5">
              <div className="relative">
            {isAiLoading ? (
              <Loader2
                className="w-5 h-5 text-ambulance-green animate-spin absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
            ) : (
              <Search
                className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
            )}
            <input
              id="medspeak-assessment-search"
              type="search"
              tabIndex={isCombinedSearchActive ? -1 : 0}
              value={query}
              onChange={(e) => {
                const nextQuery = e.target.value;
                if (nextQuery !== '') {
                  setActiveCategory(null);
                  setIsCategoryDrawerMinimized(false);
                  setSelectedAssessmentId(null);
                  if (query === '' || selectedAssessmentId !== null) {
                    setExpandedIds({});
                  }
                  setQuickCategoriesMinimized(true);
                  pendingScrollRef.current = true;
                } else {
                  setSelectedAssessmentId(null);
                }
                setQuery(nextQuery);
                if (aiError) setAiError(null);
              }}
              onKeyDown={(e) => {
                if (
                  e.key === 'Enter' &&
                  trimmedQuery.length >= 2 &&
                  searchResults.length === 0 &&
                  !isAiLoading
                ) {
                  e.preventDefault();
                  void handleLookupWithAi(trimmedQuery);
                }
              }}
              placeholder="Search any 999 call-out, symptom, or presentation (e.g. Chest Pain, SOB, Sepsis)..."
              aria-label="Search any 999 call-out, symptom, or presenting complaint"
              className={`w-full pl-11 ${
                showEnterGenerateHint ? 'pr-32 sm:pr-36' : 'pr-10'
              } py-3 rounded-xl border border-slate-300 bg-slate-50/60 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-ambulance-green/30 focus:border-ambulance-green focus:bg-white transition-all`}
            />
            {showEnterGenerateHint && (
              <button
                type="button"
                tabIndex={isCombinedSearchActive ? -1 : 0}
                onClick={() => void handleLookupWithAi(trimmedQuery)}
                aria-label={`Generate assessment checklist for ${trimmedQuery} with Gemini AI`}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-ambulance-green text-ambulance-green hover:text-white border border-emerald-200 hover:border-ambulance-green text-xs font-bold absolute right-10 top-1/2 -translate-y-1/2 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>Generate</span>
                <kbd className="hidden sm:inline text-[10px] font-mono opacity-80">↵</kbd>
              </button>
            )}
            {query && (
              <button
                type="button"
                tabIndex={isCombinedSearchActive ? -1 : 0}
                onClick={() => {
                  setQuery('');
                  setAiError(null);
                }}
                aria-label="Clear assessment search"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/70 absolute right-2.5 top-1/2 -translate-y-1/2 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
              </div>
            </div>
          </div>
        </div>

        {/* 2. Quick Categories (Collapsible Header + Pills, minimised on mobile by default) */}
        <div
          id="medspeak-assessment-categories"
          className={isCombinedSearchActive ? 'pt-0.5' : 'pt-2.5 border-t border-slate-100'}
        >
          <div
            onClick={() => {
              const nextMinimized = !quickCategoriesMinimized;
              setQuickCategoriesMinimized(nextMinimized);
              trackEvent('quick_categories_toggled', {
                section: 'assessments',
                state: nextMinimized ? 'minimized' : 'opened',
              });
            }}
            role="button"
            tabIndex={0}
            aria-expanded={!quickCategoriesMinimized}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const nextMinimized = !quickCategoriesMinimized;
                setQuickCategoriesMinimized(nextMinimized);
                trackEvent('quick_categories_toggled', {
                  section: 'assessments',
                  state: nextMinimized ? 'minimized' : 'opened',
                });
              }
            }}
            className={`flex items-center justify-between gap-2 cursor-pointer select-none rounded-xl border transition-all active:scale-[0.99] ${
              quickCategoriesMinimized
                ? 'px-3 py-2 bg-emerald-50/90 hover:bg-emerald-100/80 border-emerald-200 shadow-2xs'
                : 'mb-2.5 px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100/80 border-slate-200/80'
            }`}
          >
            <span className="inline-flex items-center gap-2 min-w-0">
              <span className="p-1 rounded-lg bg-white border border-emerald-200 text-ambulance-green shrink-0">
                <Folder className="w-4 h-4" aria-hidden="true" />
              </span>
              <span
                className={`text-xs sm:text-sm font-bold tracking-tight ${
                  quickCategoriesMinimized ? 'text-emerald-950' : 'text-slate-700'
                }`}
              >
                Browse Assessments
              </span>
              {quickCategoriesMinimized && (
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-white border border-emerald-200 text-emerald-800 shrink-0">
                  {ASSESSMENT_CATEGORIES.length} categories
                </span>
              )}
            </span>

            <div className="flex items-center gap-2 shrink-0">
              {activeCategory && !quickCategoriesMinimized && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectCategory(null);
                  }}
                  className="text-xs font-semibold text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  Close Category
                </button>
              )}
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors ${
                  quickCategoriesMinimized
                    ? 'bg-ambulance-green text-white border-ambulance-green shadow-2xs'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                <span>{quickCategoriesMinimized ? 'Open' : 'Minimise'}</span>
                {quickCategoriesMinimized ? (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </span>
            </div>
          </div>

          {!quickCategoriesMinimized && (
            <div
              role="tablist"
              aria-label="Clinical assessment categories"
              className="flex flex-wrap items-center gap-1.5 sm:gap-2"
            >
              {ASSESSMENT_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                const count = assessmentsByCategory[category]?.length ?? 0;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectCategory(category)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold shrink-0 transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-ambulance-green text-white border-ambulance-green shadow-md ring-2 ring-ambulance-green/25'
                        : 'bg-slate-100/90 text-slate-700 border-slate-200/90 hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-950'
                    }`}
                  >
                    {isSelected ? (
                      <FolderOpen
                        className="w-3.5 h-3.5 shrink-0 text-nhs-warmYellow"
                        aria-hidden="true"
                      />
                    ) : (
                      <Folder className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                    )}
                    <span>{category}</span>
                    <span
                      className={`px-1.5 py-0.2 rounded-full text-[10px] sm:text-[11px] font-bold ${
                        isSelected
                          ? 'bg-black/25 text-white'
                          : 'bg-white text-slate-600 border border-slate-200/80'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 3. Opened Category Call-Out Drawer */}
        {activeCategory && activeCategoryItems.length > 0 && (
          <div
            role="tabpanel"
            aria-label={`${activeCategory} call-outs`}
            className="rounded-xl border border-l-4 overflow-hidden border-emerald-200 bg-emerald-50/50 border-l-ambulance-green"
          >
            {isCategoryDrawerMinimized ? (
              <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-emerald-50/90">
                <div className="flex flex-wrap items-center gap-1.5 min-w-0 text-xs sm:text-sm">
                  <FolderOpen
                    className="w-4 h-4 shrink-0 text-ambulance-green"
                    aria-hidden="true"
                  />
                  <span className="font-bold truncate text-emerald-950">{activeCategory}</span>
                  {selectedAssessment && (
                    <>
                      <ChevronRight
                        className="w-3.5 h-3.5 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-ambulance-green text-white font-semibold text-xs shadow-sm">
                        <Stethoscope
                          className="w-3 h-3 shrink-0 text-nhs-warmYellow"
                          aria-hidden="true"
                        />
                        {selectedAssessment.title}
                      </span>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setIsCategoryDrawerMinimized(false)}
                  className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-emerald-300 text-ambulance-green hover:bg-emerald-100/50 text-xs font-semibold active:scale-[0.98] transition-all shadow-sm cursor-pointer"
                >
                  <span>Show all {activeCategoryItems.length}</span>
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2.5 border-b bg-emerald-100/70 border-emerald-200/80">
                  <div className="flex items-center gap-2 min-w-0">
                    <FolderOpen
                      className="w-4 h-4 shrink-0 text-ambulance-green"
                      aria-hidden="true"
                    />
                    <h3 className="text-xs sm:text-sm font-bold truncate text-emerald-950">
                      {activeCategory} ({activeCategoryItems.length})
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsCategoryDrawerMinimized(true)}
                    className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg bg-white/80 hover:bg-white border border-emerald-300/80 text-ambulance-green text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>Minimise</span>
                    <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div
                  className={`p-2 sm:p-3.5 grid gap-1.5 sm:gap-2 max-h-[116px] sm:max-h-none overflow-y-auto ${
                    isSplitPane
                      ? isNarrowSplitPane
                        ? 'grid-cols-2'
                        : 'grid-cols-3'
                      : 'grid-cols-2 md:grid-cols-3'
                  }`}
                >
                  {activeCategoryItems.map((item) => {
                    const isActiveItem = selectedAssessmentId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectAssessmentFromList(item)}
                        className={`group min-w-0 flex items-center justify-between gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3 sm:py-2.5 rounded-lg text-left text-xs sm:text-sm transition-all cursor-pointer border ${
                          isActiveItem
                            ? 'bg-ambulance-green text-white border-ambulance-green font-semibold shadow-sm'
                            : 'bg-white border-emerald-200/90 text-slate-800 font-medium shadow-2xs hover:border-ambulance-green hover:shadow-sm'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 min-w-0">
                          <Stethoscope
                            className={`w-3.5 h-3.5 shrink-0 ${
                              isActiveItem
                                ? 'text-nhs-warmYellow'
                                : 'text-emerald-600/70 group-hover:text-ambulance-green'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="truncate">{item.title}</span>
                        </span>
                        <ChevronRight
                          className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                            isActiveItem
                              ? 'text-white translate-x-0.5'
                              : 'text-slate-300 group-hover:text-ambulance-green group-hover:translate-x-0.5'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Main Output Below Search Panel */}
      {isAiLoading || (hasSearchQuery && searchResults.length === 0) ? (
        <AiGeneratePreviewCard
          variant="assessment"
          query={trimmedQuery}
          isGenerating={isAiLoading}
          onGenerate={() => void handleLookupWithAi(trimmedQuery)}
          onClear={() => setQuery('')}
        />
      ) : hasSearchQuery ? (
        <section aria-label="Matching clinical assessments" className="space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-500 px-1">
            <span>
              Showing <strong className="text-slate-700">{searchResults.length}</strong>{' '}
              matching {searchResults.length === 1 ? 'assessment' : 'assessments'}
            </span>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-ambulance-green hover:underline font-semibold cursor-pointer"
            >
              Reset Search
            </button>
          </div>

          {searchResults.map((assessment) => (
            <AssessmentCard
              key={assessment.id}
              id={getAssessmentCardDomId(assessment.id)}
              assessment={assessment}
              isExpanded={Boolean(expandedIds[assessment.id]) || hasSingleSearchMatch}
              onToggle={handleToggleCard}
              differentialLinks={buildDifferentialConditionLinks(
                assessment.differentials,
                availableConditions
              )}
              onSelectCondition={onSelectCondition}
              onGenerateCondition={onGenerateCondition}
            />
          ))}

          {trimmedQuery.length >= 3 && !hasExactTitleMatch && (
            <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
              <span className="text-xs sm:text-sm text-slate-700 font-medium">
                Want a dedicated checklist specifically for{' '}
                <strong className="text-slate-900">&ldquo;{trimmedQuery}&rdquo;</strong>?
              </span>
              <button
                type="button"
                onClick={() => void handleLookupWithAi(trimmedQuery)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-ambulance-green hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold shadow-xs transition-all cursor-pointer active:scale-[0.98]"
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Generate with Gemini AI</span>
              </button>
            </div>
          )}
        </section>
      ) : selectedAssessment ? (
        <section aria-label={selectedAssessment.title} className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <button
              type="button"
              onClick={handleResetAll}
              className="inline-flex items-center gap-1 text-xs font-semibold text-ambulance-green hover:underline cursor-pointer"
            >
              <span>← Back to call-out list</span>
            </button>
          </div>

          <AssessmentCard
            id={getAssessmentCardDomId(selectedAssessment.id)}
            assessment={selectedAssessment}
            isExpanded={expandedIds[selectedAssessment.id] ?? true}
            onToggle={handleToggleCard}
            differentialLinks={buildDifferentialConditionLinks(
              selectedAssessment.differentials,
              availableConditions
            )}
            onSelectCondition={onSelectCondition}
            onGenerateCondition={onGenerateCondition}
          />
        </section>
      ) : null}
    </div>
  );
};
