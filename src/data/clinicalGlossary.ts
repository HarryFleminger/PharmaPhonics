/**
 * UK Pre-Hospital Clinical Jargon & Acronym Glossary
 *
 * Powers subtle interactive definitions across MedSpeak (Medications, Prescription
 * Scanner, Assessments, and Conditions). Acronyms default to case-sensitive matching
 * so units like "ms" (milliseconds) never false-match "MS" (Multiple Sclerosis).
 */

export interface GlossaryEntry {
  /** Canonical term title displayed in the floating bubble header */
  term: string;
  /** Full expansion if the term is an acronym or clinical abbreviation */
  expansion?: string;
  /** Concise plain-English explanation tailored to UK paramedics & students */
  definition: string;
  /** Exact surface strings matched in clinical text */
  patterns: string[];
  /** Require exact uppercase/mixed-case match (recommended for acronyms) */
  caseSensitive?: boolean;
}

export type GlossarySegment =
  | { type: 'text'; value: string }
  | { type: 'term'; value: string; entry: GlossaryEntry };

export const CLINICAL_GLOSSARY: GlossaryEntry[] = [
  // =========================================================================
  // 1. 999 ASSESSMENT FRAMEWORKS, OBSERVATIONS & UK NHS ACRONYMS
  // =========================================================================
  {
    term: 'cABCDE',
    expansion: 'Catastrophic Haemorrhage, Airway, Breathing, Circulation, Disability, Exposure',
    definition:
      'The structured trauma primary survey — life-threatening external bleeding is controlled before moving through airway, breathing, circulation, neurology, and full exposure.',
    patterns: ['cABCDE'],
    caseSensitive: true,
  },
  {
    term: 'ABCDE',
    expansion: 'Airway, Breathing, Circulation, Disability, Exposure',
    definition:
      'The step-by-step primary survey used to spot and treat the most immediately life-threatening problems first.',
    patterns: ['ABCDE'],
    caseSensitive: true,
  },
  {
    term: 'NEWS2',
    expansion: 'National Early Warning Score 2',
    definition:
      'The standard NHS scoring system using 6 observations (RR, SpO₂, BP, HR, consciousness, temperature) plus oxygen use to detect acute illness and sepsis early.',
    patterns: ['NEWS2'],
    caseSensitive: true,
  },
  {
    term: 'GCS',
    expansion: 'Glasgow Coma Scale',
    definition:
      'A 3-to-15 neurological score measuring Eye opening (1–4), Verbal response (1–5), and Motor response (1–6) to track level of consciousness.',
    patterns: ['GCS'],
    caseSensitive: true,
  },
  {
    term: 'AVPU',
    expansion: 'Alert, Voice, Pain, Unresponsive',
    definition:
      'A rapid bedside check of responsiveness: Alert, responds to Voice, responds to Pain, or Unresponsive.',
    patterns: ['AVPU'],
    caseSensitive: true,
  },
  {
    term: 'CVPU',
    expansion: 'Alert, New Confusion, Voice, Pain, Unresponsive',
    definition:
      'The NEWS2 consciousness scale (ACVPU) — highlights new-onset confusion as an early red flag for sepsis or acute deterioration.',
    patterns: ['CVPU', 'ACVPU'],
    caseSensitive: true,
  },
  {
    term: 'FAST',
    expansion: 'Face, Arms, Speech, Time',
    definition:
      'The rapid stroke screening check: facial droop, arm weakness/drift, slurred or muddled speech, and exact time last seen well.',
    patterns: ['FAST'],
    caseSensitive: true,
  },
  {
    term: 'SOCRATES',
    expansion: 'Site, Onset, Character, Radiation, Associated, Timing, Exacerbating/Relieving, Severity',
    definition:
      'Structured pain-history mnemonic used to explore chest, abdominal, headache, and musculoskeletal pain thoroughly.',
    patterns: ['SOCRATES'],
    caseSensitive: true,
  },
  {
    term: 'ATMIST',
    expansion: 'Age, Time, Mechanism, Injuries, Signs, Treatments',
    definition:
      'The standard UK ambulance handover format used when pre-alerting or handing over trauma and time-critical patients.',
    patterns: ['ATMIST'],
    caseSensitive: true,
  },
  {
    term: 'TWELVE',
    expansion: 'Trachea, Wounds, Emphysema, Laryngeal crepitus, Venous engorgement, Exclude chest threats',
    definition:
      'Memory aid for a focused chest trauma exam to rule out tension pneumothorax, open chest wounds, flail chest, and massive haemothorax.',
    patterns: ['TWELVE'],
    caseSensitive: true,
  },
  {
    term: 'HATT',
    expansion: 'How, Area (%TBSA), Time, Temperature',
    definition:
      'Quick mnemonic for burns history: How it happened, body surface Area burned, Time of burn, and Temperature/smoke exposure.',
    patterns: ['HATT'],
    caseSensitive: true,
  },
  {
    term: 'TECP',
    expansion: 'Trimester, EDD, Complications, Previous births',
    definition:
      'Quick obstetric history prompt covering pregnancy stage, expected due date, scan/pregnancy complications, and previous deliveries.',
    patterns: ['TECP'],
    caseSensitive: true,
  },
  {
    term: 'PAT',
    expansion: 'Paediatric Assessment Triangle',
    definition:
      'A quick "from-the-doorway" visual check of a child’s Appearance, Work of Breathing, and Circulation to skin before touching them.',
    patterns: ['PAT'],
    caseSensitive: true,
  },
  {
    term: 'APGAR',
    expansion: 'Appearance, Pulse, Grimace, Activity, Respiration',
    definition:
      'A 0-to-10 score taken at 1 and 5 minutes after birth to check how well a newborn is transitioning outside the womb.',
    patterns: ['APGAR'],
    caseSensitive: true,
  },
  {
    term: 'AMTS',
    expansion: 'Abbreviated Mental Test Score',
    definition:
      'A brief 4- or 10-question memory and orientation check (e.g. age, year, address, recall) used to screen for confusion or cognitive impairment.',
    patterns: ['AMTS10', 'AMTS'],
    caseSensitive: true,
  },
  {
    term: '4AT',
    expansion: '4 A’s Test (Delirium Screening Tool)',
    definition:
      'A fast bedside screening tool checking Alertness, AMT4 orientation, Attention (months backwards), and Acute fluctuation to spot delirium.',
    patterns: ['4AT'],
    caseSensitive: true,
  },
  {
    term: 'WOB',
    expansion: 'Work of Breathing',
    definition:
      'How hard someone is working to breathe — signs include fast breathing, using neck/shoulder muscles, sitting upright, or speaking only single words.',
    patterns: ['WOB'],
    caseSensitive: true,
  },
  {
    term: 'RR',
    expansion: 'Respiratory Rate',
    definition:
      'Number of breaths per minute. One of the earliest and most sensitive vital signs to rise when a patient is unwell or deteriorating.',
    patterns: ['RR'],
    caseSensitive: true,
  },
  {
    term: 'HR',
    expansion: 'Heart Rate',
    definition:
      'Heartbeats per minute (normal adult resting range is roughly 60–100 bpm).',
    patterns: ['HR'],
    caseSensitive: true,
  },
  {
    term: 'SBP',
    expansion: 'Systolic Blood Pressure',
    definition:
      'The top blood pressure number, showing pressure in the arteries when the heart squeezes. Under 90 mmHg usually flags shock.',
    patterns: ['SBP'],
    caseSensitive: true,
  },
  {
    term: 'BP',
    expansion: 'Blood Pressure',
    definition:
      'Force of blood pushing against artery walls (systolic over diastolic, measured in mmHg).',
    patterns: ['BP', 'BPs'],
    caseSensitive: true,
  },
  {
    term: 'SpO₂',
    expansion: 'Peripheral Oxygen Saturation',
    definition:
      'Percentage of haemoglobin carrying oxygen measured by a pulse oximeter (typically 94–98% in healthy adults, or 88–92% target in CO₂-retaining COPD).',
    patterns: ['SpO₂', 'SpO2'],
    caseSensitive: true,
  },
  {
    term: 'EtCO₂',
    expansion: 'End-Tidal Carbon Dioxide',
    definition:
      'Carbon dioxide level at the very end of an exhaled breath (normal 4.0–5.5 kPa / 30–41 mmHg), showing how effectively a patient is ventilating.',
    patterns: ['EtCO₂', 'EtCO2'],
    caseSensitive: true,
  },
  {
    term: 'PaCO₂',
    expansion: 'Arterial Partial Pressure of Carbon Dioxide',
    definition:
      'Amount of carbon dioxide dissolved in arterial blood. Rising PaCO₂ means the lungs are failing to blow off CO₂ effectively.',
    patterns: ['PaCO₂', 'PaCO2'],
    caseSensitive: true,
  },
  {
    term: 'CO₂',
    expansion: 'Carbon Dioxide',
    definition:
      'Waste gas produced by the body’s cells and cleared by breathing out. Retention makes the blood acidic and causes drowsiness.',
    patterns: ['CO₂', 'CO2'],
    caseSensitive: true,
  },
  {
    term: 'O₂',
    expansion: 'Oxygen',
    definition:
      'Supplemental oxygen therapy given to correct low blood oxygen levels.',
    patterns: ['O₂', 'O2'],
    caseSensitive: true,
  },
  {
    term: 'BM',
    expansion: 'Blood Glucose (Capillary Fingerprick Test)',
    definition:
      'UK clinical shorthand (from Boehringer Mannheim test strips) for a fingerprick blood sugar reading in mmol/L (normal ~4–7.8 mmol/L).',
    patterns: ['BM'],
    caseSensitive: true,
  },
  {
    term: 'CRT-D',
    expansion: 'Cardiac Resynchronisation Therapy Defibrillator',
    definition:
      'An implanted pacemaker-defibrillator that synchronises both lower heart chambers and can deliver a shock for dangerous heart rhythms.',
    patterns: ['CRT-D'],
    caseSensitive: true,
  },
  {
    term: 'CRT',
    expansion: 'Capillary Refill Time',
    definition:
      'Seconds it takes for colour to return to a pressed fingertip or chest wall (normal <2 seconds). Prolonged CRT suggests poor blood flow or shock.',
    patterns: ['CRT'],
    caseSensitive: true,
  },
  {
    term: 'PEARL / PERRLA',
    expansion: 'Pupils Equal And (Round,) Reactive to Light (and Accommodation)',
    definition:
      'Normal eye check finding meaning both pupils are the same size, round, and shrink normally when a torch shines into them.',
    patterns: ['PERRLA', 'PERRL', 'PEARL'],
    caseSensitive: true,
  },
  {
    term: 'TLOC / T-LOC',
    expansion: 'Transient Loss of Consciousness',
    definition:
      'A brief blackout or faint with spontaneous recovery — can be harmless (vasovagal faint) or a warning sign of a serious heart rhythm problem.',
    patterns: ['T-LOC', 'TLOC'],
    caseSensitive: true,
  },
  {
    term: 'LOC',
    expansion: 'Loss of Consciousness',
    definition:
      'A period where the patient blacks out or is completely unaware of their surroundings.',
    patterns: ['LOC'],
    caseSensitive: true,
  },
  {
    term: 'ROS',
    expansion: 'Review of Systems',
    definition:
      'Quickly asking about symptoms across other body systems (chest, breathing, tummy, urinary, neuro) so hidden clues aren’t missed.',
    patterns: ['ROS'],
    caseSensitive: true,
  },
  {
    term: 'PMH',
    expansion: 'Past Medical History',
    definition:
      'A patient’s existing diagnosed medical conditions, surgeries, and long-term health background.',
    patterns: ['PMH'],
    caseSensitive: true,
  },
  {
    term: 'ITU / ICU',
    expansion: 'Intensive Therapy / Intensive Care Unit',
    definition:
      'Hospital critical care ward providing organ support (such as mechanical ventilation) for the sickest patients.',
    patterns: ['ITU', 'ICU'],
    caseSensitive: true,
  },
  {
    term: 'A&E / ED',
    expansion: 'Accident & Emergency / Emergency Department',
    definition:
      'Hospital Emergency Department receiving urgent and life-threatening 999 presentations.',
    patterns: ['A&E', 'ED'],
    caseSensitive: true,
  },
  {
    term: 'MDT',
    expansion: 'Multidisciplinary Team',
    definition:
      'A coordinated group of different healthcare professionals (doctors, nurses, therapists, dietitians, paramedics) managing a patient’s care.',
    patterns: ['MDT'],
    caseSensitive: true,
  },
  {
    term: 'MCA',
    expansion: 'Mental Capacity Act 2005',
    definition:
      'UK law governing how clinicians assess if a person can understand, retain, weigh up, and communicate a specific decision (like refusing transport).',
    patterns: ['MCA'],
    caseSensitive: true,
  },
  {
    term: 'DNACPR',
    expansion: 'Do Not Attempt Cardiopulmonary Resuscitation',
    definition:
      'A clinical decision recorded in advance stating chest compressions and resuscitation should not be attempted if the heart stops. Other care still continues.',
    patterns: ['DNACPR'],
    caseSensitive: true,
  },
  {
    term: 'ReSPECT',
    expansion: 'Recommended Summary Plan for Emergency Care and Treatment',
    definition:
      'An NHS form recording a person’s preferences and clinical recommendations for emergency care, hospital admission, and resuscitation.',
    patterns: ['ReSPECT'],
    caseSensitive: true,
  },
  {
    term: 'JRCALC',
    expansion: 'Joint Royal Colleges Ambulance Liaison Committee',
    definition:
      'The UK national clinical practice guidelines that set ambulance service drug doses, assessment standards, and treatment protocols.',
    patterns: ['JRCALC'],
    caseSensitive: true,
  },
  {
    term: 'BNF',
    expansion: 'British National Formulary',
    definition:
      'The official UK reference guide listing all prescribed medicines, generic names, doses, side effects, and interactions.',
    patterns: ['BNF'],
    caseSensitive: true,
  },
  {
    term: 'NICE',
    expansion: 'National Institute for Health and Care Excellence',
    definition:
      'The UK body that publishes evidence-based clinical guidelines used across the NHS.',
    patterns: ['NICE'],
    caseSensitive: true,
  },
  {
    term: 'TOXBASE',
    expansion: 'UK National Poisons Information Service Database',
    definition:
      'The official NHS poisoning and overdose clinical guidance database used to check toxic thresholds and emergency management.',
    patterns: ['TOXBASE'],
    caseSensitive: true,
  },
  {
    term: 'ALS',
    expansion: 'Advanced Life Support',
    definition:
      'Resuscitation Council UK guidelines for cardiac arrest management involving defibrillation, airway care, IV/IO access, and resuscitation drugs.',
    patterns: ['ALS'],
    caseSensitive: true,
  },
  {
    term: 'LAS',
    expansion: 'London Ambulance Service',
    definition:
      'The NHS ambulance trust serving Greater London — many UK ambulance abbreviations, patient pathways, and crew grade titles follow LAS and NHS England conventions.',
    patterns: ['LAS'],
    caseSensitive: true,
  },
  {
    term: 'NHS',
    expansion: 'National Health Service',
    definition:
      'The UK’s publicly funded healthcare system covering 999 ambulance trusts, GPs, urgent treatment centres, and hospital services.',
    patterns: ['NHS'],
    caseSensitive: true,
  },
  {
    term: 'EMT',
    expansion: 'Emergency Medical Technician',
    definition:
      'Pre-hospital ambulance clinician trained in primary/secondary assessment, BLS, airway adjuncts, and core emergency drugs alongside paramedics.',
    patterns: ['EMTs', 'EMT'],
    caseSensitive: true,
  },
  {
    term: 'AAP',
    expansion: 'Associate Ambulance Practitioner',
    definition:
      'Level 4 ambulance clinician role (commonly used alongside EMT) trained in emergency clinical assessment, observations, and core pre-hospital interventions.',
    patterns: ['AAPs', 'AAP'],
    caseSensitive: true,
  },
  {
    term: 'ECA',
    expansion: 'Emergency Care Assistant',
    definition:
      'Ambulance crew clinician supporting paramedics and EMTs with observations, CPR, defibrillation, trauma care, and safe driving/extraction.',
    patterns: ['ECAs', 'ECA'],
    caseSensitive: true,
  },
  {
    term: 'NQP',
    expansion: 'Newly Qualified Paramedic',
    definition:
      'Registered paramedic in their first 1–2 years post-registration, completing supervised consolidation and clinical support.',
    patterns: ['NQPs', 'NQP'],
    caseSensitive: true,
  },
  {
    term: 'APP',
    expansion: 'Advanced Paramedic Practitioner',
    definition:
      'Senior specialist paramedic (in Urgent Care or Critical Care, APP-UC / APP-CC) with advanced prescribing, diagnostics, or critical care interventions.',
    patterns: ['APP-CC', 'APP-UC', 'APP'],
    caseSensitive: true,
  },
  {
    term: 'HEMS',
    expansion: 'Helicopter Emergency Medical Service (Air Ambulance)',
    definition:
      'Doctor-and-paramedic critical care team dispatched by helicopter or rapid response car for severe trauma, cardiac arrest, or pre-hospital anaesthesia.',
    patterns: ['HEMS'],
    caseSensitive: true,
  },
  {
    term: 'HART',
    expansion: 'Hazardous Area Response Team',
    definition:
      'Specialist ambulance paramedics trained and equipped for high-risk scenes (heights, confined spaces, water rescue, CBRN, or major incidents).',
    patterns: ['HART'],
    caseSensitive: true,
  },
  {
    term: 'FRU / RRV',
    expansion: 'Fast Response Unit / Rapid Response Vehicle',
    definition:
      'Solo-crewed ambulance car carrying clinical response equipment to reach high-acuity 999 calls quickly before a double-crewed ambulance arrives.',
    patterns: ['FRU', 'RRV'],
    caseSensitive: true,
  },
  {
    term: 'HALO',
    expansion: 'Hospital Ambulance Liaison Officer',
    definition:
      'Senior ambulance clinician stationed at busy Emergency Departments to coordinate pre-alerts, offload flow, and ambulance turnaround.',
    patterns: ['HALO'],
    caseSensitive: true,
  },
  {
    term: 'EOC',
    expansion: 'Emergency Operations Centre',
    definition:
      'Ambulance control room where 999 call handlers, dispatchers, and clinical assessment staff triage and allocate crews.',
    patterns: ['EOC'],
    caseSensitive: true,
  },
  {
    term: 'CAD',
    expansion: 'Computer-Aided Dispatch',
    definition:
      'Control-room job log displayed on the vehicle MDT showing call category, address, caller notes, and timestamps.',
    patterns: ['CAD'],
    caseSensitive: true,
  },
  {
    term: 'AMPDS / MPDS',
    expansion: 'Advanced Medical Priority Dispatch System',
    definition:
      'Structured 999 telephone triage system used by ambulance control rooms to prioritise urgency (Categories 1–4) from caller answers.',
    patterns: ['AMPDS', 'MPDS'],
    caseSensitive: true,
  },
  {
    term: 'ePRF / PRF',
    expansion: 'Electronic Patient Report Form / Patient Report Form',
    definition:
      'The official ambulance clinical record documenting history, observations, capacity, treatments given, and referral or handover details.',
    patterns: ['ePRF', 'PRF'],
    caseSensitive: true,
  },
  {
    term: 'ASHICE',
    expansion: 'Age, Sex, History, Injuries/Illness, Condition, ETA',
    definition:
      'Standard UK ambulance radio/telephone pre-alert format used to warn hospital A&E teams ahead of an acutely unwell or trauma patient.',
    patterns: ['ASHICE'],
    caseSensitive: true,
  },
  {
    term: 'SBAR',
    expansion: 'Situation, Background, Assessment, Recommendation',
    definition:
      'Structured clinical handover framework used when escalating or handing over patients to hospital clinicians, GPs, or control.',
    patterns: ['SBAR'],
    caseSensitive: true,
  },
  {
    term: 'SAMPLE',
    expansion: 'Signs/Symptoms, Allergies, Medications, Past Medical History, Last Oral Intake, Events',
    definition:
      'Core pre-hospital history-taking mnemonic ensuring allergies, regular meds, medical background, and event triggers are covered quickly.',
    patterns: ['SAMPLE'],
    caseSensitive: true,
  },
  {
    term: 'OPQRST',
    expansion: 'Onset, Provocation/Palliation, Quality, Region/Radiation, Severity, Time',
    definition:
      'Focused pain and symptom history mnemonic (similar to SOCRATES) used to characterise acute complaints.',
    patterns: ['OPQRST'],
    caseSensitive: true,
  },
  {
    term: 'METHANE',
    expansion: 'Major Incident, Exact Location, Type, Hazards, Access, Number/Severity of Casualties, Emergency Services',
    definition:
      'JESIP major-incident reporting mnemonic used by the first emergency responders on scene to update control cleanly.',
    patterns: ['METHANE'],
    caseSensitive: true,
  },
  {
    term: 'ETA',
    expansion: 'Estimated Time of Arrival',
    definition:
      'Expected arrival time given during hospital pre-alerts or backup requests.',
    patterns: ['ETA'],
    caseSensitive: true,
  },
  {
    term: 'ROSC',
    expansion: 'Return of Spontaneous Circulation',
    definition:
      'Restoration of an organised, pulse-producing heartbeat after cardiac arrest resuscitation — requires post-resuscitation care and 12-lead ECG.',
    patterns: ['ROSC'],
    caseSensitive: true,
  },
  {
    term: 'ROLE',
    expansion: 'Recognition of Life Extinct',
    definition:
      'Formal clinical assessment and checklist confirming irreversible death on scene where resuscitation is futile or contraindicated.',
    patterns: ['ROLE'],
    caseSensitive: true,
  },
  {
    term: 'BLS',
    expansion: 'Basic Life Support',
    definition:
      'Immediate CPR (chest compressions and rescue breaths) and early defibrillation without advanced airway or IV drug interventions.',
    patterns: ['BLS'],
    caseSensitive: true,
  },
  {
    term: 'ILS',
    expansion: 'Immediate Life Support',
    definition:
      'Intermediate resuscitation training bridging BLS and ALS, including airway adjuncts, i-gel insertion, and safe defibrillation.',
    patterns: ['ILS'],
    caseSensitive: true,
  },
  {
    term: 'CPR',
    expansion: 'Cardiopulmonary Resuscitation',
    definition:
      'Emergency chest compressions and ventilations given during cardiac arrest to maintain blood flow to the brain and heart.',
    patterns: ['CPR'],
    caseSensitive: true,
  },
  {
    term: 'AED',
    expansion: 'Automated External Defibrillator',
    definition:
      'Portable defibrillator that analyses the heart rhythm automatically and guides shock delivery for VF or pulseless VT.',
    patterns: ['AED'],
    caseSensitive: true,
  },
  {
    term: 'BVM',
    expansion: 'Bag-Valve-Mask',
    definition:
      'Hand-held self-inflating bag with mask or airway attachment used to deliver manual rescue breaths and oxygen.',
    patterns: ['BVM'],
    caseSensitive: true,
  },
  {
    term: 'OPA',
    expansion: 'Oropharyngeal Airway (Guedel Airway)',
    definition:
      'Curved rigid plastic mouth airway keeping the tongue clear of the throat in completely unresponsive patients without a gag reflex.',
    patterns: ['OPA'],
    caseSensitive: true,
  },
  {
    term: 'SGA / i-gel',
    expansion: 'Supraglottic Airway',
    definition:
      'Soft anatomical airway mask (most commonly i-gel in UK ambulance services) seated above the vocal cords for hands-free ventilation.',
    patterns: ['SGA', 'i-gel'],
    caseSensitive: true,
  },
  {
    term: 'ETT',
    expansion: 'Endotracheal Tube',
    definition:
      'Cuffed breathing tube passed directly through the vocal cords into the windpipe to secure the airway definitively.',
    patterns: ['ETT'],
    caseSensitive: true,
  },
  {
    term: 'PGD',
    expansion: 'Patient Group Direction',
    definition:
      'Legal NHS framework permitting registered paramedics to supply and administer specified medicines under set clinical criteria without an individual prescription.',
    patterns: ['PGDs', 'PGD'],
    caseSensitive: true,
  },
  {
    term: 'MHRA',
    expansion: 'Medicines and Healthcare products Regulatory Agency',
    definition:
      'The UK government regulator responsible for drug safety alerts, recalls, and medicine licensing.',
    patterns: ['MHRA'],
    caseSensitive: true,
  },
  {
    term: 'HCPC',
    expansion: 'Health and Care Professions Council',
    definition:
      'The UK statutory regulator that maintains the paramedic register and sets professional conduct and proficiency standards.',
    patterns: ['HCPC'],
    caseSensitive: true,
  },
  {
    term: 'MHA',
    expansion: 'Mental Health Act 1983',
    definition:
      'UK law governing compulsory assessment and treatment of severe mental illness when a person is at risk and unable or unwilling to consent.',
    patterns: ['MHA'],
    caseSensitive: true,
  },
  {
    term: 'Section 136 (s136)',
    expansion: 'Mental Health Act Section 136',
    definition:
      'Police power to move a person in acute mental health crisis from a public place to a safe place of assessment (after ruling out urgent medical emergencies).',
    patterns: ['Section 136', 'S136', 's136'],
    caseSensitive: true,
  },
  {
    term: 'Section 135 (s135)',
    expansion: 'Mental Health Act Section 135',
    definition:
      'Court warrant allowing police and mental health professionals to enter a private home to assess someone believed to be at urgent mental health risk.',
    patterns: ['Section 135', 'S135', 's135'],
    caseSensitive: true,
  },
  {
    term: 'LPA',
    expansion: 'Lasting Power of Attorney (Health & Welfare)',
    definition:
      'Registered legal authority allowing a named person to make medical decisions ONLY if the patient lacks mental capacity.',
    patterns: ['LPA'],
    caseSensitive: true,
  },
  {
    term: 'ADRT',
    expansion: 'Advance Decision to Refuse Treatment',
    definition:
      'Legally binding document written while having capacity stating specific treatments a person refuses if they lose capacity later.',
    patterns: ['ADRT'],
    caseSensitive: true,
  },
  {
    term: 'IMCA',
    expansion: 'Independent Mental Capacity Advocate',
    definition:
      'Independent statutory advocate appointed to represent a person lacking capacity who has no family or friends to consult.',
    patterns: ['IMCA'],
    caseSensitive: true,
  },
  {
    term: 'UCP / CMC',
    expansion: 'Urgent Care Plan / Coordinate My Care',
    definition:
      'Shared NHS digital care plan (used across London) visible to 999 crews showing baselines, escalation wishes, ReSPECT, and emergency contacts.',
    patterns: ['UCP', 'CMC'],
    caseSensitive: true,
  },
  {
    term: 'PPCI',
    expansion: 'Primary Percutaneous Coronary Intervention',
    definition:
      'Immediate emergency heart catheterisation ("primary PCI" / Heart Attack Centre pathway) to unblock a STEMI coronary artery.',
    patterns: ['PPCI', 'pPCI'],
    caseSensitive: true,
  },
  {
    term: 'HASU',
    expansion: 'Hyper-Acute Stroke Unit',
    definition:
      'Specialist NHS 24/7 stroke centre (used in London and major cities) providing immediate CT brain scanning, thrombolysis, and thrombectomy.',
    patterns: ['HASU'],
    caseSensitive: true,
  },
  {
    term: 'ASU',
    expansion: 'Acute Stroke Unit',
    definition:
      'Hospital stroke ward managing ongoing inpatient recovery and secondary prevention after hyper-acute treatment.',
    patterns: ['ASU'],
    caseSensitive: true,
  },
  {
    term: 'MTC',
    expansion: 'Major Trauma Centre',
    definition:
      'Specialist tertiary hospital equipped 24/7 for life- or limb-threatening severe injuries (e.g. major bleeds, severe head/spinal/pelvic trauma).',
    patterns: ['MTC'],
    caseSensitive: true,
  },
  {
    term: 'TU',
    expansion: 'Trauma Unit',
    definition:
      'Local acute hospital within a regional trauma network able to manage moderate trauma or stabilise unstable patients before MTC transfer.',
    patterns: ['TU'],
    caseSensitive: true,
  },
  {
    term: 'UTC / UCC',
    expansion: 'Urgent Treatment Centre / Urgent Care Centre',
    definition:
      'NHS walk-in/referral clinic treating urgent but non-life-threatening illnesses and minor injuries without needing full A&E.',
    patterns: ['UTC', 'UCC'],
    caseSensitive: true,
  },
  {
    term: 'MIU',
    expansion: 'Minor Injuries Unit',
    definition:
      'Nurse- or practitioner-led NHS unit managing sprains, minor limb fractures, simple cuts, and superficial burns.',
    patterns: ['MIU'],
    caseSensitive: true,
  },
  {
    term: 'SDEC',
    expansion: 'Same Day Emergency Care',
    definition:
      'Direct hospital ambulatory assessment unit allowing stable patients to receive bloods, scans, and specialist review and go home the same day.',
    patterns: ['SDEC'],
    caseSensitive: true,
  },
  {
    term: 'AMU / MAU / EAU',
    expansion: 'Acute Medical / Medical Assessment / Emergency Assessment Unit',
    definition:
      'Short-stay hospital admissions ward receiving GP-referred or emergency medical patients for rapid diagnostic workup.',
    patterns: ['AMU', 'MAU', 'EAU'],
    caseSensitive: true,
  },
  {
    term: 'SAU',
    expansion: 'Surgical Assessment Unit',
    definition:
      'Rapid-assessment hospital unit for acute surgical problems such as suspected appendicitis, bowel obstruction, or cholecystitis.',
    patterns: ['SAU'],
    caseSensitive: true,
  },
  {
    term: 'CCU',
    expansion: 'Coronary Care Unit',
    definition:
      'Specialist cardiac monitoring ward caring for acute heart attacks, dangerous arrhythmias, and severe heart failure.',
    patterns: ['CCU'],
    caseSensitive: true,
  },
  {
    term: 'HDU',
    expansion: 'High Dependency Unit',
    definition:
      'Level 2 critical care ward providing close monitoring and single-organ support (such as NIV or vasopressors) between general ward and ICU.',
    patterns: ['HDU'],
    caseSensitive: true,
  },
  {
    term: 'PICU / NICU',
    expansion: 'Paediatric / Neonatal Intensive Care Unit',
    definition:
      'Specialist intensive care units for critically unwell children (PICU) or newborn/premature babies (NICU).',
    patterns: ['PICU', 'NICU'],
    caseSensitive: true,
  },
  {
    term: 'GP',
    expansion: 'General Practitioner',
    definition:
      'Community family doctor providing primary medical care, chronic disease reviews, and urgent community referrals.',
    patterns: ['GPs', 'GP'],
    caseSensitive: true,
  },
  {
    term: 'OOH',
    expansion: 'Out of Hours Service',
    definition:
      'Evening, overnight, and weekend NHS primary care doctors and clinicians reached via 111 or ambulance referral lines.',
    patterns: ['OOH'],
    caseSensitive: true,
  },
  {
    term: 'HCP',
    expansion: 'Healthcare Professional',
    definition:
      'Any registered clinician (doctor, nurse, midwife, pharmacist, or allied health professional) — often refers to HCP-booked ambulance transfers.',
    patterns: ['HCPs', 'HCP'],
    caseSensitive: true,
  },
  {
    term: 'DN',
    expansion: 'District Nurse',
    definition:
      'Community NHS nurse visiting housebound patients for wound care, catheters, injections, and end-of-life symptom support.',
    patterns: ['DNs', 'DN'],
    caseSensitive: true,
  },
  {
    term: 'UCR',
    expansion: 'Urgent Community Response',
    definition:
      'Rapid 2-hour NHS community multidisciplinary team supporting frail patients at home to avoid unnecessary hospital admission.',
    patterns: ['UCR'],
    caseSensitive: true,
  },
  {
    term: 'PC',
    expansion: 'Presenting Complaint',
    definition:
      'The main symptom or reason the patient called 999 or is seeking urgent help today.',
    patterns: ['PC'],
    caseSensitive: true,
  },
  {
    term: 'HPC',
    expansion: 'History of Presenting Complaint',
    definition:
      'The detailed timeline of how today’s main symptom started, changed, and responded to anything the patient tried.',
    patterns: ['HPC'],
    caseSensitive: true,
  },
  {
    term: 'DHx',
    expansion: 'Drug History (Medication History)',
    definition:
      'Full list of the patient’s regular prescription drugs, over-the-counter medicines, herbal products, and recent dose changes.',
    patterns: ['DHx', 'MHx'],
    caseSensitive: true,
  },
  {
    term: 'SHx',
    expansion: 'Social History',
    definition:
      'Home setup, mobility baseline, carers/family support, smoking, alcohol, and safeguarding context.',
    patterns: ['SHx'],
    caseSensitive: true,
  },
  {
    term: 'FHx',
    expansion: 'Family History',
    definition:
      'Relevant conditions running in close blood relatives (such as early heart attacks, sudden unexplained death, diabetes, or clotting disorders).',
    patterns: ['FHx'],
    caseSensitive: true,
  },
  {
    term: 'NKDA',
    expansion: 'No Known Drug Allergies',
    definition:
      'Patient has no documented allergies or adverse reactions to medications.',
    patterns: ['NKDA', 'NKA'],
    caseSensitive: true,
  },
  {
    term: 'NOK',
    expansion: 'Next of Kin',
    definition:
      'Closest named relative, partner, or emergency contact for updates and practical support.',
    patterns: ['NOK'],
    caseSensitive: true,
  },
  {
    term: 'DNA',
    expansion: 'Did Not Attend',
    definition:
      'Patient missed a scheduled clinic or hospital appointment.',
    patterns: ['DNA'],
    caseSensitive: true,
  },
  {
    term: 'D&V',
    expansion: 'Diarrhoea and Vomiting',
    definition:
      'Gastroenteritis symptoms causing fluid and electrolyte loss, dehydration, and risk of acute kidney injury in frail patients.',
    patterns: ['D&V'],
    caseSensitive: true,
  },
  {
    term: 'CP',
    expansion: 'Chest Pain',
    definition:
      'Common ambulance CAD/handover shorthand for chest pain — requires structured assessment for ACS, PE, aortic dissection, pneumothorax, or MSK causes.',
    patterns: ['CP'],
    caseSensitive: true,
  },
  {
    term: 'DIB',
    expansion: 'Difficulty in Breathing',
    definition:
      'Standard 999 dispatch/crew shorthand for acute breathlessness or respiratory distress.',
    patterns: ['DIB'],
    caseSensitive: true,
  },
  {
    term: 'SOBOE / SOBAR',
    expansion: 'Shortness of Breath On Exertion / At Rest',
    definition:
      'Shorthand showing whether breathlessness happens only on walking/stairs (SOBOE) or even when sitting still (SOBAR — higher severity).',
    patterns: ['SOBOE', 'SOBAR'],
    caseSensitive: true,
  },
  {
    term: 'MAP',
    expansion: 'Mean Arterial Pressure',
    definition:
      'Average driving blood pressure perfusing vital organs across each heartbeat (normally ~70–100 mmHg; <65 mmHg risks organ hypoperfusion).',
    patterns: ['MAP'],
    caseSensitive: true,
  },
  {
    term: 'DBP',
    expansion: 'Diastolic Blood Pressure',
    definition:
      'The bottom blood pressure number measuring artery pressure while the heart relaxes between beats.',
    patterns: ['DBP'],
    caseSensitive: true,
  },
  {
    term: 'CBG / BSL',
    expansion: 'Capillary Blood Glucose / Blood Sugar Level',
    definition:
      'Fingerprick blood glucose measurement in mmol/L (also commonly called BM in the UK).',
    patterns: ['CBG', 'BSL'],
    caseSensitive: true,
  },
  {
    term: 'HI',
    expansion: 'Head Injury',
    definition:
      'Any blunt or penetrating trauma to the head — always screen for anticoagulants, GCS drop, vomiting, amnesia, and C-spine risk.',
    patterns: ['HI'],
    caseSensitive: true,
  },
  {
    term: 'TBI',
    expansion: 'Traumatic Brain Injury',
    definition:
      'Brain injury caused by external force, where preventing hypoxia and low BP is critical to stop secondary brain damage.',
    patterns: ['TBI'],
    caseSensitive: true,
  },
  {
    term: 'ICP',
    expansion: 'Intracranial Pressure',
    definition:
      'Pressure inside the skull — rising ICP causes falling consciousness, vomiting, unequal/dilated pupils, high BP with slow HR (Cushing’s triad).',
    patterns: ['ICP'],
    caseSensitive: true,
  },
  {
    term: 'MOI',
    expansion: 'Mechanism of Injury',
    definition:
      'How an injury happened (speed, fall height, impact direction) — predicts hidden internal injuries even before symptoms appear.',
    patterns: ['MOI'],
    caseSensitive: true,
  },
  {
    term: 'FOOSH',
    expansion: 'Fall Onto an Outstretched Hand',
    definition:
      'Classic trauma mechanism causing wrist fractures (Colles/scaphoid), elbow dislocations, or collarbone fractures.',
    patterns: ['FOOSH'],
    caseSensitive: true,
  },
  {
    term: 'MILS',
    expansion: 'Manual In-Line Stabilisation',
    definition:
      'Gently holding a trauma patient’s head and neck steady in neutral alignment to protect the cervical spine while airway or collar care is done.',
    patterns: ['MILS'],
    caseSensitive: true,
  },
  {
    term: 'BE-FAST',
    expansion: 'Balance, Eyes, Face, Arms, Speech, Time',
    definition:
      'Extended stroke screening check adding sudden loss of Balance and Eyes/visual changes alongside FAST to catch posterior strokes.',
    patterns: ['BE-FAST', 'BEFAST'],
    caseSensitive: true,
  },
  {
    term: 'PEWS',
    expansion: 'Paediatric Early Warning Score',
    definition:
      'Age-specific NHS scoring chart for children’s vital signs, work of breathing, and behaviour to spot deterioration early.',
    patterns: ['PEWS'],
    caseSensitive: true,
  },
  {
    term: 'MEOWS',
    expansion: 'Modified Early Obstetric Warning Score',
    definition:
      'Maternity observation scoring chart adjusted for pregnancy physiology to detect sepsis, pre-eclampsia, or haemorrhage early.',
    patterns: ['MEOWS'],
    caseSensitive: true,
  },

  // =========================================================================
  // 2. CARDIOLOGY & ECG
  // =========================================================================
  {
    term: '12-Lead ECG',
    expansion: 'Twelve-Lead Electrocardiogram',
    definition:
      'Electrical tracing of the heart taken from 10 sticky electrodes giving 12 views — used to spot heart attacks, ischaemia, arrhythmias, and drug toxicity.',
    patterns: ['12-lead ECG', '12-Lead ECG'],
  },
  {
    term: 'ECG',
    expansion: 'Electrocardiogram',
    definition:
      'A trace showing the heart’s electrical rhythm and conduction.',
    patterns: ['ECG', 'ECGs'],
    caseSensitive: true,
  },
  {
    term: 'ACS',
    expansion: 'Acute Coronary Syndrome',
    definition:
      'Umbrella term for sudden blocked or severely reduced blood flow to the heart muscle (covering STEMI, NSTEMI, and unstable angina).',
    patterns: ['ACS'],
    caseSensitive: true,
  },
  {
    term: 'STEMI',
    expansion: 'ST-Elevation Myocardial Infarction',
    definition:
      'A heart attack caused by a complete blockage of a coronary artery, showing upward "ST elevation" on an ECG and needing urgent PCI.',
    patterns: ['STEMI'],
    caseSensitive: true,
  },
  {
    term: 'NSTEMI',
    expansion: 'Non-ST-Elevation Myocardial Infarction',
    definition:
      'A heart attack caused by a partial coronary artery blockage — damages heart muscle without classic STEMI changes on the ECG.',
    patterns: ['NSTEMI'],
    caseSensitive: true,
  },
  {
    term: 'MI',
    expansion: 'Myocardial Infarction (Heart Attack)',
    definition:
      'Death of heart muscle cells caused by a blocked blood supply in a coronary artery.',
    patterns: ['MI'],
    caseSensitive: true,
  },
  {
    term: 'IHD',
    expansion: 'Ischaemic Heart Disease',
    definition:
      'Narrowing of the heart’s arteries over time by fatty plaque, reducing oxygen delivery to the heart muscle.',
    patterns: ['IHD'],
    caseSensitive: true,
  },
  {
    term: 'AF',
    expansion: 'Atrial Fibrillation',
    definition:
      'A common irregular heart rhythm where the upper heart chambers quiver instead of squeezing smoothly, raising stroke risk (often treated with blood thinners).',
    patterns: ['AF'],
    caseSensitive: true,
  },
  {
    term: 'SVT',
    expansion: 'Supraventricular Tachycardia',
    definition:
      'A sudden, very fast regular heartbeat (often 150–220 bpm) starting above the lower heart chambers due to an electrical short-circuit.',
    patterns: ['SVT'],
    caseSensitive: true,
  },
  {
    term: 'VT',
    expansion: 'Ventricular Tachycardia',
    definition:
      'A dangerous fast, broad heart rhythm starting in the lower ventricles — can collapse blood pressure or deteriorate into cardiac arrest.',
    patterns: ['VT'],
    caseSensitive: true,
  },
  {
    term: 'VF',
    expansion: 'Ventricular Fibrillation',
    definition:
      'Chaotic electrical quivering of the lower heart chambers with no pulse — a shockable cardiac arrest rhythm.',
    patterns: ['VF'],
    caseSensitive: true,
  },
  {
    term: 'PEA',
    expansion: 'Pulseless Electrical Activity',
    definition:
      'Cardiac arrest where an organised rhythm appears on the ECG monitor, but the heart isn’t pumping enough blood to produce a pulse.',
    patterns: ['PEA'],
    caseSensitive: true,
  },
  {
    term: 'RBBB',
    expansion: 'Right Bundle Branch Block',
    definition:
      'Delayed electrical signal down the heart’s right-side wiring — can be benign or a sign of right heart strain (such as from a PE).',
    patterns: ['RBBB'],
    caseSensitive: true,
  },
  {
    term: 'LBBB',
    expansion: 'Left Bundle Branch Block',
    definition:
      'Blocked electrical signal down the heart’s left-side wiring; new LBBB with chest pain can indicate an acute heart attack.',
    patterns: ['LBBB'],
    caseSensitive: true,
  },
  {
    term: 'WPW',
    expansion: 'Wolff-Parkinson-White Syndrome',
    definition:
      'An extra electrical pathway in the heart present from birth that creates a "delta wave" on ECG and can trigger sudden fast heart rhythms.',
    patterns: ['WPW'],
    caseSensitive: true,
  },
  {
    term: 'S1Q3T3',
    expansion: 'Deep S in I, Q wave in III, Inverted T in III',
    definition:
      'A classic ECG pattern of acute right-heart strain sometimes seen in pulmonary embolism (PE), though sinus tachycardia is much more common.',
    patterns: ['S1Q3T3'],
    caseSensitive: true,
  },
  {
    term: 'QTc',
    expansion: 'Corrected QT Interval',
    definition:
      'Heart-rate-adjusted time on an ECG for the heart muscle to electrically recharge. Prolonged QTc (from overdose or meds) risks dangerous Torsades rhythms.',
    patterns: ['QTc', 'QT'],
    caseSensitive: true,
  },
  {
    term: 'QRS',
    expansion: 'QRS Complex',
    definition:
      'The sharp central spike on an ECG showing electrical spread across the main pumping chambers. Widening (>120 ms) in overdose signals sodium-channel toxicity.',
    patterns: ['QRS'],
    caseSensitive: true,
  },
  {
    term: 'AV Block',
    expansion: 'Atrioventricular Heart Block',
    definition:
      'Slowing or blocking of electrical signals travelling from the top chambers (atria) to the bottom pumping chambers (ventricles), often causing bradycardia.',
    patterns: ['AV block', 'AV heart block'],
  },
  {
    term: 'AV Node',
    expansion: 'Atrioventricular Node',
    definition:
      'The electrical relay gate between the heart’s upper and lower chambers that controls how fast impulses pass through.',
    patterns: ['AV node'],
  },
  {
    term: 'JVP',
    expansion: 'Jugular Venous Pressure',
    definition:
      'Visible pulsing height of blood in the neck vein — rises when the right side of the heart is overloaded with fluid or under high pressure.',
    patterns: ['JVP'],
    caseSensitive: true,
  },
  {
    term: 'LVF',
    expansion: 'Left Ventricular Failure',
    definition:
      'Sudden failure of the heart’s main left pumping chamber, forcing fluid backward into the lungs (acute pulmonary oedema).',
    patterns: ['LVF'],
    caseSensitive: true,
  },
  {
    term: 'CCF / CHF',
    expansion: 'Congestive / Chronic Heart Failure',
    definition:
      'Long-term weakness or stiffness of the heart muscle causing fluid build-up in the lungs, ankles, or abdomen.',
    patterns: ['CCF', 'CHF'],
    caseSensitive: true,
  },
  {
    term: 'ICD',
    expansion: 'Implantable Cardioverter Defibrillator',
    definition:
      'An implanted chest device that monitors the heart rhythm and delivers an internal shock or pacing burst if a life-threatening arrhythmia starts.',
    patterns: ['ICD', 'ICDs'],
    caseSensitive: true,
  },
  {
    term: 'PCI',
    expansion: 'Percutaneous Coronary Intervention',
    definition:
      'Emergency or planned keyhole heart procedure ("angioplasty / stenting") via a wrist or groin artery to reopen a blocked coronary artery.',
    patterns: ['PCI'],
    caseSensitive: true,
  },
  {
    term: 'CABG',
    expansion: 'Coronary Artery Bypass Graft',
    definition:
      'Open-heart bypass surgery (leaving a vertical chest scar) using grafted vessels to route blood around blocked coronary arteries.',
    patterns: ['CABG'],
    caseSensitive: true,
  },
  {
    term: 'HTN',
    expansion: 'Hypertension (High Blood Pressure)',
    definition:
      'Common NHS shorthand for persistently raised blood pressure.',
    patterns: ['HTN'],
    caseSensitive: true,
  },
  {
    term: 'PVD / PAD',
    expansion: 'Peripheral Vascular / Arterial Disease',
    definition:
      'Narrowing of arteries in the legs or feet reducing blood flow — causes cramping leg pain on walking, cold pale feet, and weak/absent pedal pulses.',
    patterns: ['PVD', 'PAD'],
    caseSensitive: true,
  },
  {
    term: 'HF / HFrEF / HFpEF',
    expansion: 'Heart Failure (Reduced / Preserved Ejection Fraction)',
    definition:
      'Shorthand for chronic heart failure where the heart pumps weakly (HFrEF) or is too stiff to fill well (HFpEF).',
    patterns: ['HFrEF', 'HFpEF', 'HF'],
    caseSensitive: true,
  },
  {
    term: 'AAA',
    expansion: 'Abdominal Aortic Aneurysm',
    definition:
      'A dangerous balloon-like bulge in the main tummy artery. Rupture causes sudden tearing abdominal/back pain and catastrophic shock.',
    patterns: ['AAA'],
    caseSensitive: true,
  },
  {
    term: 'DVT',
    expansion: 'Deep Vein Thrombosis',
    definition:
      'A blood clot inside a deep vein (usually one calf or thigh), causing unilateral swelling, warmth, and pain — can break off and travel to the lungs (PE).',
    patterns: ['DVT'],
    caseSensitive: true,
  },
  {
    term: 'PE',
    expansion: 'Pulmonary Embolism',
    definition:
      'A blood clot lodged in the lung arteries (often from a leg DVT), causing sudden breathlessness, pleuritic chest pain, fast heart rate, or collapse.',
    patterns: ['PE'],
    caseSensitive: true,
  },
  {
    term: 'VTE',
    expansion: 'Venous Thromboembolism',
    definition:
      'Combined medical term covering both deep vein thrombosis (DVT) and pulmonary embolism (PE).',
    patterns: ['VTE'],
    caseSensitive: true,
  },
  {
    term: 'PAH',
    expansion: 'Pulmonary Arterial Hypertension',
    definition:
      'Dangerously high blood pressure specifically inside the arteries carrying blood from the right side of the heart to the lungs.',
    patterns: ['PAH'],
    caseSensitive: true,
  },
  {
    term: 'CTEPH',
    expansion: 'Chronic Thromboembolic Pulmonary Hypertension',
    definition:
      'High lung artery pressure caused by old, unresolved blood clots scarring the lung vessels.',
    patterns: ['CTEPH'],
    caseSensitive: true,
  },
  {
    term: 'PoTS',
    expansion: 'Postural Tachycardia Syndrome',
    definition:
      'Autonomic condition where standing up causes an abnormally large jump in heart rate (≥30 bpm), leading to dizziness, palpitations, or fainting.',
    patterns: ['PoTS'],
    caseSensitive: true,
  },
  {
    term: 'Torsades de Pointes',
    definition:
      'A dangerous, twisting polymorphic ventricular tachycardia triggered by a prolonged QTc interval — can quickly degenerate into cardiac arrest.',
    patterns: ['Torsades de Pointes'],
  },
  {
    term: 'Brugada Pattern',
    definition:
      'A distinct inherited (or drug-unmasked) ECG pattern in leads V1–V2 linked to sudden dangerous ventricular arrhythmias and collapse.',
    patterns: ['Brugada'],
  },
  {
    term: 'Bradycardia',
    definition:
      'An unusually slow heart rate (below 60 bpm in adults, or clinically concerning under ~50 bpm if symptomatic).',
    patterns: ['bradycardia'],
  },
  {
    term: 'Tachycardia',
    definition:
      'A fast heart rate (above 100 bpm in resting adults), often triggered by pain, fever, hypoxia, blood loss, anxiety, or stimulants.',
    patterns: ['tachycardia', 'tachycardic'],
  },
  {
    term: 'Arrhythmia',
    definition:
      'An abnormal heart rhythm — too fast (tachyarrhythmia), too slow (bradyarrhythmia), or irregular.',
    patterns: ['tachyarrhythmias', 'tachyarrhythmia', 'bradyarrhythmias', 'bradyarrhythmia', 'arrhythmias', 'arrhythmia'],
  },
  {
    term: 'Ectopic Beats',
    definition:
      'Extra early heartbeats arising outside the heart’s normal pacemaker, sometimes felt as a skipped beat or thud.',
    patterns: ['ectopics', 'ectopic'],
  },
  {
    term: 'Asystole',
    definition:
      'Complete absence of electrical activity and heartbeat ("flatline") — a non-shockable cardiac arrest rhythm.',
    patterns: ['asystole'],
  },
  {
    term: 'Postural / Orthostatic Hypotension',
    definition:
      'A significant drop in blood pressure when sitting or standing up (≥20 mmHg systolic drop), causing dizziness, fainting, and falls.',
    patterns: ['postural hypotension', 'orthostatic hypotension'],
  },
  {
    term: 'Orthostatic',
    definition:
      'Relating to standing upright (for example, symptoms or a BP drop triggered by moving from lying/sitting to standing).',
    patterns: ['orthostatic'],
  },
  {
    term: 'Hypotension',
    definition:
      'Abnormally low blood pressure (commonly systolic <90 mmHg in adults), which reduces blood flow to vital organs.',
    patterns: ['hypotension', 'hypotensive'],
  },
  {
    term: 'Hypertension',
    definition:
      'Persistently high blood pressure (above 140/90 mmHg at rest, or severely elevated >180/120 mmHg in emergencies).',
    patterns: ['hypertension', 'hypertensive'],
  },
  {
    term: 'Hypovolaemia',
    definition:
      'Critically low fluid or blood volume inside the circulation (from bleeding, severe vomiting/diarrhoea, or burns), leading to shock.',
    patterns: ['hypovolaemia', 'hypovolaemic'],
  },
  {
    term: 'Cardiogenic Shock',
    definition:
      'Life-threatening shock where the heart muscle itself cannot pump hard enough to keep blood pressure up, despite normal fluid levels.',
    patterns: ['cardiogenic shock'],
  },
  {
    term: 'Haemodynamic',
    definition:
      'Relating to blood pressure, heart output, and blood flow around the body (e.g. "haemodynamic instability" means falling BP or shock).',
    patterns: ['haemodynamic', 'haemodynamically'],
  },
  {
    term: 'Ischaemia',
    definition:
      'Shortage of oxygen-rich blood reaching a tissue (such as heart muscle or brain) due to narrowed or blocked blood vessels.',
    patterns: ['ischaemia', 'ischaemic'],
  },
  {
    term: 'Infarction',
    definition:
      'Permanent death of tissue caused by a prolonged blockage of its blood supply (for example, a heart attack or ischaemic stroke).',
    patterns: ['infarction', 'infarcted', 'infarcts'],
  },
  {
    term: 'Myocardial',
    definition:
      'Relating to the myocardium — the thick muscular middle layer of the heart wall that does the pumping.',
    patterns: ['myocardial'],
  },
  {
    term: 'Pericarditis',
    definition:
      'Inflammation of the thin protective sac around the heart, often causing sharp central chest pain better when leaning forward.',
    patterns: ['pericarditis', 'pericardial'],
  },
  {
    term: 'Cardiac Tamponade',
    definition:
      'Medical emergency where blood or fluid traps inside the sac around the heart, squeezing the chambers so they cannot fill or pump.',
    patterns: ['cardiac tamponade'],
  },
  {
    term: 'Aortic Dissection',
    definition:
      'A life-threatening tear in the inner lining of the body’s main artery (aorta), classically causing sudden severe tearing chest or back pain.',
    patterns: ['aortic dissection'],
  },
  {
    term: 'Cor Pulmonale',
    definition:
      'Strain and failure of the right side of the heart caused by high blood pressure in the lungs from chronic lung disease like COPD.',
    patterns: ['cor pulmonale'],
  },
  {
    term: 'Takotsubo Cardiomyopathy',
    definition:
      '"Broken heart syndrome" — temporary ballooning and weakening of the heart’s main pumping chamber triggered by intense stress or adrenaline surges.',
    patterns: ['Takotsubo'],
  },
  {
    term: 'Presyncope',
    definition:
      'Near-fainting — feeling lightheaded, dizzy, tunnel-visioned, or about to black out without fully losing consciousness.',
    patterns: ['pre-syncope', 'presyncope'],
  },
  {
    term: 'Syncope',
    definition:
      'Medical term for a faint — a brief, sudden loss of consciousness caused by a temporary drop in blood flow to the brain.',
    patterns: ['syncope'],
  },
  {
    term: 'Vasovagal',
    definition:
      'A common, usually harmless faint triggered by the vagus nerve slowing the heart and dilating blood vessels (e.g. from standing, pain, heat, or needles).',
    patterns: ['vasovagal'],
  },

  // =========================================================================
  // 3. RESPIRATORY
  // =========================================================================
  {
    term: 'SOB',
    expansion: 'Shortness of Breath',
    definition:
      'Breathlessness or feeling unable to catch enough air.',
    patterns: ['SOB'],
    caseSensitive: true,
  },
  {
    term: 'NIV',
    expansion: 'Non-Invasive Ventilation',
    definition:
      'Breathing support delivered via a tight-fitting face mask (such as BiPAP) rather than a breathing tube, commonly used in COPD.',
    patterns: ['NIV'],
    caseSensitive: true,
  },
  {
    term: 'BiPAP',
    expansion: 'Bilevel Positive Airway Pressure',
    definition:
      'Mask ventilation giving higher air pressure on breathing in and lower pressure on breathing out to help clear retained CO₂.',
    patterns: ['BiPAP'],
    caseSensitive: true,
  },
  {
    term: 'CPAP',
    expansion: 'Continuous Positive Airway Pressure',
    definition:
      'A tight-fitting mask providing steady pressurised air to keep collapsed air sacs open (used in pulmonary oedema and sleep apnoea).',
    patterns: ['CPAP'],
    caseSensitive: true,
  },
  {
    term: 'LTOT',
    expansion: 'Long-Term Oxygen Therapy',
    definition:
      'Prescribed home oxygen used for 15+ hours a day in patients with chronic low oxygen levels (commonly severe COPD).',
    patterns: ['LTOT'],
    caseSensitive: true,
  },
  {
    term: 'PEFR',
    expansion: 'Peak Expiratory Flow Rate',
    definition:
      'How fast a person can blow air out into a peak flow meter — used in asthma to measure how narrowed the airways are.',
    patterns: ['PEFR'],
    caseSensitive: true,
  },
  {
    term: 'COPD',
    expansion: 'Chronic Obstructive Pulmonary Disease',
    definition:
      'Long-term lung condition (covering emphysema and chronic bronchitis) causing narrowed airways, daily breathlessness, and sometimes CO₂ retention.',
    patterns: ['COPD'],
    caseSensitive: true,
  },
  {
    term: 'URTI',
    expansion: 'Upper Respiratory Tract Infection',
    definition:
      'An infection of the nose, throat, or sinuses (such as the common cold) that often triggers asthma or COPD flare-ups.',
    patterns: ['URTIs', 'URTI'],
    caseSensitive: true,
  },
  {
    term: 'ARDS',
    expansion: 'Acute Respiratory Distress Syndrome',
    definition:
      'Severe, sudden fluid leak and inflammation across both lungs causing life-threatening low blood oxygen.',
    patterns: ['ARDS'],
    caseSensitive: true,
  },
  {
    term: 'ILD',
    expansion: 'Interstitial Lung Disease',
    definition:
      'Umbrella term for conditions that scar and stiffen the delicate lung tissue around the air sacs.',
    patterns: ['ILD'],
    caseSensitive: true,
  },
  {
    term: 'IPF',
    expansion: 'Idiopathic Pulmonary Fibrosis',
    definition:
      'Progressive lung scarring of unknown cause that makes lungs stiff and causes steep drops in oxygen on minimal effort.',
    patterns: ['IPF'],
    caseSensitive: true,
  },
  {
    term: 'ABPA',
    expansion: 'Allergic Bronchopulmonary Aspergillosis',
    definition:
      'An allergic lung reaction to a common mould (Aspergillus) that can worsen asthma or cystic fibrosis.',
    patterns: ['ABPA'],
    caseSensitive: true,
  },
  {
    term: 'CFTR',
    expansion: 'Cystic Fibrosis Transmembrane Conductance Regulator',
    definition:
      'The salt-and-water channel protein on cell surfaces that is faulty in Cystic Fibrosis, leading to thick sticky mucus.',
    patterns: ['CFTR'],
    caseSensitive: true,
  },
  {
    term: 'CF',
    expansion: 'Cystic Fibrosis',
    definition:
      'Inherited genetic condition causing thick, sticky mucus to clog the lungs, pancreas, and gut.',
    patterns: ['CF'],
    caseSensitive: true,
  },
  {
    term: 'LRTI',
    expansion: 'Lower Respiratory Tract Infection',
    definition:
      'Chest infection affecting the windpipe, bronchi, or lung tissue (such as acute bronchitis or pneumonia).',
    patterns: ['LRTIs', 'LRTI'],
    caseSensitive: true,
  },
  {
    term: 'CAP / HAP',
    expansion: 'Community-Acquired / Hospital-Acquired Pneumonia',
    definition:
      'Lung infection caught outside hospital (CAP) or developing 48+ hours after hospital admission (HAP, often needing stronger antibiotics).',
    patterns: ['CAP', 'HAP'],
    caseSensitive: true,
  },
  {
    term: 'IECOPD',
    expansion: 'Infective Exacerbation of COPD',
    definition:
      'Sudden worsening of COPD breathlessness, cough, and sputum triggered by a chest infection.',
    patterns: ['IECOPD'],
    caseSensitive: true,
  },
  {
    term: 'OSA',
    expansion: 'Obstructive Sleep Apnoea',
    definition:
      'Repeated upper-airway collapse during sleep causing loud snoring, breathing pauses, and daytime sleepiness (often treated with night-time CPAP).',
    patterns: ['OSA'],
    caseSensitive: true,
  },
  {
    term: 'Dyspnoea',
    definition:
      'Medical word for shortness of breath or feeling breathless.',
    patterns: ['dyspnoea'],
  },
  {
    term: 'Orthopnoea',
    definition:
      'Shortness of breath that worsens when lying flat and improves when propped up on pillows (classic sign of heart failure).',
    patterns: ['orthopnoea'],
  },
  {
    term: 'PND',
    expansion: 'Paroxysmal Nocturnal Dyspnoea',
    definition:
      'Waking up suddenly at night gasping for breath after lying flat, relieved by sitting up or opening a window — a hallmark of heart failure.',
    patterns: ['PND'],
    caseSensitive: true,
  },
  {
    term: 'Tachypnoea',
    definition:
      'Abnormally fast breathing rate (typically over 20–25 breaths per minute in resting adults).',
    patterns: ['tachypnoea'],
  },
  {
    term: 'Apnoea',
    definition:
      'Temporary stopping or pauses in breathing.',
    patterns: ['apnoea'],
  },
  {
    term: 'Hypoxia',
    definition:
      'Insufficient oxygen reaching the body’s tissues and organs (often showing as low SpO₂, confusion, agitation, or cyanosis).',
    patterns: ['hypoxia', 'hypoxic'],
  },
  {
    term: 'Hypoxaemia',
    definition:
      'Abnormally low oxygen levels specifically in the bloodstream.',
    patterns: ['hypoxaemia', 'hypoxaemic'],
  },
  {
    term: 'Hypercapnia',
    definition:
      'Too much carbon dioxide built up in the blood (CO₂ retention), which causes drowsiness, flushed warm hands, and a flapping tremor.',
    patterns: ['hypercapnia', 'hypercapnic'],
  },
  {
    term: 'Stridor',
    definition:
      'A high-pitched, harsh crowing noise when breathing IN — an urgent red flag showing narrowing or swelling in the upper airway.',
    patterns: ['stridor'],
  },
  {
    term: 'Bronchospasm',
    definition:
      'Sudden tightening of the muscle bands around the breathing tubes, causing wheeze and narrow airways (e.g. in asthma or anaphylaxis).',
    patterns: ['bronchospasm'],
  },
  {
    term: 'Bronchoconstriction',
    definition:
      'Narrowing of the airways in the lungs due to tightening smooth muscle.',
    patterns: ['bronchoconstriction'],
  },
  {
    term: 'Bronchodilator',
    definition:
      'A medicine (like salbutamol) that relaxes airway muscles to open up narrowed breathing tubes.',
    patterns: ['bronchodilators', 'bronchodilator', 'bronchodilation'],
  },
  {
    term: 'Crepitations',
    definition:
      'Crackling sounds heard through a stethoscope when listening to the lungs (from fluid in heart failure, infection, or lung scarring).',
    patterns: ['crepitations'],
  },
  {
    term: 'Auscultate',
    definition:
      'To listen to internal body sounds (lungs, heart, or bowel) using a stethoscope.',
    patterns: ['auscultate', 'auscultation'],
  },
  {
    term: 'Percuss',
    definition:
      'Tapping gently over the chest or abdomen to listen/feel whether the space underneath sounds hollow (air) or dull (fluid/solid).',
    patterns: ['percuss', 'percussion'],
  },
  {
    term: 'Pleuritic',
    definition:
      'Sharp, stabbing chest pain that gets noticeably worse when taking a deep breath in or coughing (from irritation of the lung lining).',
    patterns: ['pleuritic', 'pleurisy'],
  },
  {
    term: 'Pneumothorax',
    definition:
      'Air trapped in the space outside the lung, causing the lung to partially or fully collapse.',
    patterns: ['pneumothorax'],
  },
  {
    term: 'Haemothorax',
    definition:
      'Blood collecting in the chest cavity around the lung (usually after chest trauma), compressing the lung and causing shock.',
    patterns: ['haemothorax'],
  },
  {
    term: 'Haemoptysis',
    definition:
      'Coughing up blood or blood-stained sputum from the airways or lungs.',
    patterns: ['haemoptysis'],
  },
  {
    term: 'Cyanosis',
    definition:
      'Bluish or grey tint to the lips, tongue, or skin caused by dangerously low oxygen levels in the blood.',
    patterns: ['cyanosis', 'cyanosed', 'cyanotic'],
  },
  {
    term: 'Surgical Emphysema',
    definition:
      'Air trapped under the skin (often neck or chest after trauma), feeling like crackling bubble-wrap when pressed.',
    patterns: ['surgical emphysema'],
  },
  {
    term: 'Kussmaul Breathing',
    definition:
      'Deep, fast, sighing breaths driven by the body trying to blow off excess acid (classic in DKA and aspirin overdose).',
    patterns: ['Kussmaul breathing', 'Kussmaul'],
  },
  {
    term: 'V/Q Mismatch',
    expansion: 'Ventilation / Perfusion Mismatch',
    definition:
      'An imbalance where parts of the lung get air without blood flow (like a PE) or blood flow without enough air (like COPD/pneumonia).',
    patterns: ['V/Q mismatch', 'V/Q'],
    caseSensitive: true,
  },
  {
    term: 'Haldane Effect',
    definition:
      'Physiological effect where extra oxygen pushes CO₂ off haemoglobin into the blood — one reason high-flow oxygen can worsen CO₂ retention in COPD.',
    patterns: ['Haldane effect'],
  },
  {
    term: 'Bullae',
    definition:
      'Fragile, enlarged air blisters in damaged lung tissue (common in emphysema) that can burst and cause a collapsed lung.',
    patterns: ['bullae'],
  },
  {
    term: 'Finger Clubbing',
    definition:
      'Painless rounding and widening of the fingertips and nails, often a baseline sign of chronic lung or heart conditions.',
    patterns: ['finger clubbing', 'clubbing'],
  },

  // =========================================================================
  // 4. NEUROLOGY
  // =========================================================================
  {
    term: 'TIA',
    expansion: 'Transient Ischaemic Attack',
    definition:
      'A "mini-stroke" — temporary stroke symptoms caused by a brief clot that resolves completely, but warns of high near-term stroke risk.',
    patterns: ['TIA'],
    caseSensitive: true,
  },
  {
    term: 'CVA',
    expansion: 'Cerebrovascular Accident (Stroke)',
    definition:
      'Older clinical shorthand for a stroke — brain damage from a blocked artery (ischaemic) or burst blood vessel (haemorrhagic).',
    patterns: ['CVA'],
    caseSensitive: true,
  },
  {
    term: 'SAH',
    expansion: 'Subarachnoid Haemorrhage',
    definition:
      'Bleeding into the space around the brain, typically presenting as a sudden, explosive "thunderclap" headache.',
    patterns: ['SAH'],
    caseSensitive: true,
  },
  {
    term: 'MND',
    expansion: 'Motor Neurone Disease',
    definition:
      'Progressive condition affecting the nerves that control muscles (movement, swallowing, breathing), known in the US as ALS.',
    patterns: ['MND'],
    caseSensitive: true,
  },
  {
    term: 'MS',
    expansion: 'Multiple Sclerosis',
    definition:
      'Long-term condition where the immune system damages the protective coating around brain and spinal cord nerves.',
    patterns: ['MS'],
    caseSensitive: true,
  },
  {
    term: 'GBS',
    expansion: 'Guillain-Barré Syndrome',
    definition:
      'A rare condition after an infection where the immune system attacks peripheral nerves, causing weakness rising up from the legs.',
    patterns: ['GBS'],
    caseSensitive: true,
  },
  {
    term: 'DLB',
    expansion: 'Dementia with Lewy Bodies',
    definition:
      'A type of dementia causing fluctuating alertness, visual hallucinations, Parkinson-like stiffness, and dangerous sensitivity to antipsychotic drugs.',
    patterns: ['DLB'],
    caseSensitive: true,
  },
  {
    term: 'DBS',
    expansion: 'Deep Brain Stimulation',
    definition:
      'An implanted chest battery wired to deep brain electrodes to calm tremor and movement symptoms in Parkinson’s disease.',
    patterns: ['DBS'],
    caseSensitive: true,
  },
  {
    term: 'VNS',
    expansion: 'Vagus Nerve Stimulator',
    definition:
      'An implanted chest device in some epilepsy patients that sends mild pulses to the neck nerve to reduce or stop seizures when swiped with a magnet.',
    patterns: ['VNS'],
    caseSensitive: true,
  },
  {
    term: 'CNS',
    expansion: 'Central Nervous System',
    definition:
      'The brain and spinal cord.',
    patterns: ['CNS'],
    caseSensitive: true,
  },
  {
    term: 'CSF',
    expansion: 'Cerebrospinal Fluid',
    definition:
      'Clear watery fluid cushioning the brain and spinal cord — clear fluid leaking from the nose or ears after head trauma signals a skull base fracture.',
    patterns: ['CSF'],
    caseSensitive: true,
  },
  {
    term: 'GCA',
    expansion: 'Giant Cell Arteritis (Temporal Arteritis)',
    definition:
      'Inflammation of the temple arteries in people over 50 causing headache, scalp tenderness, jaw pain when chewing, and urgent risk of permanent sight loss.',
    patterns: ['GCA'],
    caseSensitive: true,
  },
  {
    term: 'CES',
    expansion: 'Cauda Equina Syndrome',
    definition:
      'Time-critical surgical spinal emergency where lower spinal nerve roots are compressed — look for saddle numbness, bladder/bowel disturbance, and bilateral leg sciatica/weakness.',
    patterns: ['CES'],
    caseSensitive: true,
  },
  {
    term: 'SDH / EDH',
    expansion: 'Subdural / Extradural Haematoma',
    definition:
      'Bleeding inside the skull either beneath the dura membrane (SDH, often slower in elderly/anticoagulated patients) or above it (EDH, rapid arterial bleed after skull fracture).',
    patterns: ['SDH', 'EDH'],
    caseSensitive: true,
  },
  {
    term: 'ICH',
    expansion: 'Intracerebral Haemorrhage',
    definition:
      'Haemorrhagic stroke caused by a burst blood vessel bleeding directly into brain tissue.',
    patterns: ['ICH'],
    caseSensitive: true,
  },
  {
    term: 'PNES / NEAD',
    expansion: 'Psychogenic Non-Epileptic Seizures / Non-Epileptic Attack Disorder',
    definition:
      'Functional seizure-like episodes triggered by involuntary brain processing rather than abnormal epileptic electrical discharges.',
    patterns: ['PNES', 'NEAD'],
    caseSensitive: true,
  },
  {
    term: 'SUDEP',
    expansion: 'Sudden Unexpected Death in Epilepsy',
    definition:
      'Rare fatal complication of epilepsy happening suddenly (often during sleep after a seizure) with no other clear cause.',
    patterns: ['SUDEP'],
    caseSensitive: true,
  },
  {
    term: 'MG',
    expansion: 'Myasthenia Gravis',
    definition:
      'Autoimmune disorder causing fluctuating muscle weakness (drooping eyelids, double vision, slurred speech, weak swallow/breathing) that worsens with fatigue.',
    patterns: ['MG'],
    caseSensitive: true,
  },
  {
    term: 'PD',
    expansion: 'Parkinson’s Disease',
    definition:
      'Progressive neurological condition causing slow movement, stiffness, and tremor — missing regular dopaminergic tablets even briefly can trigger severe rigidity.',
    patterns: ['PD'],
    caseSensitive: true,
  },
  {
    term: 'Dysphasia',
    definition:
      'Difficulty finding, forming, or understanding words (language problem from the brain, common in stroke) — distinct from mechanical slurring.',
    patterns: ['dysphasia'],
  },
  {
    term: 'Dysarthria',
    definition:
      'Slurred or unclear speech caused by weakness or poor coordination of the tongue, lips, or throat muscles.',
    patterns: ['dysarthria'],
  },
  {
    term: 'Dysphagia',
    definition:
      'Difficulty or discomfort swallowing food, liquids, or saliva — increases choking and aspiration pneumonia risk.',
    patterns: ['dysphagia'],
  },
  {
    term: 'Ataxia',
    definition:
      'Clumsy, uncoordinated movement or an unsteady, staggering walk caused by problems with balance pathways in the brain.',
    patterns: ['ataxia'],
  },
  {
    term: 'Paraesthesia',
    definition:
      'Abnormal skin sensations like pins-and-needles, tingling, prickling, or numbness.',
    patterns: ['paraesthesia'],
  },
  {
    term: 'Hemiparesis',
    definition:
      'Weakness affecting one entire side of the body (left or right arm and leg), classic in stroke.',
    patterns: ['hemiparesis'],
  },
  {
    term: 'Hemianopia',
    definition:
      'Loss of half of the normal visual field (for example, unable to see the left side out of both eyes) after a stroke.',
    patterns: ['hemianopia'],
  },
  {
    term: 'Ptosis',
    definition:
      'Drooping of one or both upper eyelids.',
    patterns: ['ptosis'],
  },
  {
    term: 'Diplopia',
    definition:
      'Seeing double (two images of a single object).',
    patterns: ['diplopia'],
  },
  {
    term: 'Ophthalmoplegia',
    definition:
      'Weakness or paralysis of the muscles that move the eyeballs.',
    patterns: ['ophthalmoplegia'],
  },
  {
    term: 'Meningism',
    definition:
      'A classic cluster of neck stiffness, severe headache, and sensitivity to bright light caused by irritation of the brain’s lining (e.g. meningitis or SAH).',
    patterns: ['meningism'],
  },
  {
    term: 'Photophobia',
    definition:
      'Painful sensitivity or discomfort when looking at bright light — a warning sign in meningitis, SAH, or migraine.',
    patterns: ['photophobia'],
  },
  {
    term: 'Papilloedema',
    definition:
      'Swelling at the back of the eye (optic disc) caused by dangerously high pressure inside the skull.',
    patterns: ['papilloedema'],
  },
  {
    term: 'Fasciculations',
    definition:
      'Small, visible involuntary muscle twitches under the skin.',
    patterns: ['fasciculations'],
  },
  {
    term: 'Spasticity',
    definition:
      'Tight, stiff muscles that resist stretching due to brain or spinal cord nerve damage.',
    patterns: ['spasticity'],
  },
  {
    term: 'Clonus',
    definition:
      'Rapid, rhythmic involuntary beating/jerking of a muscle (often the ankle) when stretched — shows nerve irritation or drug toxicity.',
    patterns: ['clonus'],
  },
  {
    term: 'Areflexia',
    definition:
      'Complete absence of normal tendon reflexes (like the knee-jerk reflex), classic in Guillain-Barré syndrome.',
    patterns: ['areflexia'],
  },
  {
    term: 'Hyperreflexia',
    definition:
      'Overactive, exaggerated tendon reflexes — often seen in toxicity (such as serotonin syndrome) or upper nerve injury.',
    patterns: ['hyperreflexia'],
  },
  {
    term: 'Bradykinesia',
    definition:
      'Abnormal slowness when starting or carrying out everyday physical movements — a hallmark feature of Parkinson’s disease.',
    patterns: ['bradykinesia'],
  },
  {
    term: 'Chorea',
    definition:
      'Brief, irregular, dance-like involuntary jerky movements that flow from one muscle group to another.',
    patterns: ['chorea'],
  },
  {
    term: 'Dystonia',
    definition:
      'Sustained or twisting involuntary muscle contractions that force parts of the body into unusual postures.',
    patterns: ['dystonia'],
  },
  {
    term: 'Myoclonus',
    definition:
      'Sudden, brief, shock-like involuntary muscle jerks.',
    patterns: ['myoclonus', 'myoclonic'],
  },
  {
    term: 'Post-Ictal',
    definition:
      'The recovery period straight after a seizure — patients are commonly drowsy, confused, or have aching muscles for minutes to hours.',
    patterns: ['post-ictally', 'post-ictal', 'postictal'],
  },
  {
    term: 'Status Epilepticus',
    definition:
      'A medical emergency where a seizure lasts 5+ minutes or repeated seizures happen back-to-back without waking up properly between them.',
    patterns: ['status epilepticus'],
  },
  {
    term: 'Todd’s Paresis',
    definition:
      'Temporary one-sided weakness after a seizure that looks like a stroke at first, but gradually wears off over hours.',
    patterns: ['Todd’s paresis', "Todd's paresis"],
  },
  {
    term: 'Prodrome',
    definition:
      'Early warning symptoms (like nausea, sweating, or lightheadedness before a faint) that signal an event is about to happen.',
    patterns: ['prodrome'],
  },
  {
    term: 'Encephalopathy',
    definition:
      'Impaired brain function causing confusion, drowsiness, or altered behaviour (e.g. from liver toxins, high BP, or severe drug toxicity).',
    patterns: ['encephalopathy'],
  },
  {
    term: 'Demyelination',
    definition:
      'Damage to the fatty insulating sheath (myelin) around nerves, slowing or blocking electrical signals.',
    patterns: ['demyelination', 'demyelinating', 'demyelinated'],
  },
  {
    term: 'Autonomic Dysreflexia',
    definition:
      'Life-threatening blood pressure spike in spinal cord injury patients (T6 or above), usually triggered below the injury by a blocked catheter or full bowel.',
    patterns: ['autonomic dysreflexia'],
  },
  {
    term: 'Saddle Anaesthesia',
    definition:
      'Numbness around the buttocks, groin, or inner thighs (the area touching a saddle) — an urgent red flag for Cauda Equina spinal nerve compression.',
    patterns: ['saddle anaesthesia'],
  },
  {
    term: 'Cauda Equina',
    definition:
      'Bundle of nerves at the base of the spine. Compression causes severe back pain, numbness around the groin, leg weakness, and bladder/bowel trouble.',
    patterns: ['Cauda Equina', 'cauda equina'],
  },
  {
    term: 'Subdural',
    definition:
      'Space just beneath the tough outer covering of the brain — bleeding here ("subdural haematoma") can build slowly after even minor head bumps, especially on blood thinners.',
    patterns: ['subdural'],
  },

  // =========================================================================
  // 5. GI, RENAL, ENDOCRINE, HAEMATOLOGY & GENERAL JARGON
  // =========================================================================
  {
    term: 'GI',
    expansion: 'Gastrointestinal',
    definition:
      'Relating to the stomach and digestive tract (gut).',
    patterns: ['GI'],
    caseSensitive: true,
  },
  {
    term: 'GORD',
    expansion: 'Gastro-Oesophageal Reflux Disease',
    definition:
      'Repeated backflow of stomach acid into the gullet, causing burning heartburn that can sometimes mimic cardiac chest pain.',
    patterns: ['GORD'],
    caseSensitive: true,
  },
  {
    term: 'IBD',
    expansion: 'Inflammatory Bowel Disease',
    definition:
      'Long-term inflammatory gut conditions, mainly Crohn’s disease and Ulcerative Colitis.',
    patterns: ['IBD'],
    caseSensitive: true,
  },
  {
    term: 'UC',
    expansion: 'Ulcerative Colitis',
    definition:
      'Inflammatory bowel disease causing continuous inflammation and ulcers in the lining of the large bowel (colon and rectum).',
    patterns: ['UC'],
    caseSensitive: true,
  },
  {
    term: 'RIF',
    expansion: 'Right Iliac Fossa',
    definition:
      'The lower-right corner of the abdomen (classic spot for appendicitis, ovarian, or ectopic pain).',
    patterns: ['RIF'],
    caseSensitive: true,
  },
  {
    term: 'RUQ',
    expansion: 'Right Upper Quadrant',
    definition:
      'The upper-right part of the abdomen (site of liver and gallbladder pain, and a pre-eclampsia red flag in pregnancy).',
    patterns: ['RUQ'],
    caseSensitive: true,
  },
  {
    term: 'PR',
    expansion: 'Per Rectum (Rectal)',
    definition:
      'Via the back passage (for example, PR bleeding from the lower bowel) — or the PR interval on an ECG.',
    patterns: ['PR'],
    caseSensitive: true,
  },
  {
    term: 'PV',
    expansion: 'Per Vaginam (Vaginal)',
    definition:
      'Via the vagina (e.g. PV bleeding in early or late pregnancy).',
    patterns: ['PV'],
    caseSensitive: true,
  },
  {
    term: 'LMP',
    expansion: 'Last Menstrual Period',
    definition:
      'The start date of a patient’s most recent period — helps assess possible pregnancy and gestational age.',
    patterns: ['LMP'],
    caseSensitive: true,
  },
  {
    term: 'EDD',
    expansion: 'Expected Date of Delivery',
    definition:
      'A pregnant patient’s estimated due date.',
    patterns: ['EDD'],
    caseSensitive: true,
  },
  {
    term: 'PPH',
    expansion: 'Postpartum Haemorrhage',
    definition:
      'Heavy bleeding (>500 mL) after childbirth — a major obstetric emergency.',
    patterns: ['PPH'],
    caseSensitive: true,
  },
  {
    term: 'TBSA',
    expansion: 'Total Body Surface Area',
    definition:
      'Percentage of the skin surface covered by a burn (one patient palm + fingers roughly equals 1% TBSA).',
    patterns: ['TBSA'],
    caseSensitive: true,
  },
  {
    term: '#NOF',
    expansion: 'Fractured Neck of Femur (Hip Fracture)',
    definition:
      'Break at the top of the thigh bone near the hip joint — classically makes the injured leg look shorter and turned outwards.',
    patterns: ['#NOF', 'NOF'],
    caseSensitive: true,
  },
  {
    term: 'RTC',
    expansion: 'Road Traffic Collision',
    definition:
      'UK emergency services term for a vehicle crash (car, motorbike, cyclist, or pedestrian collision).',
    patterns: ['RTC'],
    caseSensitive: true,
  },
  {
    term: 'CMHT',
    expansion: 'Community Mental Health Team',
    definition:
      'Local NHS mental health specialists supporting patients living in the community.',
    patterns: ['CMHT'],
    caseSensitive: true,
  },
  {
    term: 'PEG / RIG',
    expansion: 'Percutaneous Endoscopic / Radiologically Inserted Gastrostomy',
    definition:
      'A feeding tube placed directly through the tummy wall into the stomach for patients who cannot swallow safely.',
    patterns: ['PEG', 'RIG'],
    caseSensitive: true,
  },
  {
    term: 'AV Fistula',
    expansion: 'Arteriovenous Fistula',
    definition:
      'A surgically joined artery and vein (usually in an arm) used for kidney dialysis — carries high-pressure blood and a palpable buzzing "thrill". Never take BP or cannulate that arm.',
    patterns: ['AV fistula'],
  },
  {
    term: 'CKD',
    expansion: 'Chronic Kidney Disease',
    definition:
      'Long-term reduced kidney filtering ability, raising risks of fluid overload, high potassium, and medication build-up.',
    patterns: ['CKD'],
    caseSensitive: true,
  },
  {
    term: 'AKI',
    expansion: 'Acute Kidney Injury',
    definition:
      'Sudden drop in kidney function (often from dehydration, sepsis, or certain drugs), causing low urine output and toxin/potassium build-up.',
    patterns: ['AKI'],
    caseSensitive: true,
  },
  {
    term: 'UTI',
    expansion: 'Urinary Tract Infection',
    definition:
      'Infection in the bladder or kidneys — a very common hidden trigger of delirium and sepsis in older adults.',
    patterns: ['UTIs', 'UTI'],
    caseSensitive: true,
  },
  {
    term: 'BPH',
    expansion: 'Benign Prostatic Hyperplasia',
    definition:
      'Non-cancerous enlargement of the prostate gland that can squeeze the bladder outlet and cause urinary retention.',
    patterns: ['BPH'],
    caseSensitive: true,
  },
  {
    term: 'CLD',
    expansion: 'Chronic Liver Disease',
    definition:
      'Long-term liver damage/scarring (cirrhosis) affecting blood clotting, fluid balance, and toxin clearance.',
    patterns: ['CLD'],
    caseSensitive: true,
  },
  {
    term: 'DIOS',
    expansion: 'Distal Intestinal Obstruction Syndrome',
    definition:
      'A blockage in the lower small bowel caused by thick, sticky mucus and stool — specific to Cystic Fibrosis.',
    patterns: ['DIOS'],
    caseSensitive: true,
  },
  {
    term: 'DKA',
    expansion: 'Diabetic Ketoacidosis',
    definition:
      'Life-threatening diabetic emergency where missing insulin causes acid ketones to build up, driving dehydration, vomiting, and deep Kussmaul breathing.',
    patterns: ['DKA'],
    caseSensitive: true,
  },
  {
    term: 'HHS',
    expansion: 'Hyperosmolar Hyperglycaemic State',
    definition:
      'Life-threatening Type 2 diabetic emergency with extreme blood sugar (>30 mmol/L) and severe dehydration, usually without major ketones.',
    patterns: ['HHS'],
    caseSensitive: true,
  },
  {
    term: 'CGM',
    expansion: 'Continuous Glucose Monitor',
    definition:
      'Wearable arm/tummy skin sensor (e.g. Libre or Dexcom) that tracks interstitial sugar continuously — note readings can lag 5–15 minutes behind fingerprick BM.',
    patterns: ['CGM'],
    caseSensitive: true,
  },
  {
    term: 'AVP',
    expansion: 'Arginine Vasopressin (Antidiuretic Hormone / ADH)',
    definition:
      'Brain hormone that tells the kidneys to hold onto water. Lack of it causes Diabetes Insipidus.',
    patterns: ['AVP'],
    caseSensitive: true,
  },
  {
    term: 'SCD',
    expansion: 'Sickle Cell Disease',
    definition:
      'Inherited blood disorder where red blood cells turn sickle-shaped, blocking tiny vessels (causing severe pain crises) and risking chest crises or sepsis.',
    patterns: ['SCD'],
    caseSensitive: true,
  },
  {
    term: 'SLE',
    expansion: 'Systemic Lupus Erythematosus',
    definition:
      'Autoimmune disease where the immune system inflames joints, skin, kidneys, lungs, and the heart’s lining.',
    patterns: ['SLE'],
    caseSensitive: true,
  },
  {
    term: 'EDS / hEDS / vEDS',
    expansion: 'Ehlers-Danlos Syndrome (Hypermobile / Vascular)',
    definition:
      'Inherited connective-tissue condition: Hypermobile EDS (hEDS) causes joint dislocations and PoTS, while Vascular EDS (vEDS) makes arteries and organs dangerously fragile.',
    patterns: ['hEDS', 'vEDS', 'EDS'],
    caseSensitive: true,
  },
  {
    term: 'APS',
    expansion: 'Antiphospholipid Syndrome',
    definition:
      'Autoimmune "sticky blood" clotting disorder causing blood clots in both veins and arteries, usually treated with lifelong warfarin.',
    patterns: ['APS', 'CAPS'],
    caseSensitive: true,
  },
  {
    term: 'MCAS',
    expansion: 'Mast Cell Activation Syndrome',
    definition:
      'Condition where allergy cells release excessive histamine and chemicals unpredictably, causing sudden flushing, hives, wheezing, or low BP.',
    patterns: ['MCAS'],
    caseSensitive: true,
  },
  {
    term: 'T1DM / T2DM',
    expansion: 'Type 1 / Type 2 Diabetes Mellitus',
    definition:
      'Metabolic conditions causing high blood sugar — Type 1 requires lifelong insulin and carries high DKA risk; Type 2 is managed with diet, tablets, and/or insulin.',
    patterns: ['T1DM', 'T2DM'],
    caseSensitive: true,
  },
  {
    term: 'UGIB / LGIB',
    expansion: 'Upper / Lower Gastrointestinal Bleed',
    definition:
      'Bleeding from the oesophagus/stomach (UGIB — vomiting blood or black melaena stool) or lower bowel (LGIB — fresh red rectal bleeding).',
    patterns: ['UGIB', 'LGIB'],
    caseSensitive: true,
  },
  {
    term: 'PUD',
    expansion: 'Peptic Ulcer Disease',
    definition:
      'Sores in the lining of the stomach or upper small bowel causing burning upper tummy pain and risk of serious bleeding or perforation.',
    patterns: ['PUD'],
    caseSensitive: true,
  },
  {
    term: 'IBS',
    expansion: 'Irritable Bowel Syndrome',
    definition:
      'Common functional gut disorder causing cramping abdominal pain, bloating, diarrhoea, and/or constipation without bowel inflammation.',
    patterns: ['IBS'],
    caseSensitive: true,
  },
  {
    term: 'SBO / LBO',
    expansion: 'Small / Large Bowel Obstruction',
    definition:
      'Mechanical blockage of the small or large intestine causing colicky tummy pain, bilious/faeculent vomiting, swelling, and absent stool/wind.',
    patterns: ['SBO', 'LBO'],
    caseSensitive: true,
  },
  {
    term: 'LUQ / LIF',
    expansion: 'Left Upper Quadrant / Left Iliac Fossa',
    definition:
      'Abdominal regions: LUQ (upper-left tummy over spleen and stomach) and LIF (lower-left tummy — classic site for diverticulitis or ovarian pain).',
    patterns: ['LUQ', 'LIF'],
    caseSensitive: true,
  },
  {
    term: 'ESRF / ESRD',
    expansion: 'End-Stage Renal Failure / Disease',
    definition:
      'Advanced permanent kidney failure requiring regular dialysis or kidney transplant.',
    patterns: ['ESRF', 'ESRD'],
    caseSensitive: true,
  },
  {
    term: 'SPC / IDC / TWOC',
    expansion: 'Suprapubic Catheter / Indwelling Catheter / Trial Without Catheter',
    definition:
      'Urinary catheter shorthand — blocked catheters are a classic hidden cause of agitation, sepsis, or autonomic dysreflexia.',
    patterns: ['SPC', 'IDC', 'TWOC'],
    caseSensitive: true,
  },
  {
    term: 'RA / OA',
    expansion: 'Rheumatoid Arthritis / Osteoarthritis',
    definition:
      'RA is an autoimmune inflammatory arthritis (often treated with steroids or DMARDs); OA is wear-and-tear joint degeneration.',
    patterns: ['RA', 'OA'],
    caseSensitive: true,
  },
  {
    term: 'APH',
    expansion: 'Antepartum Haemorrhage',
    definition:
      'Vaginal bleeding from 24 weeks of pregnancy until birth — an obstetric red flag for placenta praevia or placental abruption.',
    patterns: ['APH'],
    caseSensitive: true,
  },
  {
    term: 'PID',
    expansion: 'Pelvic Inflammatory Disease',
    definition:
      'Infection of the upper female reproductive organs causing lower abdominal pain, fever, and discharge.',
    patterns: ['PID'],
    caseSensitive: true,
  },
  {
    term: 'SROM / PROM',
    expansion: 'Spontaneous / Premature Rupture of Membranes',
    definition:
      'Water breaking before labour or prematurely (SROM at term; PROM before labour starts).',
    patterns: ['SROM', 'PROM'],
    caseSensitive: true,
  },
  {
    term: 'CTG',
    expansion: 'Cardiotocography',
    definition:
      'Continuous maternity hospital trace monitoring the baby’s heart rate alongside uterine contractions.',
    patterns: ['CTG'],
    caseSensitive: true,
  },
  {
    term: 'SUDI / SIDS',
    expansion: 'Sudden Unexpected Death in Infancy / Sudden Infant Death Syndrome',
    definition:
      'Unexplained sudden death of an infant requiring sensitive family support alongside structured NHS multi-agency child-death procedures.',
    patterns: ['SUDI', 'SIDS'],
    caseSensitive: true,
  },
  {
    term: 'NAI',
    expansion: 'Non-Accidental Injury',
    definition:
      'Injuries suspected to be caused by physical abuse or neglect rather than an accident — an urgent safeguarding concern requiring escalation.',
    patterns: ['NAI'],
    caseSensitive: true,
  },
  {
    term: 'Haematemesis',
    definition:
      'Vomiting up blood — either bright red fresh blood or dark brown "coffee-ground" partially digested blood.',
    patterns: ['haematemesis'],
  },
  {
    term: 'Melaena',
    definition:
      'Jet-black, tar-like, foul-smelling stool caused by digested blood from bleeding high up in the stomach or small bowel.',
    patterns: ['melaena'],
  },
  {
    term: 'Haematuria',
    definition:
      'Blood present in the urine (either visibly red/pink or detected on testing).',
    patterns: ['haematuria'],
  },
  {
    term: 'Dysuria',
    definition:
      'Pain, burning, or stinging when passing urine.',
    patterns: ['dysuria'],
  },
  {
    term: 'Oliguria / Anuria',
    definition:
      'Oliguria means passing very little urine; anuria means passing practically none — a key red flag for shock, sepsis, or acute kidney failure.',
    patterns: ['oliguria', 'anuria'],
  },
  {
    term: 'Polyuria',
    definition:
      'Passing abnormally large volumes of urine frequently (common in uncontrolled diabetes or diuretic use).',
    patterns: ['polyuria'],
  },
  {
    term: 'Polydipsia',
    definition:
      'Extreme, unquenchable thirst (classic early sign of high blood sugar / DKA or Diabetes Insipidus).',
    patterns: ['polydipsia'],
  },
  {
    term: 'Ascites',
    definition:
      'Abnormal build-up of free fluid inside the tummy cavity, most commonly due to advanced liver cirrhosis or heart failure.',
    patterns: ['ascites', 'ascitic'],
  },
  {
    term: 'Varices',
    definition:
      'Swollen, fragile veins (especially in the lower gullet in liver cirrhosis) under high pressure that can burst and cause torrential bleeding.',
    patterns: ['varices', 'variceal'],
  },
  {
    term: 'Jaundice',
    definition:
      'Yellowing of the whites of the eyes and skin caused by bilirubin build-up (from liver disease, blocked bile ducts, or red cell breakdown).',
    patterns: ['jaundice'],
  },
  {
    term: 'Asterixis',
    definition:
      'A coarse "flapping" tremor of the outstretched hands — a classic sign of severe CO₂ retention in COPD or toxin build-up in liver failure.',
    patterns: ['asterixis'],
  },
  {
    term: 'Guarding',
    definition:
      'Involuntary tensing of the abdominal muscles when pressed — a warning sign of painful inflammation inside the tummy lining (peritonitis).',
    patterns: ['guarding'],
  },
  {
    term: 'Rebound Tenderness',
    definition:
      'Sharp pain that worsens the moment pressing fingers are suddenly lifted off the abdomen — suggests irritation of the tummy lining (peritonitis).',
    patterns: ['rebound tenderness'],
  },
  {
    term: 'Peritonitis',
    definition:
      'Serious inflammation or infection of the thin membrane lining the inside of the abdomen, often causing a rigid "board-like" tummy and shock.',
    patterns: ['peritonitic', 'peritonitis'],
  },
  {
    term: 'Ileus',
    definition:
      'Temporary standstill of normal gut movement (so food, fluid, and gas back up without a physical blockage).',
    patterns: ['ileus'],
  },
  {
    term: 'Steatorrhoea',
    definition:
      'Pale, bulky, greasy stools that float and are hard to flush — happens when the gut isn’t absorbing fat properly.',
    patterns: ['steatorrhoea'],
  },
  {
    term: 'Cachexia',
    definition:
      'Severe weight loss and muscle wasting seen in advanced chronic illness.',
    patterns: ['cachexia'],
  },
  {
    term: 'Odynophagia',
    definition:
      'Sharp pain when swallowing (different from dysphagia, which means trouble getting food down).',
    patterns: ['odynophagia'],
  },
  {
    term: 'Epigastric',
    definition:
      'The upper-middle tummy area just below the breastbone — pain here can be stomach ulcer/reflux OR an inferior heart attack.',
    patterns: ['epigastrium', 'epigastric'],
  },
  {
    term: 'Retrosternal',
    definition:
      'Located directly behind the breastbone (sternum) in the centre of the chest.',
    patterns: ['retrosternal'],
  },
  {
    term: 'Suprapubic',
    definition:
      'The lower-middle tummy area just above the pubic bone (right over the urinary bladder).',
    patterns: ['suprapubic'],
  },
  {
    term: 'Haemarthrosis',
    definition:
      'Bleeding directly into a joint space (such as the knee or elbow), making it hot, swollen, and painful — classic in haemophilia.',
    patterns: ['haemarthrosis'],
  },
  {
    term: 'Haematoma',
    definition:
      'A localised collection or swelling of blood outside blood vessels (like a deep bruise or lump on the scalp).',
    patterns: ['haematomas', 'haematoma'],
  },
  {
    term: 'Petechiae',
    definition:
      'Tiny pinpoint red or purple spots under the skin from minor capillary bleeding that do NOT fade when pressed with a glass.',
    patterns: ['petechiae', 'petechial'],
  },
  {
    term: 'Purpuric Rash',
    definition:
      'Larger purple-red bruise-like spots under the skin that don’t fade under pressure — an urgent sepsis / meningococcal red flag.',
    patterns: ['purpuric'],
  },
  {
    term: 'Non-Blanching',
    definition:
      'A rash or spot that stays red/purple and does NOT turn pale when a clear drinking glass is pressed firmly against it — a meningococcal sepsis red flag.',
    patterns: ['non-blanching'],
  },
  {
    term: 'Urticaria',
    definition:
      'Raised, itchy, red skin welts ("hives" or nettle rash) seen in allergic reactions and anaphylaxis.',
    patterns: ['urticaria'],
  },
  {
    term: 'Angioedema',
    definition:
      'Sudden swelling deep under the skin or airway lining (lips, tongue, eyelids, throat) — an airway red flag in anaphylaxis and ACE-inhibitor reactions.',
    patterns: ['angioedema'],
  },
  {
    term: 'Rhabdomyolysis',
    definition:
      'Rapid breakdown of damaged skeletal muscle (from long lies on the floor, crush injuries, or seizures), releasing muscle proteins that can block the kidneys.',
    patterns: ['rhabdomyolysis'],
  },
  {
    term: 'Myoglobinuria',
    definition:
      'Dark "tea-coloured" or Coca-Cola urine caused by muscle breakdown (rhabdomyolysis) passing through the kidneys.',
    patterns: ['myoglobinuria'],
  },
  {
    term: 'Exsanguination',
    definition:
      'Rapid, massive blood loss severe enough to cause death if bleeding is not stopped immediately.',
    patterns: ['exsanguination'],
  },
  {
    term: 'Coagulopathy',
    definition:
      'Impaired blood clotting ability, meaning minor injuries or internal bleeds keep bleeding much longer than normal.',
    patterns: ['coagulopathy'],
  },
  {
    term: 'Thromboprophylaxis',
    definition:
      'Preventative medicines (like blood-thinning injections) or stockings given to stop DVT/PE clots in immobile patients.',
    patterns: ['thromboprophylaxis'],
  },
  {
    term: 'Thromboembolism',
    definition:
      'A blood clot that forms in one vessel, breaks loose, and travels through the bloodstream to block another vessel (like a PE or stroke).',
    patterns: ['thromboembolism'],
  },
  {
    term: 'Asplenia / Hyposplenism',
    definition:
      'Having no spleen or a poorly working spleen (e.g. after surgery, Sickle Cell, or Coeliac disease) — leaves patients at high risk of sudden severe sepsis.',
    patterns: ['asplenia', 'hyposplenism'],
  },
  {
    term: 'Neutropenic Sepsis',
    definition:
      'Medical emergency where a patient with wiped-out white blood cells (usually within 6 weeks of chemotherapy) develops a fever or looks unwell — can deteriorate rapidly.',
    patterns: ['neutropenic sepsis'],
  },
  {
    term: 'Urosepsis',
    definition:
      'Life-threatening sepsis spreading into the bloodstream from a urinary tract or kidney infection.',
    patterns: ['urosepsis'],
  },
  {
    term: 'Ketoacidosis',
    definition:
      'Dangerous acid build-up in the blood caused by acidic ketone bodies when the body cannot use glucose properly.',
    patterns: ['ketoacidosis'],
  },
  {
    term: 'Gluconeogenesis',
    definition:
      'The liver’s process of making fresh emergency glucose from non-sugar stores during fasting or stress.',
    patterns: ['gluconeogenesis'],
  },
  {
    term: 'Hyperkalaemia',
    definition:
      'Dangerously high blood potassium (common in kidney failure or DKA) — irritates the heart’s wiring and can cause sudden cardiac arrest.',
    patterns: ['hyperkalaemia', 'hyperkalaemic'],
  },
  {
    term: 'Hypokalaemia',
    definition:
      'Low blood potassium (often from water tablets or severe D&V), causing muscle weakness, cramps, and abnormal heart rhythms.',
    patterns: ['hypokalaemia', 'hypokalaemic'],
  },
  {
    term: 'Hyponatraemia',
    definition:
      'Low blood sodium — severe or sudden drops cause brain swelling, confusion, lethargy, and seizures.',
    patterns: ['hyponatraemia', 'hyponatraemic'],
  },
  {
    term: 'Hypernatraemia',
    definition:
      'High blood sodium, usually from severe water loss/dehydration, causing intense thirst, confusion, and seizures.',
    patterns: ['hypernatraemia', 'hypernatraemic'],
  },
  {
    term: 'Hypocalcaemia',
    definition:
      'Low blood calcium — causes tingling around the mouth/fingers, muscle spasms, and prolonged QTc on an ECG.',
    patterns: ['hypocalcaemia'],
  },
  {
    term: 'Hypercalcaemia',
    definition:
      'High blood calcium — causes tummy pain, vomiting, confusion, dehydration, and shortened QT intervals on ECG.',
    patterns: ['hypercalcaemia', 'hypercalcaemic'],
  },
  {
    term: 'Hypoglycaemia',
    definition:
      'Low blood sugar (under 4.0 mmol/L) — starves the brain of fuel, causing sweating, tremor, confusion, stroke-like signs, seizures, or coma.',
    patterns: ['hypoglycaemia', 'hypoglycaemic', 'hypoglycaemics'],
  },
  {
    term: 'Hyperglycaemia',
    definition:
      'High blood sugar — if severe or paired with illness, can lead to DKA or extreme dehydration (HHS).',
    patterns: ['hyperglycaemia', 'hyperglycaemic'],
  },
  {
    term: 'Acidosis',
    definition:
      'Too much acid in the blood (from poor breathing clearing CO₂, DKA ketones, lactic shock, or poisoning), impairing organs and heart rhythm.',
    patterns: ['acidosis', 'acidotic'],
  },
  {
    term: 'Alkalosis',
    definition:
      'Blood becoming too alkaline (for instance from rapid over-breathing blowing off CO₂ in early aspirin toxicity or panic).',
    patterns: ['alkalosis'],
  },
  {
    term: 'Hypothermia',
    definition:
      'Dangerously low core body temperature (under 35.0°C) — slows the heart and brain, and worsens bleeding in trauma.',
    patterns: ['hypothermia'],
  },
  {
    term: 'Hyperthermia / Hyperpyrexia',
    definition:
      'Dangerously high body temperature (often >40°C) caused by heatstroke, drug toxicity, or severe infection rather than normal mild fever.',
    patterns: ['hyperthermia', 'hyperpyrexia'],
  },
  {
    term: 'Rigors',
    definition:
      'Violent, uncontrollable shivering fits paired with a high fever — a strong warning sign of bloodstream infection / sepsis.',
    patterns: ['rigors'],
  },
  {
    term: 'Mydriasis',
    definition:
      'Unusually wide, dilated pupils (classic sign of anticholinergic or stimulant overdose).',
    patterns: ['mydriasis'],
  },
  {
    term: 'Tinnitus',
    definition:
      'Ringing, buzzing, or hissing sounds in the ears — an early warning clue of aspirin (salicylate) toxicity.',
    patterns: ['tinnitus'],
  },
  {
    term: 'Extravasation',
    definition:
      'Accidental leaking of an IV medicine out of the vein into surrounding tissues, which can blister or damage tissue.',
    patterns: ['extravasation'],
  },
  {
    term: 'Iatrogenic',
    definition:
      'Caused unintentionally by a medical treatment, procedure, or medication.',
    patterns: ['iatrogenic'],
  },
  {
    term: 'Prophylaxis',
    definition:
      'Preventative treatment given to stop a problem (like migraine, blood clots, or infection) before it happens.',
    patterns: ['prophylaxis', 'prophylactic'],
  },
  {
    term: 'Contraindicated',
    definition:
      'Unsafe to give because a specific drug or action could seriously harm that patient.',
    patterns: ['contraindicated'],
  },
  {
    term: 'Occult',
    definition:
      'Hidden or not immediately obvious from the outside (such as "occult internal bleeding" with no visible wound).',
    patterns: ['occult'],
  },
  {
    term: 'Refractory',
    definition:
      'Stubborn or failing to respond to standard initial treatment (e.g. blood pressure that stays low despite fluids).',
    patterns: ['refractory'],
  },
  {
    term: 'Labile',
    definition:
      'Unstable and swinging rapidly up and down (e.g. "labile BP").',
    patterns: ['labile'],
  },
  {
    term: 'Paroxysmal',
    definition:
      'Coming on in sudden, unpredictable bursts or attacks that start and stop abruptly.',
    patterns: ['paroxysmal'],
  },
  {
    term: 'Idiopathic',
    definition:
      'Arising spontaneously with no clear underlying cause identified.',
    patterns: ['idiopathic'],
  },
  {
    term: 'Autoimmune',
    definition:
      'Where the body’s own immune defence system mistakenly attacks healthy cells and tissues.',
    patterns: ['autoimmune'],
  },
  {
    term: 'Immunosuppression',
    definition:
      'Weakened immune defences (usually from steroids, chemotherapy, or transplant/arthritis drugs) that raise severe infection risk and can hide fever.',
    patterns: ['immunosuppression', 'immunosuppressive', 'immunosuppressants'],
  },
  {
    term: 'Oedema',
    definition:
      'Fluid swelling trapped in body tissues — e.g. swollen ankles or fluid inside the lungs (pulmonary oedema).',
    patterns: ['oedema'],
  },

  // =========================================================================
  // 6. PHARMACOLOGY, ROUTES & DRUG CLASSES
  // =========================================================================
  {
    term: 'IV',
    expansion: 'Intravenous',
    definition:
      'Given directly into a vein for rapid effect.',
    patterns: ['IV'],
    caseSensitive: true,
  },
  {
    term: 'IM',
    expansion: 'Intramuscular',
    definition:
      'Injected deep into a large muscle (such as the outer thigh or upper arm).',
    patterns: ['IM'],
    caseSensitive: true,
  },
  {
    term: 'IO',
    expansion: 'Intraosseous',
    definition:
      'Emergency access drilled into bone marrow (usually shin or upper arm) when an IV drip cannot be placed quickly.',
    patterns: ['IO'],
    caseSensitive: true,
  },
  {
    term: 'SC',
    expansion: 'Subcutaneous',
    definition:
      'Injected just beneath the skin into the fatty layer (e.g. insulin or blood-thinning injections).',
    patterns: ['SC'],
    caseSensitive: true,
  },
  {
    term: 'PO',
    expansion: 'Per Os (By Mouth / Oral)',
    definition:
      'Taken orally (swallowed tablets or liquid).',
    patterns: ['PO'],
    caseSensitive: true,
  },
  {
    term: 'SL',
    expansion: 'Sublingual',
    definition:
      'Dissolved or sprayed under the tongue for rapid absorption straight into the bloodstream (e.g. GTN).',
    patterns: ['SL'],
    caseSensitive: true,
  },
  {
    term: 'NPA',
    expansion: 'Nasopharyngeal Airway',
    definition:
      'Soft curved tube inserted through a nostril to keep the upper airway open in semi-conscious patients.',
    patterns: ['NPA'],
    caseSensitive: true,
  },
  {
    term: 'DOAC',
    expansion: 'Direct Oral Anticoagulant',
    definition:
      'Modern blood thinner (apixaban, rivaroxaban, edoxaban, dabigatran) — major trauma red flag because even minor head knocks risk delayed brain bleeds.',
    patterns: ['DOACs', 'DOAC'],
    caseSensitive: true,
  },
  {
    term: 'INR',
    expansion: 'International Normalised Ratio',
    definition:
      'Blood test measuring how thin the blood is on warfarin (normal ~1.0; usually kept between 2.0–3.5 on warfarin — high INRs raise bleeding risk).',
    patterns: ['INR', 'INRs'],
    caseSensitive: true,
  },
  {
    term: 'NSAID',
    expansion: 'Non-Steroidal Anti-Inflammatory Drug',
    definition:
      'Anti-inflammatory painkillers like ibuprofen, naproxen, or diclofenac — can irritate the stomach (GI bleeds), strain kidneys, and trigger some asthmatics.',
    patterns: ['NSAIDs', 'NSAID'],
    caseSensitive: true,
  },
  {
    term: 'TCA',
    expansion: 'Tricyclic Antidepressant',
    definition:
      'Class of antidepressants (e.g. amitriptyline) often used in low doses for nerve pain, but dangerously toxic to the heart and brain in overdose.',
    patterns: ['TCAs', 'TCA'],
    caseSensitive: true,
  },
  {
    term: 'SSRI',
    expansion: 'Selective Serotonin Reuptake Inhibitor',
    definition:
      'Common first-line antidepressant group (e.g. sertraline, citalopram, fluoxetine) that increases brain serotonin.',
    patterns: ['SSRIs', 'SSRI'],
    caseSensitive: true,
  },
  {
    term: 'ACE Inhibitor (ACEi)',
    expansion: 'Angiotensin-Converting Enzyme Inhibitor',
    definition:
      'Common blood-pressure and heart-failure drugs ending in "-pril" (e.g. ramipril, lisinopril) — can rarely cause sudden tongue/lip angioedema.',
    patterns: ['ACE inhibitors', 'ACE inhibitor', 'ACEi'],
  },
  {
    term: 'ARB',
    expansion: 'Angiotensin Receptor Blocker',
    definition:
      'Blood-pressure and heart-failure drugs ending in "-sartan" (e.g. losartan, candesartan), similar to ACE inhibitors without the dry cough.',
    patterns: ['ARBs', 'ARB'],
    caseSensitive: true,
  },
  {
    term: 'SGLT2 Inhibitor',
    expansion: 'Sodium-Glucose Co-Transporter 2 Inhibitor',
    definition:
      'Diabetes, heart-failure, and kidney drugs ending in "-flozin" (e.g. dapagliflozin) — can rarely trigger ketoacidosis even with normal blood sugars.',
    patterns: ['SGLT2 inhibitors', 'SGLT2 inhibitor', 'SGLT2i', 'SGLT2'],
    caseSensitive: true,
  },
  {
    term: 'DPP-4 Inhibitor',
    expansion: 'Dipeptidyl Peptidase-4 Inhibitor',
    definition:
      'Type 2 diabetes tablets ending in "-gliptin" (e.g. sitagliptin) that help boost mealtime insulin gently without causing hypos on their own.',
    patterns: ['DPP-4'],
    caseSensitive: true,
  },
  {
    term: 'GLP-1 Analogue',
    expansion: 'Glucagon-Like Peptide-1 Receptor Agonist',
    definition:
      'Diabetes/weight-loss medicines like semaglutide that slow stomach emptying and boost insulin release after meals.',
    patterns: ['GLP-1'],
    caseSensitive: true,
  },
  {
    term: 'MRA',
    expansion: 'Mineralocorticoid Receptor Antagonist',
    definition:
      'Potassium-sparing fluid tablet (like spironolactone or eplerenone) used in heart failure and liver ascites — can raise blood potassium.',
    patterns: ['MRA'],
    caseSensitive: true,
  },
  {
    term: 'PPI',
    expansion: 'Proton Pump Inhibitor',
    definition:
      'Acid-suppressing stomach medicines ending in "-prazole" (e.g. omeprazole, lansoprazole) protecting against reflux and ulcers.',
    patterns: ['PPIs', 'PPI'],
    caseSensitive: true,
  },
  {
    term: 'GTN',
    expansion: 'Glyceryl Trinitrate',
    definition:
      'Fast-acting vasodilator spray or tablet given under the tongue to widen blood vessels and relieve angina chest pain or high BP in pulmonary oedema.',
    patterns: ['GTN'],
    caseSensitive: true,
  },
  {
    term: 'SABA',
    expansion: 'Short-Acting Beta-2 Agonist',
    definition:
      'Fast "reliever" blue inhaler (like salbutamol) that relaxes tight airways within minutes.',
    patterns: ['SABA'],
    caseSensitive: true,
  },
  {
    term: 'LABA',
    expansion: 'Long-Acting Beta-2 Agonist',
    definition:
      'Long-acting airway-opening inhaler medicine (e.g. formoterol, salmeterol) taken daily to keep airways open for 12–24 hours.',
    patterns: ['LABA'],
    caseSensitive: true,
  },
  {
    term: 'LAMA',
    expansion: 'Long-Acting Muscarinic Antagonist',
    definition:
      'Long-acting inhaler drug (e.g. tiotropium, glycopyrronium) that dries secretions slightly and keeps COPD/asthma airways open.',
    patterns: ['LAMA'],
    caseSensitive: true,
  },
  {
    term: 'ICS',
    expansion: 'Inhaled Corticosteroid',
    definition:
      'Daily "preventer" steroid inhaler (e.g. beclometasone, budesonide) that calms ongoing airway inflammation.',
    patterns: ['ICS'],
    caseSensitive: true,
  },
  {
    term: 'MART',
    expansion: 'Maintenance and Reliever Therapy',
    definition:
      'Asthma treatment plan using a single combined ICS/formoterol inhaler both every day and as the fast reliever during flare-ups.',
    patterns: ['MART'],
    caseSensitive: true,
  },
  {
    term: 'DMARD',
    expansion: 'Disease-Modifying Anti-Rheumatic Drug',
    definition:
      'Specialist arthritis medicines (like methotrexate or biologics) that suppress immune joint damage — patients have higher risk of severe infection.',
    patterns: ['csDMARDs', 'DMARDs', 'DMARD'],
    caseSensitive: true,
  },
  {
    term: 'IVIG',
    expansion: 'Intravenous Immunoglobulin',
    definition:
      'Hospital drip of pooled protective antibodies used to calm severe autoimmune nerve flares like Myasthenia Gravis or Guillain-Barré syndrome.',
    patterns: ['IVIG'],
    caseSensitive: true,
  },
  {
    term: 'DDAVP',
    expansion: 'Desmopressin',
    definition:
      'Synthetic water-conserving hormone used to treat Diabetes Insipidus and mild bleeding disorders.',
    patterns: ['DDAVP'],
    caseSensitive: true,
  },
  {
    term: 'HRT',
    expansion: 'Hormone Replacement Therapy',
    definition:
      'Oestrogen/progestogen treatment for menopause symptoms; oral tablets carry a small extra risk of blood clots (DVT/PE).',
    patterns: ['HRT'],
    caseSensitive: true,
  },
  {
    term: 'COCP',
    expansion: 'Combined Oral Contraceptive Pill',
    definition:
      'Oestrogen + progestogen birth-control pill — slightly increases the risk of blood clots (DVT/PE).',
    patterns: ['COCP'],
    caseSensitive: true,
  },
  {
    term: 'OD / BD / TDS / QDS',
    expansion: 'Once, Twice, Three, or Four Times Daily',
    definition:
      'Standard UK prescription dosing abbreviations on blister packs and med lists: OD (once daily), BD (twice daily), TDS (three times daily), QDS (four times daily).',
    patterns: ['OD', 'BD', 'TDS', 'QDS'],
    caseSensitive: true,
  },
  {
    term: 'PRN',
    expansion: 'Pro Re Nata (As Required)',
    definition:
      'Medication taken only when symptoms occur (e.g. salbutamol inhaler or paracetamol as needed) rather than on a fixed daily schedule.',
    patterns: ['PRN'],
    caseSensitive: true,
  },
  {
    term: 'OM / ON',
    expansion: 'Every Morning / Every Night',
    definition:
      'Prescription abbreviations telling a patient to take a dose in the morning (OM — common for water tablets) or at bedtime (ON — common for statins).',
    patterns: ['OM', 'ON'],
    caseSensitive: true,
  },
  {
    term: 'STAT',
    expansion: 'Statim (Immediately)',
    definition:
      'Given immediately as a single urgent dose right now.',
    patterns: ['STAT'],
    caseSensitive: true,
  },
  {
    term: 'MR / XL',
    expansion: 'Modified Release / Extended Release',
    definition:
      'Slow-release tablets or capsules designed to release medicine over 12–24 hours — overdoses cause delayed and prolonged toxicity.',
    patterns: ['MR', 'XL'],
    caseSensitive: true,
  },
  {
    term: 'EC / GR',
    expansion: 'Enteric-Coated / Gastro-Resistant',
    definition:
      'Special coating stopping a tablet dissolving in stomach acid (dissolves further down in the gut instead).',
    patterns: ['EC', 'GR'],
    caseSensitive: true,
  },
  {
    term: 'MDI / DPI',
    expansion: 'Metered Dose Inhaler / Dry Powder Inhaler',
    definition:
      'Standard aerosol spray puffer (MDI, best used with a spacer) versus breath-actuated dry-powder inhaler (DPI, like Turbohaler or Accuhaler).',
    patterns: ['MDI', 'DPI'],
    caseSensitive: true,
  },
  {
    term: 'NEB',
    expansion: 'Nebulised / Nebuliser',
    definition:
      'Liquid medicine (like salbutamol or ipratropium) turned into an inhaled mist driven by oxygen or compressed air.',
    patterns: ['NEBs', 'NEB'],
    caseSensitive: true,
  },
  {
    term: 'IN',
    expansion: 'Intranasal',
    definition:
      'Sprayed into the nostril (used via mucosal atomiser device for rapid needle-free pain relief or naloxone).',
    patterns: ['IN'],
    caseSensitive: true,
  },
  {
    term: 'rINN',
    expansion: 'Recommended International Nonproprietary Name',
    definition:
      'The official generic drug name used in the UK BNF (e.g. adrenaline, salbutamol, paracetamol) rather than brand names.',
    patterns: ['rINN'],
    caseSensitive: true,
  },
  {
    term: 'OTC / POM',
    expansion: 'Over-the-Counter / Prescription-Only Medicine',
    definition:
      'Medicines bought freely from pharmacies/shops (OTC) versus medicines legally needing a prescription or PGD (POM).',
    patterns: ['OTC', 'POM'],
    caseSensitive: true,
  },
  {
    term: 'Anticholinergic / Antimuscarinic',
    definition:
      'Blocking acetylcholine signals — in overdose causes "hot, dry, red, blind, mad" signs: fast HR, dilated pupils, dry flushed skin, urinary retention, and confusion.',
    patterns: ['anticholinergic', 'anticholinergics', 'antimuscarinic'],
  },
  {
    term: 'Sympathomimetic',
    definition:
      'A drug (like adrenaline) that mimics the body’s "fight-or-flight" nervous system, raising heart rate, blood pressure, and opening airways.',
    patterns: ['sympathomimetic'],
  },
  {
    term: 'Vasodilator / Vasodilation',
    definition:
      'Widening of blood vessels, which lowers blood pressure (and in overdose can cause warm flushed skin and stubborn low BP).',
    patterns: ['vasodilators', 'vasodilator', 'vasodilatory', 'vasodilation'],
  },
  {
    term: 'Vasoconstriction',
    definition:
      'Squeezing/narrowing of blood vessels, which raises blood pressure and redirects blood toward vital organs.',
    patterns: ['vasoconstrictor', 'vasoconstrictors', 'vasoconstriction'],
  },
  {
    term: 'Antiplatelet',
    definition:
      'Medicine (like aspirin or clopidogrel) that stops blood platelets sticking together — prevents heart attacks/strokes, but increases bleeding.',
    patterns: ['antiplatelets', 'antiplatelet'],
  },
  {
    term: 'Anticoagulant',
    definition:
      'Blood-thinning drug (warfarin, DOACs, or heparin) that slows clot formation — any head injury or trauma carries high internal bleeding risk.',
    patterns: ['anticoagulated', 'anticoagulants', 'anticoagulant', 'anticoagulation'],
  },
  {
    term: 'Fibrinolytic / Thrombolytic',
    definition:
      '"Clot-busting" emergency medicine (like alteplase) that dissolves established blood clots in acute stroke, heart attack, or massive PE.',
    patterns: ['fibrinolytic', 'fibrinolysis', 'thrombolytic', 'thrombolysis'],
  },
  {
    term: 'Analgesia',
    definition:
      'Pain-relieving treatment or painkiller medicines.',
    patterns: ['analgesia'],
  },
  {
    term: 'Diuretic',
    definition:
      '"Water tablet" (like furosemide) that makes the kidneys flush out extra salt and water, easing heart failure and high BP.',
    patterns: ['diuretics', 'diuretic', 'diuresis'],
  },
  {
    term: 'Corticosteroid',
    definition:
      'Steroid medicine (like prednisolone or hydrocortisone) that calms inflammation and supports stress blood pressure. Long-term users need extra steroid in acute illness.',
    patterns: ['corticosteroids', 'corticosteroid'],
  },
  {
    term: 'Toxidrome',
    definition:
      'A recognisable cluster of vital signs and symptoms caused by a specific class of poison or overdose.',
    patterns: ['toxidrome'],
  },
  {
    term: 'Synergistic',
    definition:
      'When two drugs taken together multiply each other’s effects (or toxicity) beyond what either would do alone.',
    patterns: ['synergistic'],
  },
  {
    term: 'Polypharmacy',
    definition:
      'Taking multiple regular medications at the same time (common in older adults), raising the chance of side effects, falls, and drug interactions.',
    patterns: ['polypharmacy'],
  },
  {
    term: 'Half-Life',
    definition:
      'How long it takes the body to clear half of a drug from the bloodstream — long half-lives mean effects or overdose risk last much longer.',
    patterns: ['half-life'],
  },
];

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function isBoundaryWordChar(ch: string | undefined): boolean {
  if (!ch) return false;
  return /[A-Za-z0-9\u2080-\u2089]/.test(ch);
}

