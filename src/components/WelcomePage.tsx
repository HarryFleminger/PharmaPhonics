import React, { useEffect, useState } from 'react';
import {
  Stethoscope,
  HeartPulse,
  FolderOpen,
  Skull,
  Camera,
  Volume2,
  ArrowLeft,
  CheckCircle2,
  BookOpen,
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
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const handleScroll = () => {
      setIsAtTop(window.scrollY <= 2);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Hero Banner — sticky when at scroll top so iOS status bar/notch matches Header.tsx */}
      <header
        className={`bg-ambulance-green text-white border-b-4 border-nhs-warmYellow shadow-md z-30 ${
          isAtTop ? 'sticky top-0' : ''
        }`}
      >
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
                10 Quick Categories or search{' '}
                <GlossaryText text="1,500+ UK BNF drugs and brands." />
              </p>

              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>On-Scene Context:</strong>{' '}
                    <GlossaryText text="Plain-English summary of why a drug is prescribed and key pre-hospital considerations (bleeding risks, masked tachycardia, postural hypotension, hypoglycaemia)." />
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
                    <strong>Thresholds, Vital Signs &amp; TOXBASE:</strong>{' '}
                    <GlossaryText text="Compare against known toxic thresholds, expected clinical overdose presentations, and 1-tap TOXBASE links." />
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
                    <strong>Holistic Profile &amp; Privacy Guard:</strong>{' '}
                    <GlossaryText text="Expands UK brand names into their active ingredients, scrubs patient identifiers locally from pasted text, and summarises likely PMH and on-scene considerations." />
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Polypharmacy &amp; Overdose Red Flags:</strong>{' '}
                    <GlossaryText text="Highlights dangerous drug-drug interactions, duplicate active ingredients across products, and mixed-overdose vital sign or ECG red flags." />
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
                    <strong>Common 999 Call-Outs</strong> and 7 clinical categories, or{' '}
                    <GlossaryText text="search UK abbreviations (CP, SOB, TLOC, FAST, DKA, CES) instantaneously." />
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Swipe-to-Flip &ldquo;Why?&rdquo; Cards:</strong> Swipe sideways or tap{' '}
                    <strong>Why?</strong> on any assessment box (questions, checks, red flags, or
                    differentials) to flip it for the clinical reasoning and look-alike traps.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Custom AI Checklists:</strong> Search any unlisted presentation,
                    symptom, or informal description to generate a pocketbook checklist with full
                    clinical reasoning in seconds.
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
                (e.g. <GlossaryText text="MND, Addison's, PoTS, or Myasthenia Gravis" />).
              </p>

              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Clear Clinical Breakdown:</strong>{' '}
                    <GlossaryText text="Covers What It Is, Pathophysiology, Symptoms & Typical Baseline (including devices and NHS emergency cards), Treatments, and Acute Complications in UK NHS terminology." />
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Audio, Meds &amp; 999 Cross-Links:</strong>{' '}
                    <GlossaryText text="Hear British English pronunciation, tap any Common Medication pill to open its BNF card, or tap 999 Assessment to jump straight to its bedside checklist." />
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* 7. Tap-to-Define Jargon & LAS / NHS Abbreviations */}
          <div className="bg-white rounded-2xl border border-emerald-200 p-5 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-ambulance-green flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-ambulance-green">
                      7. Plain-English Clinical Glossary
                    </span>
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] font-extrabold uppercase bg-nhs-warmYellow text-slate-950">
                      New
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    Tap-to-Define Jargon &amp; LAS / NHS Abbreviations
                  </h3>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                <GlossaryText text="Spot any subtly dotted medical term or UK LAS / NHS acronym across MedSpeak? Tap it to open an instant plain-English definition bubble." />
              </p>

              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Instant Plain-English Bubbles:</strong> Works across Medications,
                    Prescription scans, Assessments, and Conditions without losing your place.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Try It Right Here:</strong> Tap{' '}
                    <GlossaryText text="hypovolaemia, NEWS2, SOCRATES, ATMIST, ASHICE, ReSPECT, ROSC, or CES" />{' '}
                    for instant plain-English explanations and full expansions.
                  </span>
                </li>
              </ul>
            </div>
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
