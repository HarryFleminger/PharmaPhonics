import { useState, useEffect, useCallback, useRef } from 'react';
import {
  AlertCircle,
  X,
  Pill,
  Stethoscope,
  HeartPulse,
  Columns2,
} from 'lucide-react';
import {
  BnfMedicationItem,
  BrandProductGroup,
  GeminiClinicalDetails,
  GeminiToxicityDetails,
} from './types/medication';
import { ClinicalConditionItem } from './types/condition';
import { useDebounce } from './hooks/useDebounce';
import { searchMedicationsWithBrandHierarchy } from './services/openPrescribingService';
import {
  fetchBrandProductBreakdown,
  fetchMedicationClinicalDetails,
  fetchMedicationToxicityDetails,
  fetchServerHealthStatus,
  getCachedClinicalDetails,
  getCachedToxicityDetails,
} from './services/geminiClinicalService';
import {
  buildBrandGroupFromResolution,
  findExactBrandProduct,
  resolveConstituentToBnfItem,
} from './data/brandProducts';
import { useSpeechSynthesis } from './hooks/useSpeechSynthesis';
import { Header } from './components/Header';
import { SearchAndFilter } from './components/SearchAndFilter';
import {
  ToxCalculator,
  ToxCalculatorValues,
  computeToxDoseMetrics,
  detectPreferredToxUnit,
} from './components/ToxCalculator';
import {
  MedicationCard,
  MedicationCardSkeleton,
  getMedicationCardDomId,
} from './components/MedicationCard';
import { BrandProductGroupCard, getBrandGroupDomId } from './components/BrandProductGroupCard';
import { NoticeModal } from './components/NoticeModal';
import { WelcomePage } from './components/WelcomePage';
import { AssessmentView } from './components/AssessmentView';
import { ConditionView, ExternalConditionRequest } from './components/ConditionView';
import { HowToUseCard } from './components/HowToUseCard';
import { Footer } from './components/Footer';
import { FeedbackModal } from './components/FeedbackModal';
import { UpdatesModal } from './components/UpdatesModal';
import { ClinicalGlossaryProvider } from './components/ClinicalGlossary';
import { AiGeneratePreviewCard } from './components/AiGeneratePreviewCard';
import { SplitViewDivider, SplitSnapTarget } from './components/SplitViewDivider';
import { SplitCombinedSearchBar } from './components/SplitCombinedSearchBar';
import {
  CHANGELOG_SEEN_STORAGE_KEY,
  LATEST_CHANGELOG_VERSION,
} from './data/changelog';
import {
  trackEvent,
  trackPageView,
  scrubSearchTermForAnalytics,
} from './services/analyticsService';
import { scrollElementBelowStickyHeader } from './utils/scrollUtils';

