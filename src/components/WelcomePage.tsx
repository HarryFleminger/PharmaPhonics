import React from 'react';
import {
  Stethoscope,
  HeartPulse,
  FolderOpen,
  Skull,
  Camera,
  Volume2,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { Footer } from './Footer';
import { GlossaryText } from './ClinicalGlossary';

interface WelcomePageProps {
  latestVersion: string;
  hasUnreadUpdates: boolean;
  onOpenFeedback: () => void;
  onOpenUpdates: () => void;
  onClose: () => void;
}

export const WelcomePage: React.FC<WelcomePageProps> = ({
  latestVersion,
  hasUnreadUpdates,
  onOpenFeedback,
  onOpenUpdates,
  onClose,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Hero Banner */}
      <header className="bg-ambulance-green text-white border-b-4 border-nhs-warmYellow shadow-md">
        <div className="max-w-5xl mx-auto px-4 py-6 sm:px-6 sm:py-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="inline-flex items-center gap-2.5">
              <div className="p-2 bg-white/10 rounded-xl border border-white/20 flex items-center justify-center">
                <Stethoscope className="w-6 h-6 text-nhs-warmYellow" aria-hidden="true" />
              </div>
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-xl sm:text-2xl font-bold tracking-tight">MedSpeak</span>
                <span className="text-xs sm:text-sm font-medium text-emerald-100/95">
                  A Paramedic Learning Companion
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white text-ambulance-green hover:bg-emerald-50 text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to MedSpeak</span>
            </button>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            UK Paramedic Medication &amp; Assessment Study Tool
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-emerald-100/95 max-w-3xl leading-relaxed">
            Built for UK paramedics, EMT/AAPs, and student clinicians to search 999 assessments, UK
            NHS drugs, medical conditions, overdose doses, and multiple-med breakdowns.
          </p>
        </div>
      </header>

      {/* Main Feature Cards */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 sm:px-6 sm:py-8 space-y-6">
        {/* Section Heading */}
        <div className="flex items-center justify-between">
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500">
            How MedSpeak Works — 7 Core Study Tools
          </h2>
        </div>

        {/* Visual Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {/* 1. Pharmacology & Brand Breakdowns */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-ambulance-green flex items-center justify-center shrink-0">
                  <FolderOpen className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-ambulance-green">
                    1. Pharmacology &amp; Brand Breakdowns
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    UK Medications, Brands &amp; On-Scene Context
                  </h3>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                Browse <strong>100+ pre-loaded UK emergency and community medications</strong> across
                10 Quick Categories or search <strong>1,500+ UK BNF drugs and brands</strong>.
              </p>

              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>On-Scene Context:</strong> Plain-English summary of why a drug is
                    prescribed and key pre-hospital considerations (bleeding risks, masked
                    tachycardia, postural hypotension, hypoglycaemia).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>UK Brand &amp; Combination Breakdowns:</strong> Search brands like{' '}
                    <em>Trimbow</em>, <em>Symbicort</em>, <em>Zapain</em>, or <em>Co-codamol</em>{' '}
                    to expand every constituent generic drug card automatically.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* 2. Toxicity Mode & Overdose Calculator */}
          <div className="bg-white rounded-2xl border border-rose-200 p-5 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center shrink-0">
                  <Skull className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600">
                    2. Toxicology &amp; Overdose Study
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    Toxicity Mode &amp; Overdose Calculator
                  </h3>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                Tap <strong>Toxicity Mode</strong> on any medication card to switch into a
                high-alert overdose assessment view (with a quick <strong>Exit Tox Mode</strong>{' '}
                button in the header).
              </p>

              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-rose-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Live Tox Dose Calculator:</strong> Enter pill strength, quantity, and
                    patient weight to calculate total dose and weight-adjusted dose (auto-switching
                    between <code>mg/kg</code> and <code>mcg/kg</code>).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-rose-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Thresholds, Vital Signs &amp; TOXBASE:</strong> Compare against known
                    toxic thresholds, expected clinical overdose presentations, and 1-tap TOXBASE
                    links.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* 3. British English Pronunciation */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-nhs-blue flex items-center justify-center shrink-0">
                  <Volume2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-nhs-blue">
                    3. Handover Confidence
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    🇬🇧 British Pronunciation for Drugs &amp; Conditions
                  </h3>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                Build confidence pronouncing unfamiliar UK generic drugs, pharmaceutical salts, and
                complex medical conditions during hospital pre-alerts and handovers.
              </p>

              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-nhs-blue shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>UK Neural Voice Audio:</strong> Tap <strong>Listen</strong> on any{' '}
                    <strong>medication card or medical condition card</strong> (from{' '}
                    <em>Levetiracetam</em> to <em>Phaeochromocytoma</em> and{' '}
                    <em>Guillain-Barré</em>) to hear clear British English voice synthesis.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-nhs-blue shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Syllable-by-Syllable Phonetics:</strong> Both medication flashcards
                    (including full salts like <em>dipropionate</em>) and condition refreshers
                    highlight stressed syllables in CAPS (e.g. <code>/a-mee-OH-da-rone/</code> and{' '}
                    <code>/MOH-ter NYOOR-ohn dih-ZEEZ/</code>).
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* 4. Prescription Photo Scanner & Holistic Reviews */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-ambulance-green flex items-center justify-center shrink-0">
                  <Camera className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-ambulance-green">
                    4. Multi-Drug Vision &amp; Text AI
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    Multiple Meds Study &amp; Prescription Scanner
                  </h3>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                Tap <strong>Multiple Meds / Prescription</strong> next to the drug search bar to
                paste a medication list or snap a photo of a repeat prescription, discharge letter,
                or blister pack.
              </p>

              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Holistic Profile &amp; PII Scrubbing:</strong> Expands UK brand names
                    into their active ingredients, automatically scrubs patient identifiers from
                    pasted text locally, and summarises likely PMH and on-scene considerations.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Polypharmacy &amp; Overdose Red Flags:</strong> Highlights dangerous
                    drug-drug interactions, duplicate active ingredients across products, and
                    mixed-overdose vital sign/ECG red flags.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* 5. Pre-Hospital Scene Assessments */}
          <div className="bg-white rounded-2xl border border-emerald-200 p-5 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-ambulance-green flex items-center justify-center shrink-0">
                  <Stethoscope className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-ambulance-green">
                    5. Clinical Assessments
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    999 Call-Out Checklists &amp; Red Flags
                  </h3>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                Switch to the <strong>Assessments</strong> tab for concise, pocketbook-style{' '}
                <strong>Key Questions to Ask</strong>, <strong>Key Assessments to Make</strong>,
                and <strong>Red Flags</strong> without waffle or filler.
              </p>

              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Instant 999 Call-Outs:</strong> Browse{' '}
                    <strong>Common 999 Call-Outs</strong> and 7 clinical categories, or search UK
                    abbreviations (<code>cp</code>, <code>sob</code>, <code>tloc</code>,{' '}
                    <code>fast</code>, <code>dka</code>, <code>ces</code>) instantaneously with zero
                    API tokens.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Custom AI Checklists:</strong> Search any unlisted presentation or
                    informal description to preview and generate a locally cached pocketbook
                    checklist in seconds.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* 6. Conditions & Pathophysiology */}
          <div className="bg-white rounded-2xl border border-emerald-200 p-5 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-ambulance-green flex items-center justify-center shrink-0">
                  <HeartPulse className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-ambulance-green">
                    6. Conditions &amp; PMH
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    Condition Refreshers &amp; Cross-Links
                  </h3>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                Open the <strong>Conditions</strong> tab to quickly refresh{' '}
                <strong>Common Conditions</strong> or <strong>Uncommon &amp; Complex PMH</strong>{' '}
                (e.g. <em>Motor Neurone Disease (MND)</em>, <em>Addison&apos;s</em>, <em>PoTS</em>,
                or <em>Myasthenia Gravis</em>).
              </p>

              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Clear Clinical Breakdown:</strong> Covers What It Is, Pathophysiology,
                    Symptoms &amp; Typical Baseline (including patient devices and emergency cards),
                    Treatments, and Acute Complications in British NHS terminology.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Audio, Meds &amp; 999 Cross-Links:</strong> Hear British English
                    pronunciation, tap any <strong>Common Medication</strong> pill to open its BNF
                    card, or tap <strong>999 Assessment</strong> to jump straight to its bedside
                    checklist.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* 7. Interactive Study Upgrades (Jargon Bubbles & Shimmering Preview Cards) */}
          <div className="md:col-span-2 bg-white rounded-2xl border border-emerald-200 p-5 shadow-2xs">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-ambulance-green flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-ambulance-green">
                    7. Interactive Study Upgrades
                  </span>
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] font-extrabold uppercase bg-nhs-warmYellow text-slate-950">
                    New
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                  Plain-English Jargon Bubbles &amp; Shimmering AI Preview Cards
                </h3>
              </div>
            </div>

            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700">
              <li className="flex items-start gap-2 rounded-xl bg-slate-50 border border-slate-200/80 p-3">
                <CheckCircle2
                  className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  <strong>Tap-to-Define Jargon &amp; Acronyms:</strong> Subtly dotted medical
                  terms and UK acronyms across every tab open a plain-English definition bubble—try
                  tapping <GlossaryText text="hypovolaemia, NEWS2, or SOCRATES" /> right here.
                </span>
              </li>
              <li className="flex items-start gap-2 rounded-xl bg-slate-50 border border-slate-200/80 p-3">
                <CheckCircle2
                  className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  <strong>Tap or Press Enter ↵ to Generate:</strong> Whenever a medication,
                  condition, or 999 presentation isn&apos;t in the built-in library, an interactive
                  shimmering preview card appears—tap anywhere on the card or press{' '}
                  <code>Enter ↵</code> to generate it with Gemini AI.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Return Button */}
        <div className="pt-2 flex justify-center">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-ambulance-green hover:bg-emerald-800 text-white font-bold text-sm sm:text-base shadow-sm transition-all cursor-pointer active:scale-[0.99]"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
            <span>Back to MedSpeak</span>
          </button>
        </div>
      </main>

      <Footer
        isToxicityMode={false}
        latestVersion={latestVersion}
        hasUnreadUpdates={hasUnreadUpdates}
        onOpenFeedback={onOpenFeedback}
        onOpenUpdates={onOpenUpdates}
      />
    </div>
  );
};