interface CompiledGlossaryMatcher {
  regex: RegExp;
  exactMap: Map<string, GlossaryEntry>;
  lowerMap: Map<string, GlossaryEntry>;
}

const COMPILED_MATCHER: CompiledGlossaryMatcher = (() => {
  const exactMap = new Map<string, GlossaryEntry>();
  const lowerMap = new Map<string, GlossaryEntry>();
  const allPatterns: string[] = [];
  const seenPatterns = new Set<string>();

  for (const entry of CLINICAL_GLOSSARY) {
    for (const pattern of entry.patterns) {
      if (entry.caseSensitive) {
        if (!exactMap.has(pattern)) {
          exactMap.set(pattern, entry);
        }
      } else {
        const lower = pattern.toLowerCase();
        if (!lowerMap.has(lower)) {
          lowerMap.set(lower, entry);
        }
      }

      if (!seenPatterns.has(pattern)) {
        seenPatterns.add(pattern);
        allPatterns.push(pattern);
      }
    }
  }

  // Sort longest-first so multi-word terms & longer acronyms always beat short prefixes
  allPatterns.sort((a, b) => b.length - a.length);

  const regex = new RegExp(`(${allPatterns.map(escapeRegex).join('|')})`, 'gi');
  return { regex, exactMap, lowerMap };
})();

