/**
 * MedSpeak Update Log (Changelog)
 *
 * HOW TO LOG A NEW UPDATE:
 * Add a new object at the VERY TOP of the `CHANGELOG_ENTRIES` array below.
 * The top entry is automatically treated as the latest version for the footer
 * badge and "unread update" dot.
 *
 * Example:
 * {
 *   version: 'v1.5',
 *   date: 'December 2026',
 *   title: 'Short Release Headline',
 *   summary: 'Optional 1-sentence summary of what changed.',
 *   items: [
 *     { badge: 'New Feature', text: 'What you added.' },
 *     { badge: 'Improvement', text: 'What got better.' },
 *     { badge: 'Fix', text: 'What bug was fixed.' },
 *   ],
 * }
 */

export type ChangelogBadge = 'New Feature' | 'Improvement' | 'Fix';

export interface ChangelogItem {
  badge: ChangelogBadge;
  text: string;
}

export interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  summary?: string;
  items: ChangelogItem[];
}

export const CHANGELOG_SEEN_STORAGE_KEY = 'medspeak_last_seen_changelog_version';

export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    version: 'v1.11',
    date: 'December 2026',
    title: 'Combined Split Search',
    summary:
      'Search both 999 Assessments and Condition Refreshers at the same time in widescreen Split View.',
    items: [
      {
        badge: 'New Feature',
        text: 'Click "Combine Search" in Split View to merge both search bars into a single unified search with live match counts.',
      },
      {
        badge: 'Improvement',
        text: 'Picking any item from Browse Assessments or Browse Conditions while synced also searches the other side and scrolls cleanly to the top of both panes.',
      },
    ],
  },
  {
    version: 'v1.10',
    date: 'December 2026',
    title: 'Widescreen Split View & Resizable Panes',
    summary:
      'Added a side-by-side Assessments & Conditions workspace for iPad landscape and desktop screens, keeping mobile layouts unchanged.',
    items: [
      {
        badge: 'New Feature',
        text: 'Full-width Split View on widescreens (≥ 1024px) showing 999 Assessments and Condition Refreshers side by side.',
      },
      {
        badge: 'New Feature',
        text: 'Compact 4-way widescreen switcher (Medications | Assessments | Split | Conditions) to toggle between split and solo views.',
      },
      {
        badge: 'New Feature',
        text: 'Draggable vertical divider with a dynamically centered grip pill to resize panes—or drag to either edge to maximise one side.',
      },
    ],
  },
  {
    version: 'v1.9',
    date: 'December 2026',
    title: 'Colour-Coded Sections & Adaptive Sub-Card Layout',
    summary:
      'Gave Assessments, Conditions, and Medications distinct colour identities, clearer search cues, and a tighter 2×2 desktop card grid with zero dead whitespace.',
    items: [
      {
        badge: 'New Feature',
        text: 'Distinct colour themes and section header strips across all three tools: Ambulance Green for 999 Clinical Assessments, NHS Blue for Condition Refreshers, and Warm Amber for UK BNF Medications (keeping Crimson Rose exclusively for Toxicity Mode).',
      },
      {
        badge: 'Improvement',
        text: 'Context-aware "How to Use MedSpeak" guide and Quick Categories shortcuts that automatically adapt to the active section, plus clearer 999 call-out vs condition search wording.',
      },
      {
        badge: 'Improvement',
        text: 'Updated cross-section pills to match their destination colours—with instant NHS Sky Blue pills for local Conditions and distinct Purple "AI" pills for live-generated Conditions under What Could This Be?.',
      },
      {
        badge: 'Improvement',
        text: 'Redesigned Assessment and Condition sub-cards into a uniform adaptive 2×2 desktop grid so lower cards tuck cleanly beneath shorter cards above them without unnecessary scrolling.',
      },
    ],
  },
  {
    version: 'v1.8',
    date: 'December 2026',
    title: 'Swipe-to-Flip "Why?" Clinical Reasoning Cards',
    summary:
      'Every 999 Assessment sub-card now flips 180° to explain the clinical reasoning behind what we ask, what we check, red flags, and differential traps.',
    items: [
      {
        badge: 'New Feature',
        text: 'Swipe left/right (or tap "Why?") on Key Questions, Key Assessments, Red Flags, and What Could This Be? across all 26 pre-loaded assessments to flip for point-by-point pathophysiology and clinical traps.',
      },
      {
        badge: 'New Feature',
        text: 'Custom AI-generated 999 Assessments now automatically generate matching "Why?" clinical reasoning and differentiation pearls on the back of every card.',
      },
      {
        badge: 'Improvement',
        text: 'Added explicit "MedSpeak is for learning only" and dedicated Toxicity Mode clinical-use disclaimers.',
      },
    ],
  },
  {
    version: 'v1.7',
    date: 'December 2026',
    title: 'Smart Differentials & One-Tap Condition Links',
    summary:
      'Assessment cards now surface key differentials and clinical mimics—with clickable pills to open matching Condition refreshers instantly or generate new ones with AI.',
    items: [
      {
        badge: 'New Feature',
        text: 'Smart Differentials section on every 999 Assessment card—automatically adapting between "What Could This Be?" for broad symptoms (e.g. Chest Pain) and "What Else Could It Be?" mimics for specific diagnoses (e.g. Suspected PE).',
      },
      {
        badge: 'New Feature',
        text: 'One-tap Condition Refresher pills beneath differentials: tap green pills to jump straight to pre-built or cached Conditions, or tap dashed AI pills to generate a new refresher live in the Conditions tab.',
      },
      {
        badge: 'New Feature',
        text: 'Added a Trauma & Injuries Quick Category in Conditions covering 7 common UK pre-hospital traumas (#NOF, TBI, Pneumothorax, Spinal Cord Injury, Pelvic & Long-Bone Fractures, Burns, and Haemorrhagic Shock).',
      },
    ],
  },
  {
    version: 'v1.6',
    date: 'November 2026',
    title: 'Interactive Shimmering AI Preview Cards',
    summary:
      'Replaced plain empty-search messages with eye-catching live preview cards so generating new AI Assessments, Conditions, and Medications feels instant and effortless.',
    items: [
      {
        badge: 'New Feature',
        text: 'Shimmering boilerplate preview cards across Assessments, Conditions, and Medications—tap anywhere on the card or press Enter ↵ to generate with Gemini AI.',
      },
      {
        badge: 'Improvement',
        text: 'Added a quick "Generate ↵" shortcut pill directly inside the search bar whenever a search has no local matches.',
      },
      {
        badge: 'Fix',
        text: 'Fixed AI medication lookups so typos, rough inputs, or colloquial terms resolve to the closest real UK BNF drug or UK brand without creating a fictional parent brand card.',
      },
    ],
  },
  {
    version: 'v1.5',
    date: 'November 2026',
    title: 'Plain-English Jargon & Acronym Definitions',
    summary:
      'Tap any subtly underlined medical term or clinical acronym across Medications, Assessments, and Conditions for an instant plain-English explanation.',
    items: [
      {
        badge: 'New Feature',
        text: 'Interactive glossary bubbles across drug flashcards, prescription breakdowns, 999 assessments, and condition refreshers—explaining medical jargon and UK clinical acronyms in plain English.',
      },
      {
        badge: 'Improvement',
        text: 'Updated header catchline to "A Paramedic Learning Companion" and fixed bold heading highlights on longer condition and assessment bullets.',
      },
    ],
  },
  {
    version: 'v1.4',
    date: 'November 2026',
    title: 'Medical Conditions, Brand Breakdowns & Feedback',
    summary:
      'Added dedicated UK medical condition refreshers, multi-ingredient brand breakdowns, and an in-app way to share feedback and follow new releases.',
    items: [
      {
        badge: 'New Feature',
        text: 'Conditions section with UK NHS pathophysiology, baseline expectations, treatments, acute complications, and pronunciations.',
      },
      {
        badge: 'New Feature',
        text: 'UK brand and combination product breakdowns (e.g. Trimbow, Symbicort, Co-codamol) showing every constituent generic drug card.',
      },
      {
        badge: 'New Feature',
        text: 'Redesigned footer with anonymous Feedback submission and this Update Log.',
      },
    ],
  },
  {
    version: 'v1.3',
    date: 'November 2026',
    title: '999 Clinical Assessments & Paste Med List',
    summary:
      'Launched rapid pocketbook assessment checklists alongside text-paste medication breakdowns and smoother Toxicity Mode controls.',
    items: [
      {
        badge: 'New Feature',
        text: 'Assessments tab with primary/secondary survey checklists, history questions, and red flags.',
      },
      {
        badge: 'New Feature',
        text: 'Paste Med List tab inside the prescription drawer with automatic local PII scrubbing before AI extraction.',
      },
      {
        badge: 'Improvement',
        text: 'Moved the Toxicity Mode toggle onto drug cards with scroll-position preservation and added a header exit button.',
      },
    ],
  },
  {
    version: 'v1.2',
    date: 'November 2026',
    title: 'Overdose Toxicity Mode & Prescription Scanner',
    summary:
      'Introduced Toxbase-aligned overdose thresholds, an ingested dose calculator, and photo prescription summaries.',
    items: [
      {
        badge: 'New Feature',
        text: 'Toxicity Mode with toxic thresholds, expected clinical signs, and a live mg/mcg ingested dose per kg calculator.',
      },
      {
        badge: 'New Feature',
        text: 'Upload Photo prescription scanner returning concise patient PMH, on-scene cues, interactions, and overdose red flags.',
      },
    ],
  },
];

export const LATEST_CHANGELOG_VERSION = CHANGELOG_ENTRIES[0]?.version ?? 'v1.0';
