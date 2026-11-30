import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageSquare,
  Send,
  X,
} from 'lucide-react';
import { FeedbackCategory, submitFeedback } from '../services/analyticsService';

interface FeedbackModalProps {
  isOpen: boolean;
  isToxicityMode?: boolean;
  activeSection: 'medications' | 'assessments' | 'conditions' | 'guide';
  onClose: () => void;
}

const FEEDBACK_CATEGORIES: Array<{ id: FeedbackCategory; label: string }> = [
  { id: 'feature_request', label: 'Feature Idea' },
  { id: 'bug', label: 'Bug / Issue' },
  { id: 'clinical_content', label: 'Clinical / Drug Info' },
  { id: 'general', label: 'General' },
];

const MAX_FEEDBACK_LENGTH = 1000;

export const FeedbackModal: React.FC<FeedbackModalProps> = ({
  isOpen,
  isToxicityMode = false,
  activeSection,
  onClose,
}) => {
  const [category, setCategory] = useState<FeedbackCategory>('feature_request');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    setCategory('feature_request');
    setMessage('');
    setIsSubmitting(false);
    setErrorMessage(null);
    setIsSubmitted(false);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) return null;

  const trimmedLength = message.trim().length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (trimmedLength < 3) {
      setErrorMessage('Please enter a brief message before sending.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    const result = await submitFeedback({
      category,
      message,
      activeSection,
    });

    setIsSubmitting(false);

    if (result.ok) {
      setIsSubmitted(true);
      return;
    }

    setErrorMessage(
      result.rateLimited
        ? 'Too many feedback submissions right now — please wait a minute and try again.'
        : 'Could not send feedback right now. Please check your connection and try again.'
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="feedback-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn"
      onClick={() => {
        if (!isSubmitting) onClose();
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden"
      >
        {/* Top Accent Banner */}
        <div
          className={`px-5 py-4 flex items-center justify-between gap-3 border-b ${
            isToxicityMode
              ? 'bg-rose-50 border-rose-200 text-rose-950'
              : 'bg-emerald-50 border-emerald-200 text-emerald-950'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`p-2 rounded-xl flex items-center justify-center shrink-0 ${
                isToxicityMode
                  ? 'bg-rose-100 text-rose-700 border border-rose-300/80'
                  : 'bg-emerald-100 text-ambulance-green border border-emerald-300/80'
              }`}
            >
              <MessageSquare className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                id="feedback-modal-title"
                className="text-base sm:text-lg font-bold tracking-tight"
              >
                Send Feedback
              </h2>
              <p className="text-xs text-slate-600">
                Help shape what gets built next in MedSpeak
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close feedback modal"
            className="p-1.5 rounded-lg transition-colors cursor-pointer text-slate-400 hover:text-slate-700 hover:bg-black/5 disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        {isSubmitted ? (
          <div className="p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-ambulance-green flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Thank you for helping improve MedSpeak!
              </h3>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                Your feedback has been logged and will be reviewed for upcoming updates.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setMessage('');
                  setErrorMessage(null);
                  setIsSubmitted(false);
                }}
                className="px-4 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-sm font-semibold transition-colors cursor-pointer"
              >
                Send Another
              </button>
              <button
                type="button"
                onClick={onClose}
                className={`px-5 py-2 rounded-xl text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer ${
                  isToxicityMode
                    ? 'bg-rose-600 hover:bg-rose-700'
                    : 'bg-ambulance-green hover:bg-emerald-800'
                }`}
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={(e) => void handleSubmit(e)} className="p-5 sm:p-6 space-y-4">
            {/* Category Pills */}
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Feedback Type
              </span>
              <div className="flex flex-wrap gap-1.5">
                {FEEDBACK_CATEGORIES.map((item) => {
                  const isActive = category === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCategory(item.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        isActive
                          ? isToxicityMode
                            ? 'bg-rose-600 text-white border-rose-600 shadow-2xs'
                            : 'bg-ambulance-green text-white border-ambulance-green shadow-2xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Free-text Message */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="medspeak-feedback-textarea"
                  className="text-xs font-bold uppercase tracking-wider text-slate-500"
                >
                  Your Message
                </label>
                <span className="text-[11px] font-mono text-slate-400">
                  {message.length}/{MAX_FEEDBACK_LENGTH}
                </span>
              </div>
              <textarea
                id="medspeak-feedback-textarea"
                rows={4}
                maxLength={MAX_FEEDBACK_LENGTH}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                }}
                placeholder="Share feature ideas, missing UK drugs or assessments, clinical corrections, or any bugs you spotted..."
                className={`w-full rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 transition-colors ${
                  isToxicityMode
                    ? 'focus:border-rose-500 focus:ring-rose-500/20'
                    : 'focus:border-ambulance-green focus:ring-emerald-600/20'
                }`}
              />
              <p className="mt-1.5 text-[11px] text-slate-500">
                Sent anonymously — please do not include any identifiable patient details.
              </p>
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-900"
              >
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || trimmedLength === 0}
                className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-white shadow-sm transition-all cursor-pointer active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed ${
                  isToxicityMode
                    ? 'bg-rose-600 hover:bg-rose-700'
                    : 'bg-ambulance-green hover:bg-emerald-800'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Feedback</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