/**
 * Splits clinical prose into plain-text segments and clickable glossary terms
 * in a single fast pass using the pre-compiled dictionary regex.
 */
export function tokenizeGlossaryText(text: string): GlossarySegment[] {
  if (!text) return [];

  const { regex, exactMap, lowerMap } = COMPILED_MATCHER;
  regex.lastIndex = 0;

  const segments: GlossarySegment[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;

  const pushPlainText = (chunk: string) => {
    if (!chunk) return;
    const last = segments[segments.length - 1];
    if (last && last.type === 'text') {
      last.value += chunk;
    } else {
      segments.push({ type: 'text', value: chunk });
    }
  };

  while ((match = regex.exec(text)) !== null) {
    const matchedText = match[0];
    const startIdx = match.index;
    const endIdx = startIdx + matchedText.length;

    const beforeChar = startIdx > 0 ? text[startIdx - 1] : undefined;
    const afterChar = endIdx < text.length ? text[endIdx] : undefined;

    // Require non-alphanumeric word boundaries on both sides (allows slashes like IV/IO)
    if (isBoundaryWordChar(beforeChar) || isBoundaryWordChar(afterChar)) {
      continue;
    }

    // Resolve case-sensitive acronyms first, then case-insensitive jargon
    const resolvedEntry =
      exactMap.get(matchedText) ?? lowerMap.get(matchedText.toLowerCase()) ?? null;

    if (!resolvedEntry) {
      continue;
    }

    if (startIdx > cursor) {
      pushPlainText(text.slice(cursor, startIdx));
    }
    segments.push({ type: 'term', value: matchedText, entry: resolvedEntry });
    cursor = endIdx;
  }

  if (cursor < text.length) {
    pushPlainText(text.slice(cursor));
  }

  return segments.length > 0 ? segments : [{ type: 'text', value: text }];
}
