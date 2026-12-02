import { ClinicalConditionItem } from '../types/condition';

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

/**
 * Matches differential diagnosis lines from an Assessment Card (e.g.
 * `"ACS / STEMI: Central crushing pain..."`) against known Condition
 * refresher cards, prioritising matches in the label before `:` and
 * preserving first-seen order without duplicates.
 */
export function findMatchingConditionsForDifferentials(
  differentials: string[],
  allConditions: ClinicalConditionItem[],
  maxResults = 6
): ClinicalConditionItem[] {
  if (!differentials || differentials.length === 0 || allConditions.length === 0) {
    return [];
  }

  const matchers = allConditions.map(buildConditionMatchers);
  const matched: ClinicalConditionItem[] = [];
  const seenIds = new Set<string>();

  for (const line of differentials) {
    if (matched.length >= maxResults) break;

    const colonIdx = line.indexOf(':');
    const label = colonIdx > 0 ? line.slice(0, colonIdx).trim() : line.trim();
    const clue = colonIdx > 0 ? line.slice(colonIdx + 1).trim() : '';

    for (const matcher of matchers) {
      if (seenIds.has(matcher.condition.id)) continue;
      if (label && matchesSegment(matcher, label)) {
        seenIds.add(matcher.condition.id);
        matched.push(matcher.condition);
        if (matched.length >= maxResults) break;
      }
    }

    if (matched.length >= maxResults || !clue) continue;

    for (const matcher of matchers) {
      if (seenIds.has(matcher.condition.id)) continue;
      if (matchesSegment(matcher, clue)) {
        seenIds.add(matcher.condition.id);
        matched.push(matcher.condition);
        if (matched.length >= maxResults) break;
      }
    }
  }

  return matched;
}
