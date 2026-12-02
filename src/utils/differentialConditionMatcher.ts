import { ClinicalConditionItem } from '../types/condition';

export type DifferentialConditionLink =
  | { type: 'existing'; condition: ClinicalConditionItem }
  | { type: 'generate'; label: string };

/**
 * Terms that appear in `aliases` for search convenience but are too generic,
 * symptom-only, or drug-specific to auto-link an assessment differential to a
 * Condition refresher card.
 */
const EXCLUDED_AUTO_LINK_TERMS = new Set<string>([
  'oedema',
  'delirium',
  'fits',
  'absence',
  'gold',
  'mart',
  'stoma',
  'fistula',
  'ascites',
  'anticoagulated',
  'steroid dependent',
  'bleeding disorder',
  'chronic sputum',
  'high blood pressure',
  'insulin pump',
  'cag repeat',
  'hypermobility',
  'chorea',
  'bradykinesia',
  'sinemet',
  'madopar',
  'levodopa',
  'epilim',
  'keppra',
  'desmopressin',
  'kaftrio',
  'methotrexate',
  'dmard',
  'levothyroxine',
  'cabg',
  'stents',
  'pci',
  'pseudomonas',
  'intracapsular',
  'extracapsular',
  'major trauma',
  'internal bleeding',
]);

/**
 * Valid 2-character clinical acronyms that are safe to match ONLY when
 * written in uppercase with non-alphanumeric boundaries (e.g. "AF", "MI").
 */
const UPPERCASE_ONLY_SHORT_TERMS = new Set<string>(['AF', 'MI', 'MS', 'HF', 'CF']);

/**
 * Expands ultra-brief differential labels into clear UK clinical titles when
 * prompting Gemini AI to generate a new Condition refresher.
 */
const EXPAND_GENERATE_LABELS: Record<string, string> = {
  pe: 'Pulmonary Embolism',
  vt: 'Ventricular Tachycardia',
  svt: 'Supraventricular Tachycardia (SVT)',
  hypo: 'Hypoglycaemia',
  'co toxicity': 'Carbon Monoxide Toxicity',
  'ruptured aaa': 'Abdominal Aortic Aneurysm (AAA)',
  ectopic: 'Ectopic Pregnancy',
  'subarachnoid bleed (sah)': 'Subarachnoid Haemorrhage (SAH)',
  'acute retention': 'Acute Urinary Retention',
  abruption: 'Placental Abruption',
  praevia: 'Placenta Praevia',
  'food gastroenteritis': 'Gastroenteritis',
  'lower uti': 'Urinary Tract Infection (UTI)',
  'panic attack': 'Panic Attack & Acute Anxiety',
  'cardiac arrhythmia': 'Cardiac Arrhythmias',
};

/**
 * Generic umbrella labels or modifiers that make poor standalone AI Condition
 * refresher titles and should be skipped when building AI-generate pills.
 */
const EXCLUDED_GENERATE_LABELS = new Set<string>([
  'msk',
  'other',
  'drug',
  'drugs',
  'endocrine',
  'cardiac',
  'neuro',
  'surgical',
  'medical',
  'infection',
  'injury',
  'medications',
  'polypharmacy',
  'retention',
  'electrolyte',
  'intoxication',
  'show',
  'mechanical',
  'mimics',
  'co',
  'ovarian',
  'pyloric',
  'nai',
  'viw',
  'cap',
  'lrti',
  'avnrt',
  'pnes',
  'ilo',
  'dsh',
  'lower gi',
  'anterior',
  'tension',
  'cardiotoxicity',
  'slip',
  'extrinsic trip',
  'thyroid',
  'pregnancy',
  'anticoagulant',
  'coagulopathy',
  'blocked catheter',
  'cardiac wheeze',
  'mild allergy',
  'uncomplicated viral illness',
  'extra-abdominal mimics',
  'medical collapse trigger',
  'medical delirium mimics',
  'mixed',
  'delayed overdose',
  'foreign body',
  'hidden haemorrhage',
  'cardiogenic',
  'anxiety',
  'panic',
  'globus',
  'arrhythmia',
  'known epilepsy breakthrough',
  'mesenteric',
  'dissection',
  'tamponade',
  'active labour',
  'posterior arterial bleed',
  "anterior (little's area)",
  'suicidal crisis',
  'viral',
  'drug toxicity',
  'renal fluid overload',
  'acute surgical abdomen',
  'intracranial',
  'metabolic',
  'hypoxia',
  'hypercapnia',
]);

interface CompiledConditionMatcher {
  condition: ClinicalConditionItem;
  exactCaseMatchers: RegExp[];
  caseInsensitiveMatchers: RegExp[];
}

