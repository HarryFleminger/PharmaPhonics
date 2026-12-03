export type AssessmentPresentationType = 'symptom' | 'condition';

/**
 * Structured pre-hospital clinical assessment checklist for a medical condition or
 * common 999 ambulance call-out presentation.
 */
export interface ClinicalAssessmentItem {
  id: string;
  /** Primary presentation / call-out title (e.g. "Chest Pain", "Difficulty Breathing / SOB") */
  title: string;
  /** System or call-out category (e.g. "Cardiovascular", "Respiratory", "Abdominal & GI") */
  category: string;
  /** Whether the prompt is a broad presenting symptom or a specific suspected condition */
  presentationType: AssessmentPresentationType;
  /** Common UK pre-hospital abbreviations & synonyms for instant local search */
  aliases: string[];
  /** Focused SOCRATES/SOCATE/ROS questions to ask */
  keyQuestions: string[];
  /** Direct bedside assessments & primary/secondary survey checks */
  keyAssessments: string[];
  /** Key differentials ("What Could This Be?") or clinical mimics ("What Else Could It Be?") */
  differentials: string[];
  /** High-risk red flags requiring urgent escalation */
  redFlags: string[];
  /** Optional point-by-point clinical rationale for flipping "Key Questions to Ask" */
  whyQuestions?: string[];
  /** Optional point-by-point clinical rationale for flipping "Key Assessments to Make" */
  whyAssessments?: string[];
  /** Optional point-by-point pathophysiology / escalation rationale for flipping "Red Flags" */
  whyRedFlags?: string[];
  /** Optional clinical traps & differentiation pearls for flipping "What Could This Be?" */
  whyDifferentials?: string[];
}