export function App() {
  const [activeSection, setActiveSection] = useState<'medications' | 'assessments' | 'conditions'>(
    'assessments'
  );
  const [searchQuery, setSearchQuery] = useState('');
  // No category is pre-applied when the page opens; user clicks a category pill to open it
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [isCategoryMinimized, setIsCategoryMinimized] = useState(false);
  const [selectedCategoryDrug, setSelectedCategoryDrug] = useState<string | null>(null);

  // Search panel UI states (controlled from App so How to Use MedSpeak buttons can open/focus them)
  const [isUploaderOpen, setIsUploaderOpen] = useState(false);
  const [isQuickCategoriesMinimized, setIsQuickCategoriesMinimized] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768;
  });
  const [isAssessmentCategoriesMinimized, setIsAssessmentCategoriesMinimized] = useState<boolean>(true);
  const [isConditionCategoriesMinimized, setIsConditionCategoriesMinimized] = useState<boolean>(true);
  const [externalAssessmentSearch, setExternalAssessmentSearch] = useState<{
    query: string;
    trigger: number;
  } | null>(null);
  const [externalConditionRequest, setExternalConditionRequest] =
    useState<ExternalConditionRequest | null>(null);
  const [conditionCacheVersion, setConditionCacheVersion] = useState(0);

  // Widescreen (>= 1024px: horizontal iPad, laptop, PC) Split View & Resizable Divider state
  const [isWidescreen, setIsWidescreen] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(min-width: 1024px)').matches;
  });
  const [isSplitView, setIsSplitView] = useState(true);
  const [splitLeftPct, setSplitLeftPct] = useState(50);
  const [splitSnapTarget, setSplitSnapTarget] = useState<SplitSnapTarget>(null);
  const splitContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mql = window.matchMedia('(min-width: 1024px)');
    setIsWidescreen(mql.matches);
    const handleChange = (event: MediaQueryListEvent) => {
      setIsWidescreen(event.matches);
    };
    mql.addEventListener('change', handleChange);
    return () => mql.removeEventListener('change', handleChange);
  }, []);

  const isSplitActive = isWidescreen && isSplitView && activeSection !== 'medications';

  // Widescreen Combined Split Search state (links Assessments + Conditions search bars)
  const [assessmentSearchQuery, setAssessmentSearchQuery] = useState('');
  const [conditionSearchQuery, setConditionSearchQuery] = useState('');
  const [isCombinedSearch, setIsCombinedSearch] = useState(false);
  const [combinedSearchQuery, setCombinedSearchQuery] = useState('');
  const [assessmentSearchRevision, setAssessmentSearchRevision] = useState(0);
  const [conditionSearchRevision, setConditionSearchRevision] = useState(0);
  const [splitBrowseCollapseTrigger, setSplitBrowseCollapseTrigger] = useState(0);
  const [assessmentMatchCount, setAssessmentMatchCount] = useState(0);
  const [conditionMatchCount, setConditionMatchCount] = useState(0);

  const isCombinedSearchActive = isSplitActive && isCombinedSearch;

  // Toxicity Mode state & Tox Calculator inputs
  const [isToxicityMode, setIsToxicityMode] = useState(false);
  const [isToxCalculatorMinimized, setIsToxCalculatorMinimized] = useState(false);
  const [toxCalculatorValues, setToxCalculatorValues] = useState<ToxCalculatorValues>({
    dosePerPillMg: '',
    numberOfPills: '',
    patientWeightKg: '',
    unit: 'mg',
  });

  // On-demand Guide page & first-time warning modals state
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get('welcome') === '1';
    } catch {
      return false;
    }
  });

  const [hasSeenJrcalcWarning, setHasSeenJrcalcWarning] = useState(false);
  const [isJrcalcModalOpen, setIsJrcalcModalOpen] = useState(false);

  const [hasSeenToxicityWarning, setHasSeenToxicityWarning] = useState(false);
  const [isToxicityModalOpen, setIsToxicityModalOpen] = useState(false);

  const [hasSeenVoiceNotice, setHasSeenVoiceNotice] = useState(false);
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);
  const [pendingSpeech, setPendingSpeech] = useState<{ id: string; name: string } | null>(
    null
  );

  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [isUpdatesModalOpen, setIsUpdatesModalOpen] = useState(false);
  const [hasUnreadUpdates, setHasUnreadUpdates] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage?.getItem(CHANGELOG_SEEN_STORAGE_KEY) !== LATEST_CHANGELOG_VERSION;
    } catch {
      return true;
    }
  });

  const rawDebouncedQuery = useDebounce(searchQuery, 400);
  const [immediateSearchQuery, setImmediateSearchQuery] = useState<string | null>(null);
  const debouncedQuery =
    immediateSearchQuery !== null && immediateSearchQuery === searchQuery
      ? immediateSearchQuery
      : rawDebouncedQuery;

  const [resolvedQuery, setResolvedQuery] = useState('');

  const [brandGroups, setBrandGroups] = useState<BrandProductGroup[]>([]);
  const [results, setResults] = useState<BnfMedicationItem[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isAiBrandLookupLoading, setIsAiBrandLookupLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  // Track whether the search was triggered by clicking a Quick Category drug
  // so we can automatically expand and fetch Gemini details for the top matching card
  const autoExpandNextResultRef = useRef(false);
  const selectionSourceRef = useRef<
    'search' | 'quick_category' | 'prescription_upload' | 'brand_hierarchy'
  >('search');
  const pendingScrollTargetRef = useRef<{ query: string; brandGroupId?: string } | null>(null);
  const [scrollTriggerCount, setScrollTriggerCount] = useState(0);
  const hasTrackedAppOpenRef = useRef(false);
  const lastTrackedNoMatchDrugRef = useRef('');
  const lastTrackedToxCalcRef = useRef('');

  // Track which flashcards are selected/expanded
  const [selectedCardKeys, setSelectedCardKeys] = useState<Record<string, boolean>>({});

  // Standard Mode clinical details state
  const [clinicalDetailsByKey, setClinicalDetailsByKey] = useState<
    Record<string, GeminiClinicalDetails>
  >({});
  const [clinicalLoadingByKey, setClinicalLoadingByKey] = useState<Record<string, boolean>>({});
  const [clinicalErrorByKey, setClinicalErrorByKey] = useState<Record<string, string | null>>({});

  // Toxicity Mode overdose details state
  const [toxicityDetailsByKey, setToxicityDetailsByKey] = useState<
    Record<string, GeminiToxicityDetails>
  >({});
  const [toxicityLoadingByKey, setToxicityLoadingByKey] = useState<Record<string, boolean>>({});
  const [toxicityErrorByKey, setToxicityErrorByKey] = useState<Record<string, string | null>>({});

  // Server API key status (populated via GET /api/health without exposing keys to the browser)
  const [serverHealth, setServerHealth] = useState({
    geminiConfigured: true,
    ttsConfigured: true,
  });

  useEffect(() => {
    void fetchServerHealthStatus().then((status) => {
      setServerHealth(status);
    });
  }, []);

  useEffect(() => {
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (!themeColorMeta) return;
    themeColorMeta.setAttribute(
      'content',
      !isGuideOpen && activeSection === 'medications' && isToxicityMode ? '#be123c' : '#006747'
    );
  }, [activeSection, isToxicityMode, isGuideOpen]);

  useEffect(() => {
    if (hasTrackedAppOpenRef.current) return;
    hasTrackedAppOpenRef.current = true;
    const entryView = isGuideOpen ? 'guide' : 'assessments';
    trackEvent('app_opened', {
      entry_view: entryView,
      is_mobile: typeof window !== 'undefined' ? window.innerWidth < 768 : false,
    });
    trackPageView(isGuideOpen ? '/guide' : '/assessments');
  }, [isGuideOpen]);

  const {
    loadingId: audioLoadingId,
    speakingId,
    error: ttsError,
    clearError: clearTtsError,
    speak,
  } = useSpeechSynthesis();

  const getCardKey = (item: BnfMedicationItem) => `${item.id}::${item.name}`;

  const loadClinicalDetailsForMedication = useCallback(async (item: BnfMedicationItem) => {
    const cardKey = `${item.id}::${item.name}`;

    // If already stored in pre-generated bundle or persistent localStorage cache, resolve immediately
    const cached = getCachedClinicalDetails(item.name);
    if (cached) {
      setClinicalDetailsByKey((prev) => ({ ...prev, [cardKey]: cached }));
      setClinicalLoadingByKey((prev) => ({ ...prev, [cardKey]: false }));
      setClinicalErrorByKey((prev) => ({ ...prev, [cardKey]: null }));
      return;
    }

    setClinicalLoadingByKey((prev) => ({ ...prev, [cardKey]: true }));
    setClinicalErrorByKey((prev) => ({ ...prev, [cardKey]: null }));

    try {
      const details = await fetchMedicationClinicalDetails(item.name);
      setClinicalDetailsByKey((prev) => ({ ...prev, [cardKey]: details }));
      setClinicalLoadingByKey((prev) => ({ ...prev, [cardKey]: false }));
    } catch (error) {
      console.error(`Error loading clinical details for "${item.name}":`, error);
      const message =
        error instanceof Error ? error.message : 'Unable to generate clinical details.';
      setClinicalLoadingByKey((prev) => ({ ...prev, [cardKey]: false }));
      setClinicalErrorByKey((prev) => ({ ...prev, [cardKey]: message }));
    }
  }, []);

  const loadToxicityDetailsForMedication = useCallback(async (item: BnfMedicationItem) => {
    const cardKey = `${item.id}::${item.name}`;

    // If already stored in pre-generated bundle or persistent localStorage toxicity cache, resolve immediately
    const cached = getCachedToxicityDetails(item.name);
    if (cached) {
      const preferredUnit = detectPreferredToxUnit(item.name, cached.toxicThreshold);
      setToxCalculatorValues((prev) =>
        prev.unit === preferredUnit ? prev : { ...prev, unit: preferredUnit }
      );
      setToxicityDetailsByKey((prev) => ({ ...prev, [cardKey]: cached }));
      setToxicityLoadingByKey((prev) => ({ ...prev, [cardKey]: false }));
      setToxicityErrorByKey((prev) => ({ ...prev, [cardKey]: null }));
      return;
    }

    setToxicityLoadingByKey((prev) => ({ ...prev, [cardKey]: true }));
    setToxicityErrorByKey((prev) => ({ ...prev, [cardKey]: null }));

    try {
      const details = await fetchMedicationToxicityDetails(item.name);
      const preferredUnit = detectPreferredToxUnit(item.name, details.toxicThreshold);
      setToxCalculatorValues((prev) =>
        prev.unit === preferredUnit ? prev : { ...prev, unit: preferredUnit }
      );
      setToxicityDetailsByKey((prev) => ({ ...prev, [cardKey]: details }));
      setToxicityLoadingByKey((prev) => ({ ...prev, [cardKey]: false }));
    } catch (error) {
      console.error(`Error loading toxicity details for "${item.name}":`, error);
      const message =
        error instanceof Error ? error.message : 'Unable to generate overdose details.';
      setToxicityLoadingByKey((prev) => ({ ...prev, [cardKey]: false }));
      setToxicityErrorByKey((prev) => ({ ...prev, [cardKey]: message }));
    }
  }, []);

  // Triggers the first-time JRCALC+ / Clinical Disclaimer warning modal
  // only the first time a drug's clinical or overdose details are opened
  const triggerFirstTimeClinicalWarning = useCallback(() => {
    if (!hasSeenJrcalcWarning) {
      setHasSeenJrcalcWarning(true);
      setIsJrcalcModalOpen(true);
    }
  }, [hasSeenJrcalcWarning]);

  // Triggers the first-time Toxicity Mode disclaimer modal whenever
  // Toxicity Mode is entered or revealed from anywhere in the app
  const triggerFirstTimeToxicityWarning = useCallback((): boolean => {
    if (!hasSeenToxicityWarning) {
      setHasSeenToxicityWarning(true);
      setIsToxicityModalOpen(true);
      return true;
    }
    return false;
  }, [hasSeenToxicityWarning]);

  const handleSelectMedication = useCallback(
    (item: BnfMedicationItem) => {
      const cardKey = getCardKey(item);
      const willBeSelected = !selectedCardKeys[cardKey];

      setSelectedCardKeys((prev) => ({
        ...prev,
        [cardKey]: willBeSelected,
      }));

      if (willBeSelected) {
        triggerFirstTimeClinicalWarning();
        const isBrandConstituent = brandGroups.some((group) =>
          group.constituents.some((constituent) => getCardKey(constituent) === cardKey)
        );
        trackEvent('drug_viewed', {
          drug_name: item.name,
          bnf_id: item.id,
          source: isBrandConstituent ? 'brand_hierarchy' : 'search',
          mode: isToxicityMode ? 'toxicity' : 'standard',
        });

        const existingTox = toxicityDetailsByKey[cardKey] ?? getCachedToxicityDetails(item.name);
        const preferredUnit = detectPreferredToxUnit(item.name, existingTox?.toxicThreshold);
        setToxCalculatorValues((prev) =>
          prev.unit === preferredUnit ? prev : { ...prev, unit: preferredUnit }
        );

        if (isToxicityMode) {
          if (!toxicityDetailsByKey[cardKey] && !toxicityLoadingByKey[cardKey]) {
            void loadToxicityDetailsForMedication(item);
          }
        } else {
          if (!clinicalDetailsByKey[cardKey] && !clinicalLoadingByKey[cardKey]) {
            void loadClinicalDetailsForMedication(item);
          }
        }
      }
    },
    [
      selectedCardKeys,
      isToxicityMode,
      clinicalDetailsByKey,
      clinicalLoadingByKey,
      toxicityDetailsByKey,
      toxicityLoadingByKey,
      loadClinicalDetailsForMedication,
      loadToxicityDetailsForMedication,
      triggerFirstTimeClinicalWarning,
    ]
  );

  // Requirement 4 (State Logic):
  // If the user toggles Toxicity Mode on/off from a drug card, ensure that drug card is
  // expanded and automatically fetch the data for all selected drugs using the appropriate prompt.
  const handleToggleToxicityMode = useCallback(
    (clickedMedication?: BnfMedicationItem, sourceOverride?: 'card_button' | 'header_badge' | 'how_to_use') => {
      const nextToxMode = !isToxicityMode;
      setIsToxicityMode(nextToxMode);
      trackEvent('toxicity_mode_toggled', {
        enabled: nextToxMode,
        source: sourceOverride ?? (clickedMedication ? 'card_button' : 'header_badge'),
      });

      const openedToxWarning = nextToxMode ? triggerFirstTimeToxicityWarning() : false;

      const nextSelectedKeys = { ...selectedCardKeys };
      if (clickedMedication) {
        if (!openedToxWarning) {
          triggerFirstTimeClinicalWarning();
        }
        nextSelectedKeys[getCardKey(clickedMedication)] = true;
        setSelectedCardKeys(nextSelectedKeys);
      }

      const combinedItems = [...brandGroups.flatMap((g) => g.constituents), ...results];
      const seenToggleKeys = new Set<string>();

      combinedItems.forEach((item) => {
        const cardKey = getCardKey(item);
        if (seenToggleKeys.has(cardKey)) return;
        seenToggleKeys.add(cardKey);

        if (nextSelectedKeys[cardKey]) {
          const existingTox = toxicityDetailsByKey[cardKey] ?? getCachedToxicityDetails(item.name);
          if (existingTox) {
            const preferredUnit = detectPreferredToxUnit(item.name, existingTox.toxicThreshold);
            setToxCalculatorValues((prev) =>
              prev.unit === preferredUnit ? prev : { ...prev, unit: preferredUnit }
            );
          }
          if (nextToxMode) {
            if (!toxicityDetailsByKey[cardKey] && !toxicityLoadingByKey[cardKey]) {
              void loadToxicityDetailsForMedication(item);
            }
          } else {
            if (!clinicalDetailsByKey[cardKey] && !clinicalLoadingByKey[cardKey]) {
              void loadClinicalDetailsForMedication(item);
            }
          }
        }
      });
    },
    [
      isToxicityMode,
      brandGroups,
      results,
      selectedCardKeys,
      toxicityDetailsByKey,
      toxicityLoadingByKey,
      clinicalDetailsByKey,
      clinicalLoadingByKey,
      loadToxicityDetailsForMedication,
      loadClinicalDetailsForMedication,
      triggerFirstTimeClinicalWarning,
      triggerFirstTimeToxicityWarning,
    ]
  );

  const handleExpandAllConstituents = useCallback(
    (group: BrandProductGroup, expand: boolean) => {
      trackEvent('brand_expand_all_clicked', {
        brand_name: group.brandName,
        expanded: expand,
        constituent_count: group.constituents.length,
        mode: isToxicityMode ? 'toxicity' : 'standard',
      });
      if (expand) {
        triggerFirstTimeClinicalWarning();
      }

      setSelectedCardKeys((prev) => {
        const next = { ...prev };
        group.constituents.forEach((item) => {
          next[getCardKey(item)] = expand;
        });
        return next;
      });

      if (expand) {
        group.constituents.forEach((item) => {
          const cardKey = getCardKey(item);
          const existingTox = toxicityDetailsByKey[cardKey] ?? getCachedToxicityDetails(item.name);
          if (existingTox) {
            const preferredUnit = detectPreferredToxUnit(item.name, existingTox.toxicThreshold);
            setToxCalculatorValues((prev) =>
              prev.unit === preferredUnit ? prev : { ...prev, unit: preferredUnit }
            );
          }
          if (isToxicityMode) {
            if (!toxicityDetailsByKey[cardKey] && !toxicityLoadingByKey[cardKey]) {
              void loadToxicityDetailsForMedication(item);
            }
          } else {
            if (!clinicalDetailsByKey[cardKey] && !clinicalLoadingByKey[cardKey]) {
              void loadClinicalDetailsForMedication(item);
            }
          }
        });
      }
    },
    [
      triggerFirstTimeClinicalWarning,
      toxicityDetailsByKey,
      clinicalDetailsByKey,
      clinicalLoadingByKey,
      toxicityLoadingByKey,
      isToxicityMode,
      loadClinicalDetailsForMedication,
      loadToxicityDetailsForMedication,
    ]
  );

  // Clicking a category pill in the top row:
  // - If clicking a different category: open it expanded
  // - If clicking the same category while minimized: re-expand it
  // - If clicking the same category while already expanded: close it
  const handleSelectCategory = useCallback(
    (category: string | null) => {
      if (category === null) {
        setActiveCategory(null);
        setIsCategoryMinimized(false);
        setSelectedCategoryDrug(null);
        return;
      }

      if (activeCategory === category) {
        if (isCategoryMinimized) {
          setIsCategoryMinimized(false);
        } else {
          setActiveCategory(null);
          setIsCategoryMinimized(false);
        }
      } else {
        setActiveCategory(category);
        setIsCategoryMinimized(false);
      }
      setImmediateSearchQuery(null);
      setSearchQuery('');
      setSelectedCategoryDrug(null);
    },
    [activeCategory, isCategoryMinimized]
  );

  // Clicking the "Listen" voice button on a medication card:
  // - The first time a user clicks any voice button, show a pop-up explaining that
  //   all pronunciations are reasonable approximations, not inherently definitive/correct.
  const handleListenClick = useCallback(
    (id: string, name: string) => {
      if (!hasSeenVoiceNotice) {
        setHasSeenVoiceNotice(true);
        setPendingSpeech({ id, name });
        setIsVoiceModalOpen(true);
        return;
      }

      trackEvent('pronunciation_played', { drug_name: name, bnf_id: id });
      void speak(id, name);
    },
    [hasSeenVoiceNotice, speak]
  );

  const handleConfirmVoiceModal = useCallback(() => {
    setIsVoiceModalOpen(false);
    if (pendingSpeech) {
      trackEvent('pronunciation_played', {
        drug_name: pendingSpeech.name,
        bnf_id: pendingSpeech.id,
      });
      void speak(pendingSpeech.id, pendingSpeech.name);
      setPendingSpeech(null);
    }
  }, [pendingSpeech, speak]);

  const handleCloseVoiceModal = useCallback(() => {
    setIsVoiceModalOpen(false);
    setPendingSpeech(null);
  }, []);

  // Clicking a drug inside a category list or extracted prescription pill:
  // - Triggers the first-time JRCALC clinical disclaimer if not yet seen,
  //   records the selected drug, minimizes the category list, and opens the flashcard
  const handleSelectCategoryDrug = useCallback(
    (
      drugName: string,
      options?: {
        scrollToResults?: boolean;
        brandGroupId?: string;
        source?: 'quick_category' | 'prescription_upload';
      }
    ) => {
      triggerFirstTimeClinicalWarning();
      autoExpandNextResultRef.current = true;
      selectionSourceRef.current = options?.source ?? 'quick_category';
      setSelectedCategoryDrug(drugName);
      setIsCategoryMinimized(true);
      setImmediateSearchQuery(drugName);
      setSearchQuery(drugName);
      if (options?.scrollToResults) {
        pendingScrollTargetRef.current = {
          query: drugName.trim().toLowerCase(),
          brandGroupId: options.brandGroupId,
        };
        setScrollTriggerCount((prev) => prev + 1);
      }
    },
    [triggerFirstTimeClinicalWarning]
  );

  // Resolves an unlisted, misspelled, or colloquial medication query via Gemini AI
  // to the closest real UK BNF generic drug or genuine licensed brand/combination product
  // without inventing fictional parent brand names around the raw user input
  const handleLookupCustomDrugWithAi = useCallback(async () => {
    const raw = debouncedQuery.trim();
    if (!raw) return;

    const scrubbed = scrubSearchTermForAnalytics(raw);
    trackEvent('ai_drug_lookup_clicked', {
      search_term: scrubbed.term,
      query_redacted: scrubbed.redacted,
      mode: isToxicityMode ? 'toxicity' : 'standard',
    });

    triggerFirstTimeClinicalWarning();
    setIsAiBrandLookupLoading(true);
    setSearchError(null);

    try {
      const resolution = await fetchBrandProductBreakdown(raw);
      const isMultiOrAliasBrand =
        resolution.isBrandOrCombination &&
        resolution.constituents.length > 0 &&
        (resolution.constituents.length > 1 ||
          resolution.constituents[0].toLowerCase() !== resolution.productName.toLowerCase());

      if (isMultiOrAliasBrand) {
        const brandGroup =
          findExactBrandProduct(resolution.productName) ??
          buildBrandGroupFromResolution(
            resolution.productName,
            resolution.constituents,
            resolution.subtitle
          );
        setBrandGroups([brandGroup]);
        setResults([]);
        setResolvedQuery(raw.toLowerCase());
        setSelectedCardKeys((prev) => {
          const next = { ...prev };
          brandGroup.constituents.forEach((item) => {
            next[getCardKey(item)] = true;
          });
          return next;
        });

        brandGroup.constituents.forEach((item) => {
          if (isToxicityMode) {
            void loadToxicityDetailsForMedication(item);
          } else {
            void loadClinicalDetailsForMedication(item);
          }
        });
        return;
      }

      const resolvedDrugName = (
        resolution.constituents[0] ||
        resolution.productName ||
        raw.charAt(0).toUpperCase() + raw.slice(1)
      ).trim();
      const bnfCandidate = resolveConstituentToBnfItem(resolvedDrugName, 'LOOKUP', 0);
      const singleItem: BnfMedicationItem = bnfCandidate.id.startsWith('ING-')
        ? {
            id: 'CUSTOM-LOOKUP',
            name: resolvedDrugName,
            type: 'AI Direct Lookup',
          }
        : bnfCandidate;
      const cardKey = getCardKey(singleItem);

      setBrandGroups([]);
      setResults([singleItem]);
      setResolvedQuery(raw.toLowerCase());
      setSelectedCardKeys((prev) => ({ ...prev, [cardKey]: true }));

      if (isToxicityMode) {
        void loadToxicityDetailsForMedication(singleItem);
      } else {
        void loadClinicalDetailsForMedication(singleItem);
      }
    } catch (err) {
      setSearchError(
        err instanceof Error
          ? err.message
          : 'Unable to look up medication with Gemini AI. Please try again.'
      );
    } finally {
      setIsAiBrandLookupLoading(false);
    }
  }, [
    debouncedQuery,
    isToxicityMode,
    loadClinicalDetailsForMedication,
    loadToxicityDetailsForMedication,
    triggerFirstTimeClinicalWarning,
  ]);

  // Keep a ref to current isToxicityMode so the search effect always uses the latest mode
  const isToxicityModeRef = useRef(isToxicityMode);
  useEffect(() => {
    isToxicityModeRef.current = isToxicityMode;
  }, [isToxicityMode]);

  // Fetch live UK BNF records (and expand matching UK brands) after 400ms debounce when input length > 2
  useEffect(() => {
    const trimmed = debouncedQuery.trim();

    if (trimmed.length <= 2) {
      setBrandGroups([]);
      setResults([]);
      setResolvedQuery('');
      setIsSearching(false);
      setSearchError(null);
      return;
    }

    const abortController = new AbortController();
    setIsSearching(true);
    setResolvedQuery('');
    setSearchError(null);

    searchMedicationsWithBrandHierarchy(trimmed, abortController.signal)
      .then((outcome) => {
        if (!abortController.signal.aborted) {
          setBrandGroups(outcome.brandGroups);
          setResults(outcome.standaloneItems);
          setResolvedQuery(trimmed.toLowerCase());
          setIsSearching(false);

          outcome.brandGroups.forEach((group) => {
            trackEvent('brand_hierarchy_viewed', {
              brand_name: group.brandName,
              constituent_count: group.constituents.length,
              mode: isToxicityModeRef.current ? 'toxicity' : 'standard',
            });
          });

          // If the user clicked a drug from Quick Categories or Upload/Paste Med List,
          // automatically select the first matching card unless showing a multi-drug brand hierarchy
          if (autoExpandNextResultRef.current) {
            autoExpandNextResultRef.current = false;
            const shouldAutoExpandFirst =
              outcome.standaloneItems.length > 0 ||
              (outcome.brandGroups.length === 1 &&
                outcome.brandGroups[0].constituents.length === 1);
            const firstItem =
              outcome.standaloneItems[0] ?? outcome.brandGroups[0]?.constituents[0];
            if (shouldAutoExpandFirst && firstItem) {
              const firstKey = getCardKey(firstItem);
              setSelectedCardKeys((prev) => ({ ...prev, [firstKey]: true }));
              trackEvent('drug_viewed', {
                drug_name: firstItem.name,
                bnf_id: firstItem.id,
                source: selectionSourceRef.current,
                mode: isToxicityModeRef.current ? 'toxicity' : 'standard',
              });
              const existingTox = getCachedToxicityDetails(firstItem.name);
              const preferredUnit = detectPreferredToxUnit(
                firstItem.name,
                existingTox?.toxicThreshold
              );
              setToxCalculatorValues((prev) =>
                prev.unit === preferredUnit ? prev : { ...prev, unit: preferredUnit }
              );
              if (isToxicityModeRef.current) {
                void loadToxicityDetailsForMedication(firstItem);
              } else {
                void loadClinicalDetailsForMedication(firstItem);
              }
            }
          }
        }
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        if (!abortController.signal.aborted) {
          autoExpandNextResultRef.current = false;
          setSearchError(
            err instanceof Error
              ? err.message
              : 'Unable to fetch UK BNF medications from OpenPrescribing.'
          );
          setBrandGroups([]);
          setResults([]);
          setResolvedQuery(trimmed.toLowerCase());
          setIsSearching(false);
        }
      });

    return () => {
      abortController.abort();
    };
  }, [debouncedQuery, loadClinicalDetailsForMedication, loadToxicityDetailsForMedication]);

  useEffect(() => {
    const pending = pendingScrollTargetRef.current;
    if (!pending || isSearching || isAiBrandLookupLoading) return;
    if (debouncedQuery.trim().toLowerCase() !== pending.query) return;
    if (resolvedQuery !== pending.query) return;

    const frameId = requestAnimationFrame(() => {
      const targetEl =
        (pending.brandGroupId
          ? document.getElementById(getBrandGroupDomId(pending.brandGroupId))
          : null) ??
        (!pending.brandGroupId && results[0]
          ? document.getElementById(getMedicationCardDomId(results[0]))
          : null) ??
        (brandGroups[0] ? document.getElementById(getBrandGroupDomId(brandGroups[0].id)) : null) ??
        (results[0] ? document.getElementById(getMedicationCardDomId(results[0])) : null) ??
        document.getElementById('medspeak-results-section') ??
        document.getElementById('medspeak-no-match-card');

      if (targetEl) {
        pendingScrollTargetRef.current = null;
        scrollElementBelowStickyHeader(targetEl, 12, 'smooth', 0);
      }
    });

    return () => cancelAnimationFrame(frameId);
  }, [
    brandGroups,
    results,
    isSearching,
    isAiBrandLookupLoading,
    debouncedQuery,
    resolvedQuery,
    scrollTriggerCount,
  ]);

  const hasActiveQuery = debouncedQuery.trim().length > 2;
  const totalResultCount =
    brandGroups.reduce((sum, group) => sum + group.constituents.length, 0) + results.length;
  const canGenerateMedicationWithAi =
    !isSearching &&
    !isAiBrandLookupLoading &&
    hasActiveQuery &&
    totalResultCount === 0 &&
    searchQuery.trim().toLowerCase() === resolvedQuery;
  const toxCalculatedMetrics = computeToxDoseMetrics(toxCalculatorValues);

  useEffect(() => {
    const trimmed = debouncedQuery.trim();
    const normalized = trimmed.toLowerCase();
    if (
      !hasActiveQuery ||
      isSearching ||
      isAiBrandLookupLoading ||
      resolvedQuery !== normalized ||
      brandGroups.length > 0 ||
      results.length > 0
    ) {
      return;
    }
    if (lastTrackedNoMatchDrugRef.current === normalized) {
      return;
    }

    const timer = window.setTimeout(() => {
      lastTrackedNoMatchDrugRef.current = normalized;
      const scrubbed = scrubSearchTermForAnalytics(trimmed);
      trackEvent('drug_search_no_match', {
        search_term: scrubbed.term,
        query_redacted: scrubbed.redacted,
        mode: isToxicityMode ? 'toxicity' : 'standard',
      });
    }, 1200);

    return () => window.clearTimeout(timer);
  }, [
    debouncedQuery,
    hasActiveQuery,
    isSearching,
    isAiBrandLookupLoading,
    resolvedQuery,
    brandGroups.length,
    results.length,
    isToxicityMode,
  ]);

  useEffect(() => {
    if (!isToxicityMode || toxCalculatedMetrics.totalIngested === null) {
      return;
    }
    const calcSignature = `${toxCalculatedMetrics.unit}:${toxCalculatedMetrics.ingestedDosePerKg !== null}:${toxCalculatorValues.dosePerPillMg}:${toxCalculatorValues.numberOfPills}:${toxCalculatorValues.patientWeightKg}`;
    if (lastTrackedToxCalcRef.current === calcSignature) {
      return;
    }

    const timer = window.setTimeout(() => {
      lastTrackedToxCalcRef.current = calcSignature;
      trackEvent('tox_calculator_used', {
        unit: toxCalculatedMetrics.unit,
        has_weight: toxCalculatedMetrics.ingestedDosePerKg !== null,
      });
    }, 1500);

    return () => window.clearTimeout(timer);
  }, [
    isToxicityMode,
    toxCalculatedMetrics.totalIngested,
    toxCalculatedMetrics.unit,
    toxCalculatedMetrics.ingestedDosePerKg,
    toxCalculatorValues.dosePerPillMg,
    toxCalculatorValues.numberOfPills,
    toxCalculatorValues.patientWeightKg,
  ]);

  const getSectionVirtualPath = (
    section: 'medications' | 'assessments' | 'conditions'
  ) => {
    if (section === 'assessments') return '/assessments';
    if (section === 'conditions') return '/conditions';
    return '/medications';
  };

  const handleSwitchSection = useCallback(
    (nextSection: 'medications' | 'assessments' | 'conditions') => {
      if (activeSection !== nextSection) {
        setActiveSection(nextSection);
        trackEvent('section_switched', { section: nextSection });
        trackPageView(getSectionVirtualPath(nextSection));
      }
      if (nextSection === 'medications' && isToxicityMode) {
        triggerFirstTimeToxicityWarning();
      }
    },
    [activeSection, isToxicityMode, triggerFirstTimeToxicityWarning]
  );

  const handleSelectSoloSection = useCallback(
    (nextSection: 'medications' | 'assessments' | 'conditions') => {
      setSplitSnapTarget(null);
      setIsSplitView(false);
      handleSwitchSection(nextSection);
    },
    [handleSwitchSection]
  );

  const handleActivateSplitView = useCallback(() => {
    setSplitSnapTarget(null);
    setIsSplitView(true);
    if (activeSection === 'medications') {
      handleSwitchSection('assessments');
    } else if (!isSplitView) {
      trackEvent('section_switched', { section: activeSection });
    }
  }, [activeSection, isSplitView, handleSwitchSection]);

  const handleMaximizeSplitSide = useCallback(
    (target: 'assessments' | 'conditions') => {
      setSplitSnapTarget(null);
      setIsSplitView(false);
      setSplitLeftPct(50);
      handleSwitchSection(target);
    },
    [handleSwitchSection]
  );

  const handleToggleCombinedSearch = useCallback(() => {
    if (!isCombinedSearch) {
      const seedQuery =
        assessmentSearchQuery.trim() !== ''
          ? assessmentSearchQuery
          : conditionSearchQuery.trim() !== ''
          ? conditionSearchQuery
          : '';
      setIsCombinedSearch(true);
      setCombinedSearchQuery(seedQuery);
      setAssessmentSearchQuery(seedQuery);
      setConditionSearchQuery(seedQuery);
      if (seedQuery !== '') {
        setAssessmentSearchRevision((r) => r + 1);
        setConditionSearchRevision((r) => r + 1);
      }
    } else {
      setIsCombinedSearch(false);
    }
  }, [isCombinedSearch, assessmentSearchQuery, conditionSearchQuery]);

  const handleCombinedQueryChange = useCallback((nextQuery: string) => {
    setCombinedSearchQuery(nextQuery);
    setAssessmentSearchQuery(nextQuery);
    setConditionSearchQuery(nextQuery);
    setAssessmentSearchRevision((r) => r + 1);
    setConditionSearchRevision((r) => r + 1);
  }, []);

  const handleClearCombinedSearch = useCallback(() => {
    setCombinedSearchQuery('');
    setAssessmentSearchQuery('');
    setConditionSearchQuery('');
    setAssessmentSearchRevision((r) => r + 1);
    setConditionSearchRevision((r) => r + 1);
  }, []);

  const handleSplitBrowseSelect = useCallback(
    (itemTitle: string, source: 'assessments' | 'conditions') => {
      setIsAssessmentCategoriesMinimized(true);
      setIsConditionCategoriesMinimized(true);
      setSplitBrowseCollapseTrigger((n) => n + 1);

      if (isCombinedSearchActive) {
        const cleanQuery = itemTitle.replace(/\s*\([^)]*\)/g, '').trim() || itemTitle;
        setCombinedSearchQuery(cleanQuery);
        if (source === 'assessments') {
          setConditionSearchQuery(cleanQuery);
          setConditionSearchRevision((r) => r + 1);
        } else {
          setAssessmentSearchQuery(cleanQuery);
          setAssessmentSearchRevision((r) => r + 1);
        }
      }

      if (typeof window !== 'undefined') {
        requestAnimationFrame(() => {
          scrollElementBelowStickyHeader(splitContainerRef.current, 12, 'smooth', 0);
          window.setTimeout(() => {
            scrollElementBelowStickyHeader(splitContainerRef.current, 12, 'auto', 10);
          }, 220);
        });
      }
    },
    [isCombinedSearchActive]
  );

  const handleAssessmentQueryChange = useCallback(
    (nextQuery: string) => {
      setAssessmentSearchQuery(nextQuery);
      if (isCombinedSearchActive && nextQuery === '' && conditionSearchQuery === '') {
        setCombinedSearchQuery('');
      }
    },
    [isCombinedSearchActive, conditionSearchQuery]
  );

  const handleConditionQueryChange = useCallback(
    (nextQuery: string) => {
      setConditionSearchQuery(nextQuery);
      if (isCombinedSearchActive && nextQuery === '' && assessmentSearchQuery === '') {
        setCombinedSearchQuery('');
      }
    },
    [isCombinedSearchActive, assessmentSearchQuery]
  );

  const handleSelectConditionMedication = useCallback(
    (drugName: string, conditionTitle: string) => {
      trackEvent('condition_med_clicked', {
        condition_title: conditionTitle,
        drug_name: drugName,
      });
      if (activeSection !== 'medications') {
        setActiveSection('medications');
        trackEvent('section_switched', { section: 'medications' });
        trackPageView('/medications');
      }
      setActiveCategory(null);
      setIsCategoryMinimized(false);
      setIsUploaderOpen(false);
      setIsQuickCategoriesMinimized(true);
      handleSelectCategoryDrug(drugName, { scrollToResults: true });
    },
    [activeSection, handleSelectCategoryDrug]
  );

  const handleSearchConditionInAssessments = useCallback(
    (conditionTitle: string) => {
      const cleanQuery = conditionTitle.replace(/\s*\([^)]*\)/g, '').trim() || conditionTitle;
      trackEvent('condition_assessment_clicked', {
        condition_title: conditionTitle,
        search_query: cleanQuery,
      });
      if (activeSection !== 'assessments') {
        setActiveSection('assessments');
        trackEvent('section_switched', { section: 'assessments' });
        trackPageView('/assessments');
      }
      setIsAssessmentCategoriesMinimized(true);
      setExternalAssessmentSearch((prev) => ({
        query: cleanQuery,
        trigger: (prev?.trigger ?? 0) + 1,
      }));
    },
    [activeSection]
  );

  const handleSelectAssessmentCondition = useCallback(
    (condition: ClinicalConditionItem, assessmentTitle: string) => {
      trackEvent('assessment_condition_clicked', {
        assessment_title: assessmentTitle,
        condition_id: condition.id,
        condition_title: condition.title,
        is_ai_generate: false,
      });
      if (activeSection !== 'conditions') {
        setActiveSection('conditions');
        trackEvent('section_switched', { section: 'conditions' });
        trackPageView('/conditions');
      }
      setIsConditionCategoriesMinimized(true);
      setExternalConditionRequest((prev) => ({
        mode: 'open',
        conditionId: condition.id,
        conditionTitle: condition.title,
        trigger: (prev?.trigger ?? 0) + 1,
      }));
    },
    [activeSection]
  );

  const handleGenerateAssessmentCondition = useCallback(
    (conditionLabel: string, assessmentTitle: string) => {
      trackEvent('assessment_condition_clicked', {
        assessment_title: assessmentTitle,
        condition_title: conditionLabel,
        is_ai_generate: true,
      });
      if (activeSection !== 'conditions') {
        setActiveSection('conditions');
        trackEvent('section_switched', { section: 'conditions' });
        trackPageView('/conditions');
      }
      setIsConditionCategoriesMinimized(true);
      setExternalConditionRequest((prev) => ({
        mode: 'generate',
        conditionTitle: conditionLabel,
        trigger: (prev?.trigger ?? 0) + 1,
      }));
    },
    [activeSection]
  );

  const handleOpenFeedback = useCallback(
    (source: 'footer' | 'updates_modal' | 'welcome_guide') => {
      setIsFeedbackModalOpen(true);
      trackEvent('feedback_modal_opened', { source });
    },
    []
  );

  const handleOpenUpdates = useCallback(() => {
    setIsUpdatesModalOpen(true);
    setHasUnreadUpdates(false);
    try {
      window.localStorage?.setItem(CHANGELOG_SEEN_STORAGE_KEY, LATEST_CHANGELOG_VERSION);
    } catch {
      // Ignore storage errors
    }
    trackEvent('updates_modal_opened', { version: LATEST_CHANGELOG_VERSION });
  }, []);

  return (
    <ClinicalGlossaryProvider>
      {/* Anonymous User Feedback Modal */}
      <FeedbackModal
        isOpen={isFeedbackModalOpen}
        isToxicityMode={!isGuideOpen && activeSection === 'medications' && isToxicityMode}
        activeSection={isGuideOpen ? 'guide' : activeSection}
        onClose={() => setIsFeedbackModalOpen(false)}
      />

      {/* Release Notes / Update Log Modal */}
      <UpdatesModal
        isOpen={isUpdatesModalOpen}
        isToxicityMode={!isGuideOpen && activeSection === 'medications' && isToxicityMode}
        onClose={() => setIsUpdatesModalOpen(false)}
        onOpenFeedback={() => handleOpenFeedback('updates_modal')}
      />

      {isGuideOpen && (
        <WelcomePage
          latestVersion={LATEST_CHANGELOG_VERSION}
          hasUnreadUpdates={hasUnreadUpdates}
          onOpenFeedback={() => handleOpenFeedback('welcome_guide')}
          onOpenUpdates={handleOpenUpdates}
          onClose={() => {
            setIsGuideOpen(false);
            trackPageView(getSectionVirtualPath(activeSection));
          }}
        />
      )}

      <div
        hidden={isGuideOpen}
        className={`${
          isGuideOpen ? 'hidden' : 'min-h-screen flex flex-col'
        } text-slate-900 transition-colors duration-200 ${
          isToxicityMode ? 'bg-rose-50/40' : 'bg-slate-50'
        }`}
      >
      {/* First-Time JRCALC Clinical Disclaimer Modal */}
      <NoticeModal
        isOpen={isJrcalcModalOpen}
        variant="clinical-warning"
        title="MedSpeak is for learning only"
        message="Practitioners must always check JRCALC+ (or local Trust clinical guidelines) for use on the road. Do not make any clinical decisions based on the information on this app — it is for learning purposes only."
        confirmLabel="I Understand"
        onConfirm={() => setIsJrcalcModalOpen(false)}
      />

      {/* First-Time Toxicity Mode Learning Disclaimer Modal */}
      <NoticeModal
        isOpen={isToxicityModalOpen}
        variant="toxicity-warning"
        title="Toxicity Mode — Learning Only"
        message="This toxicity and overdose section is strictly for learning purposes only. Clinicians must NOT make any clinical decision using the information or calculations in this part of the app. Always consult TOXBASE, NPIS, JRCALC+, and local Trust clinical guidelines."
        confirmLabel="I Understand — Learning Only"
        onConfirm={() => setIsToxicityModalOpen(false)}
      />

      {/* First-Time Voice Pronunciation Notice Modal */}
      <NoticeModal
        isOpen={isVoiceModalOpen}
        variant="pronunciation-notice"
        title="Pronunciation Notice"
        message="Please note that all pronunciations in this app are reasonable for study, but are not inherently definitive or guaranteed to be correct"
        confirmLabel="Got It, Play Audio"
        onConfirm={handleConfirmVoiceModal}
        onClose={handleCloseVoiceModal}
      />

      <Header
        isGeminiApiKeyConfigured={serverHealth.geminiConfigured}
        isToxicityMode={activeSection === 'medications' && isToxicityMode}
        isWideLayout={isSplitActive}
        onExitToxicityMode={() => handleToggleToxicityMode(undefined, 'header_badge')}
        onOpenGuide={() => {
          setIsGuideOpen(true);
          trackEvent('welcome_guide_opened', { source: 'header' });
          trackPageView('/guide');
        }}
      />

      <main
        className={`flex-1 w-full mx-auto px-3.5 py-4 sm:px-6 sm:py-8 ${
          isSplitActive ? 'max-w-[2400px]' : 'max-w-6xl'
        } ${
          activeSection === 'medications' && searchQuery !== ''
            ? 'min-h-[calc(100vh+22rem)]'
            : ''
        }`}
      >
        {/* Top-Level Section Switcher:
            Mobile & Portrait (<1024px): Medications | Assessments | Conditions
            iPad Landscape & PC (>=1024px): Medications | Assessments | Split | Conditions */}
        <nav
          aria-label="MedSpeak section switcher"
          className="max-w-lg lg:max-w-xl mx-auto mb-5"
        >
          {/* Mobile & Portrait Tablet 3-Tab Switcher (unchanged) */}
          <div className="grid lg:hidden grid-cols-3 gap-1 sm:gap-1.5 p-1 sm:p-1.5 rounded-2xl bg-slate-200/75 border border-slate-200/90">
            <button
              type="button"
              onClick={() => handleSwitchSection('medications')}
              aria-pressed={activeSection === 'medications'}
              className={`group inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm transition-all cursor-pointer ${
                activeSection === 'medications'
                  ? isToxicityMode
                    ? 'bg-white text-rose-700 ring-1 ring-rose-200/90 shadow-sm font-bold'
                    : 'bg-white text-amber-800 ring-1 ring-amber-300/90 shadow-sm font-bold'
                  : 'text-slate-600 hover:text-slate-900 font-semibold'
              }`}
            >
              <Pill
                className={`w-4 h-4 shrink-0 transition-colors ${
                  activeSection === 'medications'
                    ? isToxicityMode
                      ? 'text-rose-600'
                      : 'text-amber-600'
                    : 'text-slate-500 group-hover:text-amber-700'
                }`}
                aria-hidden="true"
              />
              <span>Medications</span>
            </button>

            <button
              type="button"
              onClick={() => handleSwitchSection('assessments')}
              aria-pressed={activeSection === 'assessments'}
              className={`group inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm transition-all cursor-pointer ${
                activeSection === 'assessments'
                  ? 'bg-white text-ambulance-green ring-1 ring-emerald-200/90 shadow-sm font-bold'
                  : 'text-slate-600 hover:text-slate-900 font-semibold'
              }`}
            >
              <Stethoscope
                className={`w-4 h-4 shrink-0 transition-colors ${
                  activeSection === 'assessments'
                    ? 'text-ambulance-green'
                    : 'text-slate-500 group-hover:text-ambulance-green'
                }`}
                aria-hidden="true"
              />
              <span>Assessments</span>
            </button>

            <button
              type="button"
              onClick={() => handleSwitchSection('conditions')}
              aria-pressed={activeSection === 'conditions'}
              className={`group inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm transition-all cursor-pointer ${
                activeSection === 'conditions'
                  ? 'bg-white text-nhs-blue ring-1 ring-sky-200/90 shadow-sm font-bold'
                  : 'text-slate-600 hover:text-slate-900 font-semibold'
              }`}
            >
              <HeartPulse
                className={`w-4 h-4 shrink-0 transition-colors ${
                  activeSection === 'conditions'
                    ? 'text-nhs-blue'
                    : 'text-slate-500 group-hover:text-nhs-blue'
                }`}
                aria-hidden="true"
              />
              <span>Conditions</span>
            </button>
          </div>

          {/* Widescreen 4-Way Switcher: Medications | Assessments | Split | Conditions */}
          <div className="hidden lg:grid lg:grid-cols-[1fr_1fr_auto_1fr] gap-1 sm:gap-1.5 p-1.5 rounded-2xl bg-slate-200/75 border border-slate-200/90">
            <button
              type="button"
              onClick={() => handleSelectSoloSection('medications')}
              aria-pressed={activeSection === 'medications'}
              className={`group inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm transition-all cursor-pointer ${
                activeSection === 'medications'
                  ? isToxicityMode
                    ? 'bg-white text-rose-700 ring-1 ring-rose-200/90 shadow-sm font-bold'
                    : 'bg-white text-amber-800 ring-1 ring-amber-300/90 shadow-sm font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50 font-semibold'
              }`}
            >
              <Pill
                className={`w-4 h-4 shrink-0 transition-colors ${
                  activeSection === 'medications'
                    ? isToxicityMode
                      ? 'text-rose-600'
                      : 'text-amber-600'
                    : 'text-slate-500 group-hover:text-amber-700'
                }`}
                aria-hidden="true"
              />
              <span>Medications</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectSoloSection('assessments')}
              aria-pressed={!isSplitActive && activeSection === 'assessments'}
              className={`group inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm transition-all cursor-pointer ${
                !isSplitActive && activeSection === 'assessments'
                  ? 'bg-white text-ambulance-green ring-1 ring-emerald-200/90 shadow-sm font-bold'
                  : isSplitActive
                  ? 'bg-emerald-50/90 text-ambulance-green ring-1 ring-emerald-200/70 font-semibold hover:bg-white'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50 font-semibold'
              }`}
            >
              <Stethoscope
                className={`w-4 h-4 shrink-0 transition-colors ${
                  activeSection === 'assessments' || isSplitActive
                    ? 'text-ambulance-green'
                    : 'text-slate-500 group-hover:text-ambulance-green'
                }`}
                aria-hidden="true"
              />
              <span>Assessments</span>
            </button>

            <button
              type="button"
              onClick={handleActivateSplitView}
              aria-pressed={isSplitActive}
              title="Show Assessments and Conditions side by side"
              className={`group inline-flex items-center justify-center gap-1 px-2 py-2 shrink-0 whitespace-nowrap rounded-xl text-sm transition-all cursor-pointer ${
                isSplitActive
                  ? 'bg-white text-slate-900 ring-1 ring-slate-300/90 shadow-sm font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50 font-semibold'
              }`}
            >
              <Columns2
                className={`w-4 h-4 shrink-0 transition-colors ${
                  isSplitActive
                    ? 'text-ambulance-green'
                    : 'text-slate-500 group-hover:text-slate-800'
                }`}
                aria-hidden="true"
              />
              <span>Split</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectSoloSection('conditions')}
              aria-pressed={!isSplitActive && activeSection === 'conditions'}
              className={`group inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm transition-all cursor-pointer ${
                !isSplitActive && activeSection === 'conditions'
                  ? 'bg-white text-nhs-blue ring-1 ring-sky-200/90 shadow-sm font-bold'
                  : isSplitActive
                  ? 'bg-sky-50/90 text-nhs-blue ring-1 ring-sky-200/70 font-semibold hover:bg-white'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50 font-semibold'
              }`}
            >
              <HeartPulse
                className={`w-4 h-4 shrink-0 transition-colors ${
                  activeSection === 'conditions' || isSplitActive
                    ? 'text-nhs-blue'
                    : 'text-slate-500 group-hover:text-nhs-blue'
                }`}
                aria-hidden="true"
              />
              <span>Conditions</span>
            </button>
          </div>
        </nav>

        {/* Google Cloud TTS Error Alert (shared across Medications and Conditions) */}
        {ttsError && (
          <div
            role="alert"
            className="mb-5 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900 shadow-sm"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold">Audio Synthesis Error</p>
                <p className="mt-0.5 text-red-800">{ttsError}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={clearTtsError}
              aria-label="Dismiss audio error"
              className="p-1 rounded-lg text-red-500 hover:bg-red-100 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div
          hidden={activeSection !== 'medications'}
          className={activeSection === 'medications' ? '' : 'hidden'}
        >

        {/* OpenPrescribing Search Error Alert */}
        {searchError && (
          <div
            role="alert"
            className="mb-5 flex items-start justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 shadow-sm"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold">OpenPrescribing BNF Search Error</p>
                <p className="mt-0.5 text-amber-900">{searchError}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSearchError(null)}
              aria-label="Dismiss search error"
              className="p-1 rounded-lg text-amber-600 hover:bg-amber-100 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <SearchAndFilter
          searchQuery={searchQuery}
          onSearchChange={(q) => {
            if ((searchQuery === '' || selectedCategoryDrug !== null) && q !== '') {
              setSelectedCardKeys({});
            }
            setImmediateSearchQuery(null);
            setSearchQuery(q);
            setSelectedCategoryDrug(null);
          }}
          activeCategory={activeCategory}
          isCategoryMinimized={isCategoryMinimized}
          selectedCategoryDrug={selectedCategoryDrug}
          onSelectCategory={handleSelectCategory}
          onToggleMinimizeCategory={() => setIsCategoryMinimized((prev) => !prev)}
          onSelectDrug={handleSelectCategoryDrug}
          isSearching={isSearching || isAiBrandLookupLoading}
          resultCount={totalResultCount}
          hasActiveQuery={hasActiveQuery}
          isToxicityMode={isToxicityMode}
          isUploaderOpen={isUploaderOpen}
          onSetUploaderOpen={setIsUploaderOpen}
          isQuickCategoriesMinimized={isQuickCategoriesMinimized}
          onSetQuickCategoriesMinimized={setIsQuickCategoriesMinimized}
          canGenerateWithAi={canGenerateMedicationWithAi}
          onGenerateWithAi={() => void handleLookupCustomDrugWithAi()}
          onUploadActiveChange={(isActive) => {
            setIsToxCalculatorMinimized(isActive);
          }}
        />

        {/* Requirement 2: Tox Calculator Card displayed above clinical details when Toxicity Mode is active */}
        {isToxicityMode && (
          <ToxCalculator
            values={toxCalculatorValues}
            onChange={setToxCalculatorValues}
            isMinimized={isToxCalculatorMinimized}
            onToggleMinimized={() => setIsToxCalculatorMinimized((prev) => !prev)}
          />
        )}

        {/* Loading Skeleton State while OpenPrescribing API Fetches */}
        {isSearching ? (
          <section
            aria-label="Loading BNF search results"
            aria-busy="true"
            className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5"
          >
            {Array.from({ length: 6 }).map((_, idx) => (
              <MedicationCardSkeleton key={idx} />
            ))}
          </section>
        ) : !hasActiveQuery ? (
          /* Initial Prompt State before >2 chars are entered */
          <HowToUseCard
            activeSection="medications"
            isToxicityMode={isToxicityMode}
            onClickSearchDrugs={() => {
              trackEvent('how_to_use_shortcut_clicked', {
                shortcut: 'search',
                from_section: 'medications',
              });
              handleSwitchSection('medications');
              requestAnimationFrame(() => {
                const input = document.getElementById(
                  'medspeak-search-input'
                ) as HTMLInputElement | null;
                input?.focus();
                input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              });
            }}
            onClickUploadMedList={() => {
              trackEvent('how_to_use_shortcut_clicked', {
                shortcut: 'upload_med_list',
                from_section: 'medications',
              });
              handleSwitchSection('medications');
              setIsUploaderOpen(true);
              requestAnimationFrame(() => {
                const uploader =
                  document.getElementById('medspeak-prescription-uploader') ??
                  document.getElementById('medspeak-search-input');
                uploader?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              });
            }}
            onClickQuickCategories={() => {
              trackEvent('how_to_use_shortcut_clicked', {
                shortcut: 'quick_categories',
                from_section: 'medications',
              });
              setIsQuickCategoriesMinimized(false);
              requestAnimationFrame(() => {
                const categoriesEl = document.getElementById('medspeak-quick-categories');
                categoriesEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              });
            }}
            onClickAssessments={() => {
              trackEvent('how_to_use_shortcut_clicked', {
                shortcut: 'assessments',
                from_section: 'medications',
              });
              handleSwitchSection('assessments');
              requestAnimationFrame(() => {
                const input = document.getElementById(
                  'medspeak-assessment-search'
                ) as HTMLInputElement | null;
                input?.focus();
                input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              });
            }}
            onClickConditions={() => {
              trackEvent('how_to_use_shortcut_clicked', {
                shortcut: 'conditions',
                from_section: 'medications',
              });
              handleSwitchSection('conditions');
              requestAnimationFrame(() => {
                const input = document.getElementById(
                  'medspeak-condition-search'
                ) as HTMLInputElement | null;
                input?.focus();
                input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              });
            }}
            onClickToxicityMode={() => {
              trackEvent('how_to_use_shortcut_clicked', {
                shortcut: 'toxicity_mode',
                from_section: 'medications',
              });
              const willBeTox = !isToxicityMode;
              handleToggleToxicityMode(undefined, 'how_to_use');
              if (willBeTox) {
                setIsToxCalculatorMinimized(false);
                requestAnimationFrame(() => {
                  const input = document.getElementById(
                    'medspeak-search-input'
                  ) as HTMLInputElement | null;
                  input?.focus();
                  input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                });
              }
            }}
          />
        ) : brandGroups.length === 0 && results.length === 0 ? (
          /* No Local BNF Match State — Interactive Shimmering AI Preview Card */
          <div id="medspeak-no-match-card" className="my-4">
            <AiGeneratePreviewCard
              variant="medication"
              query={debouncedQuery.trim()}
              isGenerating={isAiBrandLookupLoading}
              isToxicityMode={isToxicityMode}
              onGenerate={() => void handleLookupCustomDrugWithAi()}
              onClear={() => {
                setImmediateSearchQuery(null);
                setSearchQuery('');
              }}
            />
          </div>
        ) : (
          /* Brand Product Hierarchy Groups + Responsive Standalone Flashcard Grid */
          <div id="medspeak-results-section" className="space-y-6">
            {brandGroups.length > 0 && (
              <section
                aria-label="Brand and combination product active ingredients"
                className="space-y-5"
              >
                {brandGroups.map((group) => (
                  <BrandProductGroupCard
                    key={group.id}
                    group={group}
                    getCardKey={getCardKey}
                    selectedCardKeys={selectedCardKeys}
                    onSelectMedication={handleSelectMedication}
                    onExpandAllConstituents={handleExpandAllConstituents}
                    clinicalDetailsByKey={clinicalDetailsByKey}
                    clinicalLoadingByKey={clinicalLoadingByKey}
                    clinicalErrorByKey={clinicalErrorByKey}
                    onRetryClinical={loadClinicalDetailsForMedication}
                    isToxicityMode={isToxicityMode}
                    onToggleToxicityMode={handleToggleToxicityMode}
                    toxicityDetailsByKey={toxicityDetailsByKey}
                    toxicityLoadingByKey={toxicityLoadingByKey}
                    toxicityErrorByKey={toxicityErrorByKey}
                    onRetryToxicity={loadToxicityDetailsForMedication}
                    toxCalculatedMetrics={toxCalculatedMetrics}
                    onToggleToxUnit={() =>
                      setToxCalculatorValues((prev) => ({
                        ...prev,
                        unit: prev.unit === 'mg' ? 'mcg' : 'mg',
                      }))
                    }
                    audioLoadingId={audioLoadingId}
                    speakingId={speakingId}
                    onListen={handleListenClick}
                  />
                ))}
              </section>
            )}

            {results.length > 0 && (
              <div className="space-y-3">
                {brandGroups.length > 0 && (
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">
                    Other Matching UK BNF Entries
                  </h3>
                )}
                <section
                  aria-label="OpenPrescribing BNF Medication Flashcards"
                  className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-start"
                >
                  {results.map((item) => {
                    const cardKey = getCardKey(item);
                    return (
                      <MedicationCard
                        key={cardKey}
                        id={getMedicationCardDomId(item)}
                        medication={item}
                        isSelected={Boolean(selectedCardKeys[cardKey])}
                        onSelect={handleSelectMedication}
                        clinicalDetails={clinicalDetailsByKey[cardKey]}
                        isClinicalLoading={Boolean(clinicalLoadingByKey[cardKey])}
                        clinicalError={clinicalErrorByKey[cardKey]}
                        onRetryClinical={loadClinicalDetailsForMedication}
                        isToxicityMode={isToxicityMode}
                        onToggleToxicityMode={handleToggleToxicityMode}
                        toxicityDetails={toxicityDetailsByKey[cardKey]}
                        isToxicityLoading={Boolean(toxicityLoadingByKey[cardKey])}
                        toxicityError={toxicityErrorByKey[cardKey]}
                        onRetryToxicity={loadToxicityDetailsForMedication}
                        toxCalculatedMetrics={toxCalculatedMetrics}
                        onToggleToxUnit={() =>
                          setToxCalculatorValues((prev) => ({
                            ...prev,
                            unit: prev.unit === 'mg' ? 'mcg' : 'mg',
                          }))
                        }
                        isAudioLoading={audioLoadingId === item.id}
                        isSpeaking={speakingId === item.id}
                        onListen={handleListenClick}
                      />
                    );
                  })}
                </section>
              </div>
            )}
          </div>
        )}
        </div>

        <div
          hidden={activeSection === 'medications'}
          className={activeSection === 'medications' ? 'hidden' : 'space-y-6'}
        >
          <div>
            {isSplitActive && (
              <SplitCombinedSearchBar
                isOpen={isCombinedSearchActive}
                query={combinedSearchQuery}
                onQueryChange={handleCombinedQueryChange}
                onClear={handleClearCombinedSearch}
                onSeparate={() => setIsCombinedSearch(false)}
                assessmentMatchCount={assessmentMatchCount}
                conditionMatchCount={conditionMatchCount}
              />
            )}
            <div
              ref={splitContainerRef}
              className={isSplitActive ? 'flex flex-row items-stretch' : 'block'}
            >
            {/* Assessments Column (Resizable width in Split View, full width when Solo) */}
            <div
              key="assessments-pane"
              style={isSplitActive ? { width: `calc(${splitLeftPct}% - 14px)` } : undefined}
              className={`min-w-0 ${
                isSplitActive
                  ? `shrink-0 transition-opacity duration-150 ${
                      splitSnapTarget === 'conditions' ? 'opacity-35' : 'opacity-100'
                    }`
                  : activeSection === 'assessments'
                  ? 'block w-full'
                  : 'hidden'
              }`}
            >
              <AssessmentView
                onOpenAssessment={triggerFirstTimeClinicalWarning}
                onSelectCondition={handleSelectAssessmentCondition}
                onGenerateCondition={handleGenerateAssessmentCondition}
                isActive={activeSection !== 'medications'}
                isSplitPane={isSplitActive}
                conditionCacheVersion={conditionCacheVersion}
                isQuickCategoriesMinimized={isAssessmentCategoriesMinimized}
                onSetQuickCategoriesMinimized={setIsAssessmentCategoriesMinimized}
                externalSearchRequest={externalAssessmentSearch}
                searchQuery={assessmentSearchQuery}
                onSearchQueryChange={handleAssessmentQueryChange}
                combinedSearchRevision={assessmentSearchRevision}
                isCombinedSearchActive={isCombinedSearchActive}
                onToggleCombinedSearch={handleToggleCombinedSearch}
                onMatchCountChange={setAssessmentMatchCount}
                splitBrowseCollapseTrigger={splitBrowseCollapseTrigger}
                onBrowseItemSelected={(title) => handleSplitBrowseSelect(title, 'assessments')}
              />
              {!isSplitActive && (
                <HowToUseCard
                  activeSection="assessments"
                  isToxicityMode={false}
                  onClickSearchDrugs={() => {
                    trackEvent('how_to_use_shortcut_clicked', {
                      shortcut: 'search',
                      from_section: 'assessments',
                    });
                    handleSelectSoloSection('medications');
                    requestAnimationFrame(() => {
                      const input = document.getElementById(
                        'medspeak-search-input'
                      ) as HTMLInputElement | null;
                      input?.focus();
                      input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    });
                  }}
                  onClickUploadMedList={() => {
                    trackEvent('how_to_use_shortcut_clicked', {
                      shortcut: 'upload_med_list',
                      from_section: 'assessments',
                    });
                    handleSelectSoloSection('medications');
                    setIsUploaderOpen(true);
                    requestAnimationFrame(() => {
                      const uploader =
                        document.getElementById('medspeak-prescription-uploader') ??
                        document.getElementById('medspeak-search-input');
                      uploader?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    });
                  }}
                  onClickQuickCategories={() => {
                    trackEvent('how_to_use_shortcut_clicked', {
                      shortcut: 'quick_categories',
                      from_section: 'assessments',
                    });
                    setIsAssessmentCategoriesMinimized(false);
                    requestAnimationFrame(() => {
                      const categoriesEl = document.getElementById(
                        'medspeak-assessment-categories'
                      );
                      categoriesEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    });
                  }}
                  onClickAssessments={() => {
                    trackEvent('how_to_use_shortcut_clicked', {
                      shortcut: 'assessments',
                      from_section: 'assessments',
                    });
                    requestAnimationFrame(() => {
                      const input = document.getElementById(
                        'medspeak-assessment-search'
                      ) as HTMLInputElement | null;
                      input?.focus();
                      input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    });
                  }}
                  onClickConditions={() => {
                    trackEvent('how_to_use_shortcut_clicked', {
                      shortcut: 'conditions',
                      from_section: 'assessments',
                    });
                    handleSelectSoloSection('conditions');
                    requestAnimationFrame(() => {
                      const input = document.getElementById(
                        'medspeak-condition-search'
                      ) as HTMLInputElement | null;
                      input?.focus();
                      input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    });
                  }}
                  onClickToxicityMode={() => {
                    trackEvent('how_to_use_shortcut_clicked', {
                      shortcut: 'toxicity_mode',
                      from_section: 'assessments',
                    });
                    handleSelectSoloSection('medications');
                    if (!isToxicityMode) {
                      handleToggleToxicityMode(undefined, 'how_to_use');
                    } else {
                      triggerFirstTimeToxicityWarning();
                    }
                    setIsToxCalculatorMinimized(false);
                    requestAnimationFrame(() => {
                      const input = document.getElementById(
                        'medspeak-search-input'
                      ) as HTMLInputElement | null;
                      input?.focus();
                      input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    });
                  }}
                />
              )}
            </div>

            {isSplitActive ? (
              <SplitViewDivider
                key="split-divider"
                containerRef={splitContainerRef}
                leftPct={splitLeftPct}
                snapTarget={splitSnapTarget}
                onChangeLeftPct={setSplitLeftPct}
                onChangeSnapTarget={setSplitSnapTarget}
                onMaximizeSection={handleMaximizeSplitSide}
                onResetSplit={() => {
                  setSplitSnapTarget(null);
                  setSplitLeftPct(50);
                }}
              />
            ) : null}

            {/* Conditions Column (Resizable width in Split View, full width when Solo) */}
            <div
              key="conditions-pane"
              style={isSplitActive ? { width: `calc(${100 - splitLeftPct}% - 14px)` } : undefined}
              className={`min-w-0 ${
                isSplitActive
                  ? `flex-1 transition-opacity duration-150 ${
                      splitSnapTarget === 'assessments' ? 'opacity-35' : 'opacity-100'
                    }`
                  : activeSection === 'conditions'
                  ? 'block w-full'
                  : 'hidden'
              }`}
            >
              <ConditionView
                onOpenCondition={triggerFirstTimeClinicalWarning}
                onSelectMedication={handleSelectConditionMedication}
                onSearchInAssessments={handleSearchConditionInAssessments}
                onConditionGenerated={() => setConditionCacheVersion((v) => v + 1)}
                isSplitPane={isSplitActive}
                audioLoadingId={audioLoadingId}
                speakingId={speakingId}
                onListen={handleListenClick}
                isQuickCategoriesMinimized={isConditionCategoriesMinimized}
                onSetQuickCategoriesMinimized={setIsConditionCategoriesMinimized}
                externalConditionRequest={externalConditionRequest}
                searchQuery={conditionSearchQuery}
                onSearchQueryChange={handleConditionQueryChange}
                combinedSearchRevision={conditionSearchRevision}
                isCombinedSearchActive={isCombinedSearchActive}
                onToggleCombinedSearch={handleToggleCombinedSearch}
                onMatchCountChange={setConditionMatchCount}
                splitBrowseCollapseTrigger={splitBrowseCollapseTrigger}
                onBrowseItemSelected={(title) => handleSplitBrowseSelect(title, 'conditions')}
              />
              {!isSplitActive && (
                <HowToUseCard
                  activeSection="conditions"
                  isToxicityMode={false}
                  onClickSearchDrugs={() => {
                    trackEvent('how_to_use_shortcut_clicked', {
                      shortcut: 'search',
                      from_section: 'conditions',
                    });
                    handleSelectSoloSection('medications');
                    requestAnimationFrame(() => {
                      const input = document.getElementById(
                        'medspeak-search-input'
                      ) as HTMLInputElement | null;
                      input?.focus();
                      input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    });
                  }}
                  onClickUploadMedList={() => {
                    trackEvent('how_to_use_shortcut_clicked', {
                      shortcut: 'upload_med_list',
                      from_section: 'conditions',
                    });
                    handleSelectSoloSection('medications');
                    setIsUploaderOpen(true);
                    requestAnimationFrame(() => {
                      const uploader =
                        document.getElementById('medspeak-prescription-uploader') ??
                        document.getElementById('medspeak-search-input');
                      uploader?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    });
                  }}
                  onClickQuickCategories={() => {
                    trackEvent('how_to_use_shortcut_clicked', {
                      shortcut: 'quick_categories',
                      from_section: 'conditions',
                    });
                    setIsConditionCategoriesMinimized(false);
                    requestAnimationFrame(() => {
                      const categoriesEl = document.getElementById(
                        'medspeak-condition-categories'
                      );
                      categoriesEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    });
                  }}
                  onClickAssessments={() => {
                    trackEvent('how_to_use_shortcut_clicked', {
                      shortcut: 'assessments',
                      from_section: 'conditions',
                    });
                    handleSelectSoloSection('assessments');
                    requestAnimationFrame(() => {
                      const input = document.getElementById(
                        'medspeak-assessment-search'
                      ) as HTMLInputElement | null;
                      input?.focus();
                      input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    });
                  }}
                  onClickConditions={() => {
                    trackEvent('how_to_use_shortcut_clicked', {
                      shortcut: 'conditions',
                      from_section: 'conditions',
                    });
                    requestAnimationFrame(() => {
                      const input = document.getElementById(
                        'medspeak-condition-search'
                      ) as HTMLInputElement | null;
                      input?.focus();
                      input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    });
                  }}
                  onClickToxicityMode={() => {
                    trackEvent('how_to_use_shortcut_clicked', {
                      shortcut: 'toxicity_mode',
                      from_section: 'conditions',
                    });
                    handleSelectSoloSection('medications');
                    if (!isToxicityMode) {
                      handleToggleToxicityMode(undefined, 'how_to_use');
                    } else {
                      triggerFirstTimeToxicityWarning();
                    }
                    setIsToxCalculatorMinimized(false);
                    requestAnimationFrame(() => {
                      const input = document.getElementById(
                        'medspeak-search-input'
                      ) as HTMLInputElement | null;
                      input?.focus();
                      input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    });
                  }}
                />
              )}
            </div>
            </div>
          </div>

          {/* Single Shared HowToUseCard Below Split Workspace */}
          {isSplitActive && (
            <HowToUseCard
              activeSection="split"
              isToxicityMode={false}
              onClickSearchDrugs={() => {
                trackEvent('how_to_use_shortcut_clicked', {
                  shortcut: 'search',
                  from_section: activeSection,
                });
                handleSelectSoloSection('medications');
                requestAnimationFrame(() => {
                  const input = document.getElementById(
                    'medspeak-search-input'
                  ) as HTMLInputElement | null;
                  input?.focus();
                  input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                });
              }}
              onClickUploadMedList={() => {
                trackEvent('how_to_use_shortcut_clicked', {
                  shortcut: 'upload_med_list',
                  from_section: activeSection,
                });
                handleSelectSoloSection('medications');
                setIsUploaderOpen(true);
                requestAnimationFrame(() => {
                  const uploader =
                    document.getElementById('medspeak-prescription-uploader') ??
                    document.getElementById('medspeak-search-input');
                  uploader?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                });
              }}
              onClickQuickCategories={() => {
                trackEvent('how_to_use_shortcut_clicked', {
                  shortcut: 'quick_categories',
                  from_section: activeSection,
                });
                setIsAssessmentCategoriesMinimized(false);
                setIsConditionCategoriesMinimized(false);
                requestAnimationFrame(() => {
                  const categoriesEl = document.getElementById(
                    'medspeak-assessment-categories'
                  );
                  categoriesEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                });
              }}
              onClickAssessments={() => {
                trackEvent('how_to_use_shortcut_clicked', {
                  shortcut: 'assessments',
                  from_section: activeSection,
                });
                requestAnimationFrame(() => {
                  const input = (
                    isCombinedSearchActive
                      ? document.getElementById('medspeak-combined-search')
                      : document.getElementById('medspeak-assessment-search')
                  ) as HTMLInputElement | null;
                  input?.focus();
                  input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                });
              }}
              onClickConditions={() => {
                trackEvent('how_to_use_shortcut_clicked', {
                  shortcut: 'conditions',
                  from_section: activeSection,
                });
                requestAnimationFrame(() => {
                  const input = (
                    isCombinedSearchActive
                      ? document.getElementById('medspeak-combined-search')
                      : document.getElementById('medspeak-condition-search')
                  ) as HTMLInputElement | null;
                  input?.focus();
                  input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                });
              }}
              onClickToxicityMode={() => {
                trackEvent('how_to_use_shortcut_clicked', {
                  shortcut: 'toxicity_mode',
                  from_section: activeSection,
                });
                handleSelectSoloSection('medications');
                if (!isToxicityMode) {
                  handleToggleToxicityMode(undefined, 'how_to_use');
                } else {
                  triggerFirstTimeToxicityWarning();
                }
                setIsToxCalculatorMinimized(false);
                requestAnimationFrame(() => {
                  const input = document.getElementById(
                    'medspeak-search-input'
                  ) as HTMLInputElement | null;
                  input?.focus();
                  input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                });
              }}
            />
          )}
        </div>
      </main>

      <Footer
        isToxicityMode={activeSection === 'medications' && isToxicityMode}
        isWideLayout={isSplitActive}
        latestVersion={LATEST_CHANGELOG_VERSION}
        hasUnreadUpdates={hasUnreadUpdates}
        onOpenFeedback={() => handleOpenFeedback('footer')}
        onOpenUpdates={handleOpenUpdates}
        onOpenGuide={() => {
          setIsGuideOpen(true);
          trackEvent('welcome_guide_opened', { source: 'footer' });
          trackPageView('/guide');
        }}
      />
    </div>
    </ClinicalGlossaryProvider>
  );
}

export default App;