function normalizeApostrophes(text: string): string {
  return text.replace(/[\u2018\u2019]/g, "'");
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildConditionMatchers(condition: ClinicalConditionItem): CompiledConditionMatcher {
  const candidateTerms = new Set<string>();

  const normalizedTitle = normalizeApostrophes(condition.title).trim();
  if (normalizedTitle) {
    candidateTerms.add(normalizedTitle);
  }

  const strippedTitle = normalizedTitle.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
  if (strippedTitle) {
    candidateTerms.add(strippedTitle);
    const segments = strippedTitle
      .split(/\s*&\s*/)
      .map((part) => part.trim())
      .filter((part) => part.length >= 4);
    for (const seg of segments) {
      candidateTerms.add(seg);
    }
  }

  const parenMatches = normalizedTitle.match(/\(([^)]+)\)/g) ?? [];
  for (const rawParen of parenMatches) {
    const inner = rawParen.slice(1, -1).trim();
    if (!inner) continue;
    const parts = inner
      .split(/\s*[&/,]\s*/)
      .map((part) => part.trim())
      .filter(Boolean);
    for (const part of parts) {
      candidateTerms.add(part);
    }
  }

  for (const alias of condition.aliases) {
    const normalizedAlias = normalizeApostrophes(alias).trim();
    if (normalizedAlias) {
      candidateTerms.add(normalizedAlias);
    }
  }

  const exactCaseMatchers: RegExp[] = [];
  const caseInsensitiveMatchers: RegExp[] = [];

  for (const term of candidateTerms) {
    const lower = term.toLowerCase();
    if (EXCLUDED_AUTO_LINK_TERMS.has(lower)) continue;

    const coreLength = term.replace(/^#/, '').length;
    if (coreLength < 2) continue;

    if (coreLength === 2) {
      const upper = term.toUpperCase();
      if (!UPPERCASE_ONLY_SHORT_TERMS.has(upper)) continue;
      const escapedUpper = escapeRegExp(upper);
      exactCaseMatchers.push(
        new RegExp(`(?:^|[^A-Za-z0-9])${escapedUpper}(?=$|[^A-Za-z0-9])`)
      );
      continue;
    }

    const escapedLower = escapeRegExp(lower);
    caseInsensitiveMatchers.push(
      new RegExp(`(?:^|[^a-z0-9])${escapedLower}(?=$|[^a-z0-9])`)
    );
  }

  return {
    condition,
    exactCaseMatchers,
    caseInsensitiveMatchers,
  };
}

function matchesSegment(matcher: CompiledConditionMatcher, rawSegment: string): boolean {
  const normalizedSegment = normalizeApostrophes(rawSegment);
  const lowerSegment = normalizedSegment.toLowerCase();

  for (const regex of matcher.caseInsensitiveMatchers) {
    if (regex.test(lowerSegment)) return true;
  }
  for (const regex of matcher.exactCaseMatchers) {
    if (regex.test(normalizedSegment)) return true;
  }
  return false;
}

function matchesAnyCondition(matchers: CompiledConditionMatcher[], segment: string): boolean {
  for (const matcher of matchers) {
    if (matchesSegment(matcher, segment)) return true;
  }
  return false;
}

function findMatchedCondition(
  matchers: CompiledConditionMatcher[],
  segment: string
): ClinicalConditionItem | null {
  for (const matcher of matchers) {
    if (matchesSegment(matcher, segment)) {
      return matcher.condition;
    }
  }
  return null;
}

/**
 * Splits a differential label on top-level `/` or ` vs ` separators without
 * splitting inside parentheses (e.g. `Anterior (Little's Area)` stays intact).
 */
function splitLabelTopLevel(label: string): { parts: string[]; usedVs: boolean } {
  const parts: string[] = [];
  let depth = 0;
  let current = '';
  let usedVs = false;
  const trimmed = label.trim();

  for (let i = 0; i < trimmed.length; i += 1) {
    const ch = trimmed[i];
    if (ch === '(') {
      depth += 1;
      current += ch;
      continue;
    }
    if (ch === ')') {
      depth = Math.max(0, depth - 1);
      current += ch;
      continue;
    }
    if (depth === 0) {
      if (ch === '/') {
        if (current.trim()) parts.push(current.trim());
        current = '';
        continue;
      }
      const restLower = trimmed.slice(i).toLowerCase();
      if (restLower.startsWith(' vs ') && current.trim()) {
        parts.push(current.trim());
        current = '';
        usedVs = true;
        i += 3; // Advance past ' vs', outer loop increments by 1 past trailing space
        continue;
      }
    }
    current += ch;
  }

  if (current.trim()) {
    parts.push(current.trim());
  }

  return { parts, usedVs };
}

function cleanGenerateLabel(rawPart: string): string | null {
  let cleaned = normalizeApostrophes(rawPart)
    .replace(/\s*\((?:[<>≥≤]?\d+\s*w|mimic|stone)\)\s*/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleaned) return null;

  const expanded = EXPAND_GENERATE_LABELS[cleaned.toLowerCase()];
  if (expanded) {
    cleaned = expanded;
  }

  const lower = cleaned.toLowerCase();
  if (cleaned.length < 3) return null;
  if (EXCLUDED_GENERATE_LABELS.has(lower)) return null;
  if (lower.includes('mimic') || lower.includes('trigger') || lower.includes('extrinsic')) {
    return null;
  }

  const openCount = (cleaned.match(/\(/g) ?? []).length;
  const closeCount = (cleaned.match(/\)/g) ?? []).length;
  if (openCount !== closeCount) return null;

  return cleaned;
}

/**
 * Matches differential diagnosis lines from an Assessment Card against known
 * Condition refresher cards (`type: 'existing'`), and turns unmatched
 * clinical conditions into clickable AI-generate links (`type: 'generate'`).
 * Existing instant-open conditions appear first, followed by AI-generate pills.
 */
export function buildDifferentialConditionLinks(
  differentials: string[],
  allConditions: ClinicalConditionItem[],
  maxTotal = 8
): DifferentialConditionLink[] {
  if (!differentials || differentials.length === 0) {
    return [];
  }

  const matchers = allConditions.map(buildConditionMatchers);
  const existingConditions: ClinicalConditionItem[] = [];
  const seenConditionIds = new Set<string>();

  // Pass 1: Match existing pregenerated & cached AI conditions
  for (const line of differentials) {
    if (existingConditions.length >= maxTotal) break;

    const colonIdx = line.indexOf(':');
    const label = colonIdx > 0 ? line.slice(0, colonIdx).trim() : line.trim();
    const clue = colonIdx > 0 ? line.slice(colonIdx + 1).trim() : '';

    for (const matcher of matchers) {
      if (seenConditionIds.has(matcher.condition.id)) continue;
      if (label && matchesSegment(matcher, label)) {
        seenConditionIds.add(matcher.condition.id);
        existingConditions.push(matcher.condition);
        if (existingConditions.length >= maxTotal) break;
      }
    }

    if (existingConditions.length >= maxTotal || !clue) continue;

    for (const matcher of matchers) {
      if (seenConditionIds.has(matcher.condition.id)) continue;
      if (matchesSegment(matcher, clue)) {
        seenConditionIds.add(matcher.condition.id);
        existingConditions.push(matcher.condition);
        if (existingConditions.length >= maxTotal) break;
      }
    }
  }

  // Pass 2: Extract unmatched clinical conditions for one-tap AI generation
  const generateLabels: string[] = [];
  const seenGenerateKeys = new Set<string>();

  for (const line of differentials) {
    if (existingConditions.length + generateLabels.length >= maxTotal) break;

    const colonIdx = line.indexOf(':');
    const label = colonIdx > 0 ? line.slice(0, colonIdx).trim() : line.trim();
    if (!label) continue;

    const { parts, usedVs } = splitLabelTopLevel(label);
    const maxForThisLine = usedVs ? 2 : 1;
    let addedForThisLine = 0;

    for (const rawPart of parts) {
      if (addedForThisLine >= maxForThisLine) break;
      if (existingConditions.length + generateLabels.length >= maxTotal) break;

      if (matchesAnyCondition(matchers, rawPart)) continue;

      const cleaned = cleanGenerateLabel(rawPart);
      if (!cleaned) continue;

      // Re-check expanded label (e.g. 'pe' -> 'Pulmonary Embolism' if cached in Conditions)
      const expandedExisting = findMatchedCondition(matchers, cleaned);
      if (expandedExisting) {
        if (!seenConditionIds.has(expandedExisting.id)) {
          seenConditionIds.add(expandedExisting.id);
          existingConditions.push(expandedExisting);
        }
        continue;
      }

      const key = cleaned.toLowerCase();
      if (seenGenerateKeys.has(key)) continue;

      seenGenerateKeys.add(key);
      generateLabels.push(cleaned);
      addedForThisLine += 1;
    }
  }

  const combined: DifferentialConditionLink[] = [
    ...existingConditions.map((condition) => ({
      type: 'existing' as const,
      condition,
    })),
    ...generateLabels.map((label) => ({
      type: 'generate' as const,
      label,
    })),
  ];

  return combined.slice(0, maxTotal);
}

/**
 * Matches differential diagnosis lines from an Assessment Card against known
 * Condition refresher cards only, preserving first-seen order without duplicates.
 */
export function findMatchingConditionsForDifferentials(
  differentials: string[],
  allConditions: ClinicalConditionItem[],
  maxResults = 6
): ClinicalConditionItem[] {
  return buildDifferentialConditionLinks(differentials, allConditions, maxResults)
    .filter(
      (link): link is { type: 'existing'; condition: ClinicalConditionItem } =>
        link.type === 'existing'
    )
    .map((link) => link.condition);
}
