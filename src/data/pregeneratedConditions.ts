import { ClinicalConditionItem } from '../types/condition';

export const COMMON_CONDITIONS_CATEGORY = 'Common Conditions';

export const COMMON_CONDITION_IDS = [
  'asthma',
  'type-2-diabetes',
  'epilepsy',
  'ischaemic-heart-disease',
  'hypertension',
  'dementia',
  'cerebrovascular-disease',
  'hypothyroidism',
  'gord-peptic-ulcer-disease',
  'rheumatoid-arthritis',
] as const;

export const UNCOMMON_COMPLEX_CATEGORY = 'Uncommon & Complex PMH';

export const UNCOMMON_COMPLEX_IDS = [
  'motor-neurone-disease',
  'addisons-disease',
  'myasthenia-gravis',
  'guillain-barre-syndrome',
  'postural-tachycardia-syndrome',
  'ehlers-danlos-syndrome',
  'sickle-cell-disease',
  'systemic-lupus-erythematosus',
  'phaeochromocytoma',
  'huntingtons-disease',
] as const;

export const CONDITION_CATEGORIES = [
  COMMON_CONDITIONS_CATEGORY,
  UNCOMMON_COMPLEX_CATEGORY,
  'Neurological',
  'Cardiovascular',
  'Respiratory',
  'Endocrine & Metabolic',
  'Autoimmune & Haematology',
  'GI, Hepatic & Renal',
  'Trauma & Injuries',
] as const;

export const PREGENERATED_CONDITIONS: ClinicalConditionItem[] = [
  // =========================================================================
  // 1. NEUROLOGICAL (7)
  // =========================================================================
  {
    id: 'motor-neurone-disease',
    title: 'Motor Neurone Disease (MND)',
    phoneticSpelling: 'MOH-ter NYOOR-ohn dih-ZEEZ',
    category: 'Neurological',
    aliases: [
      'mnd',
      'als',
      'amyotrophic lateral sclerosis',
      'bulbar palsy',
      'progressive bulbar palsy',
      'primary lateral sclerosis',
      'progressive muscular atrophy',
      'lou gehrig',
    ],
    overview:
      'A progressive condition where the nerves that carry movement messages from the brain and spinal cord to the muscles gradually stop working. Muscles waste and weaken over time—including those used for swallowing, speech, and breathing—while thinking, memory, and skin sensation usually stay normal.',
    causesAndPathophysiology: [
      'Nerve Signal Loss: Both upper and lower movement nerves break down, cutting off signals to voluntary muscles.',
      'Cause: About 90–95% of cases happen by chance; 5–10% run in families.',
      'Muscle Effects: Muscle fibres shrink and twitch when lower nerves fail, while upper nerve damage causes stiff, tight muscles.',
      'Breathing Weakness: Weak chest and diaphragm muscles mean patients breathe too shallowly, especially overnight, causing CO₂ to build up.',
    ],
    symptomsAndBaseline: [
      'Limb Weakness: Gradual one-sided arm or leg weakness, foot drop, hand clumsiness, muscle wasting, and visible muscle twitches (fasciculations).',
      'Speech & Swallow: Slurred speech, weak cough, difficulty swallowing (dysphagia), and pooled saliva.',
      'Clear Mind: Intellect, awareness, hearing, and touch normally remain completely intact even if speech is lost.',
      'Home Equipment: Patients often use overnight or continuous home BiPAP (NIV), cough-assist machines, or tummy feeding tubes (PEG/RIG).',
    ],
    treatments: [
      'Slowing Progression: Riluzole slightly slows nerve damage over time.',
      'Symptom Relief: Baclofen or tizanidine for muscle stiffness; hyoscine patches, glycopyrronium, or carbocisteine for pooled saliva.',
      'Breathing Support: Home non-invasive ventilation (BiPAP) and mechanical cough-assist devices.',
      'Feeding & Care Plans: Early PEG/RIG feeding tubes and specialist neurology/palliative ReSPECT care plans.',
    ],
    commonMeds: ['Riluzole', 'Baclofen', 'Hyoscine hydrobromide', 'Glycopyrronium', 'Carbocisteine'],
    acuteComplications: [
      'Type 2 Respiratory Failure: Weak breathing muscles let CO₂ build up, causing acid blood changes, morning headaches, and drowsiness.',
      'Choking & Mucus Plugs: A weak cough combined with pooled saliva or thick sputum easily causes sudden airway blockage.',
      'Chest Infections: Silent food or saliva going down into the lungs (aspiration) triggers repeated pneumonia and rapid breathing decline.',
    ],
  },
  {
    id: 'myasthenia-gravis',
    title: 'Myasthenia Gravis',
    phoneticSpelling: 'my-ess-THEE-nee-uh GRAH-vis',
    category: 'Neurological',
    aliases: ['mg', 'myasthenic crisis', 'cholinergic crisis', 'acetylcholine receptor'],
    overview:
      'An autoimmune condition that disrupts the signal between nerves and muscles, causing muscle weakness that worsens with activity and improves after rest. Most patients start with eye or throat weakness, though breathing muscles can tire out dangerously fast during an illness.',
    causesAndPathophysiology: [
      'Blocked Muscle Signals: Faulty immune antibodies block receptors where nerves meet muscles, stopping signals from getting through.',
      'Fatigue Pattern: Muscles work briefly at first, then quickly lose power during repeated effort.',
      'Thymus Gland Link: Often linked to an enlarged thymus gland (or benign chest growth) in UK patients.',
      'Flare Triggers: Infections, surgery, stress, pregnancy, or certain medicines (like beta-blockers, magnesium, or gentamicin) can spark a sudden flare.',
    ],
    symptomsAndBaseline: [
      'Eye Signs: Drooping eyelids (ptosis) and double vision (diplopia), typically worse later in the day.',
      'Throat & Speech: Nasal-sounding voice, tired jaw when chewing, difficulty swallowing, and pooled saliva.',
      'Limb Fatigue: Weak upper arms, thighs, or neck muscles (head drooping forward) after brief exertion.',
      'Normal Sensation: Skin feeling, reflexes, and pupil responses stay normal.',
    ],
    treatments: [
      'Signal Boosters: Pyridostigmine increases chemical messages at the nerve-muscle gap to restore strength.',
      'Immune Suppression: Prednisolone, azathioprine, mycophenolate mofetil, or ciclosporin calm antibody production.',
      'Hospital Rescue: IV antibodies (IVIG) or blood-filtering plasma exchange during an acute crisis.',
    ],
    commonMeds: ['Pyridostigmine', 'Prednisolone', 'Azathioprine', 'Mycophenolate mofetil'],
    acuteComplications: [
      'Myasthenic Crisis: Rapidly worsening swallowing and breathing muscle weakness leads to ventilatory failure; SpO₂ often looks normal right up until exhaustion.',
      'Medication Overdose Crisis: Too much pyridostigmine causes severe weakness PLUS excess saliva, watery eyes, slow heart rate, and sweating (cholinergic crisis).',
      'Aspiration & Chest Infection: Weak swallowing during a flare lets fluid enter the lungs, triggering chest sepsis.',
    ],
  },
  {
    id: 'guillain-barre-syndrome',
    title: 'Guillain-Barré Syndrome',
    phoneticSpelling: 'gee-YAN ba-RAY SIN-drohm',
    category: 'Neurological',
    aliases: ['gbs', 'guillain barre', 'miller fisher', 'aidp', 'ascending paralysis'],
    overview:
      'A rare, fast-moving autoimmune reaction—usually days or weeks after an infection—where the immune system attacks peripheral nerves. It classically causes weakness starting in the feet and climbing upward toward the chest, sometimes affecting breathing and blood pressure within hours.',
    causesAndPathophysiology: [
      'Post-Infection Misfire: Antibodies made to fight a recent stomach bug (often Campylobacter) or viral cold mistakenly attack nerve coverings.',
      'Nerve Sheath Stripping: Damage to the myelin coating slows or completely blocks electrical signals to muscles and skin.',
      'Loss of Automatic Control: Damage to involuntary nerves causes unpredictable swings in heart rate and blood pressure.',
    ],
    symptomsAndBaseline: [
      'Rising Weakness: Even, two-sided weakness starting in the legs ("heavy legs", stairs feel impossible) and spreading upward.',
      'Tingling & Nerve Pain: Early pins and needles in hands and feet alongside deep aching back or leg pain.',
      'Absent Reflexes: Knee and ankle jerk reflexes fade or disappear early on.',
      'Face & Swallow: Both sides of the face may droop, alongside slurred speech, trouble swallowing, or double vision.',
    ],
    treatments: [
      'Immune Therapy: Hospital IV antibodies (IVIG) or plasma exchange to halt nerve damage.',
      'Breathing Monitoring: Regular lung-capacity checks in hospital and ITU ventilator support if the diaphragm weakens.',
      'Pain & Clot Prevention: Nerve pain relief (gabapentin/amitriptyline) and blood thinners to prevent DVT while immobile.',
    ],
    commonMeds: ['Gabapentin', 'Pregabalin', 'Amitriptyline'],
    acuteComplications: [
      'Sudden Breathing Failure: Climbing weakness can paralyse the diaphragm within hours, causing silent under-breathing.',
      'Wild BP & Heart Swings: Unstable involuntary nerves cause sudden severe high blood pressure, postural drops, or very slow/fast heart rhythms.',
      'Swallow Failure & Blood Clots: Weak throat muscles cause choking/aspiration, while sudden immobility raises DVT and PE risk.',
    ],
  },
  {
    id: 'multiple-sclerosis',
    title: 'Multiple Sclerosis (MS)',
    phoneticSpelling: 'MUL-tih-pul skleh-ROH-sis',
    category: 'Neurological',
    aliases: ['ms', 'rrms', 'spms', 'ppms', 'optic neuritis', 'uhthoff'],
    overview:
      'A long-term condition where the immune system inflames and scars the protective coating around nerves in the brain, spinal cord, and eyes. Depending on where scars form, patients get flare-ups or gradual worsening of weakness, balance, vision, fatigue, and bladder control.',
    causesAndPathophysiology: [
      'Nerve Coating Damage: Immune cells enter the brain and spinal cord and strip the myelin coating off nerve fibres.',
      'Scar Patches: Repeated inflammation leaves scar tissue ("sclerosis") that slows nerve messages.',
      'Heat Sensitivity: Even a mild fever or hot room makes scarred nerves temporarily stop conducting properly (Uhthoff effect).',
    ],
    symptomsAndBaseline: [
      'Vision & Sensation: Painful blurred vision in one eye (optic neuritis), pins and needles, numbness, or electric-shock feelings down the spine when bending the neck.',
      'Movement & Balance: Leg weakness, muscle stiffness/spasms, poor balance, tremor, and heavy fatigue.',
      'Bladder & Bowel: Urgent need to pass urine, incomplete emptying, repeated UTIs, or constipation.',
      'Everyday Baseline: Many patients use walking sticks, wheelchairs, or suprapubic catheters at home.',
    ],
    treatments: [
      'Acute Flare-Ups: High-dose steroids (methylprednisolone or prednisolone) once infection is ruled out.',
      'Disease Modifiers: Specialist medicines like ocrelizumab, natalizumab, dimethyl fumarate, or fingolimod to cut relapses.',
      'Symptom Control: Baclofen or gabapentin for spasms and nerve pain; oxybutynin for bladder urgency.',
    ],
    commonMeds: ['Baclofen', 'Gabapentin', 'Prednisolone', 'Methylprednisolone', 'Oxybutynin'],
    acuteComplications: [
      'Heat/Infection Pseudo-Relapse: A fever, UTI, or hot weather can temporarily shut down scarred nerve pathways, mimicking a new MS relapse or stroke.',
      'Urosepsis & Catheter Sepsis: Retained urine and permanent catheters make urinary sepsis a very common cause of sudden confusion and collapse.',
      'Severe Spasms & Falls: Sudden painful muscle locking or leg weakness frequently leads to falls and injuries.',
    ],
  },
  {
    id: 'parkinsons-disease',
    title: "Parkinson's Disease",
    phoneticSpelling: 'PAR-kin-sunz dih-ZEEZ',
    category: 'Neurological',
    aliases: ['parkinsonism', 'pd', 'bradykinesia', 'sinemet', 'madopar', 'levodopa'],
    overview:
      "A progressive brain condition caused by losing cells that make dopamine—the chemical needed for smooth, controlled movement. Patients develop slow movement, muscle stiffness, tremor, and balance problems, plus blood pressure drops and swallowing trouble over time.",
    causesAndPathophysiology: [
      'Dopamine Shortage: Movement-control cells in the base of the brain die off gradually, starving movement circuits of dopamine.',
      'Protein Clumps: Sticky protein deposits (Lewy bodies) build up inside brain and nerve cells.',
      'Beyond Movement: Non-movement nerve pathways also fail, causing blood pressure drops on standing, constipation, and weak swallowing.',
    ],
    symptomsAndBaseline: [
      'Core Movement Signs: Slowness starting movement (bradykinesia), stiff "cogwheel" joints, and a resting hand tremor ("pill-rolling").',
      'Walk & Balance: Short shuffling steps, stooped posture, sudden "freezing" in doorways, and frequent backward/forward falls.',
      'Dose Timing Sensitive: Mobility swings dramatically if regular tablets are even 30 minutes late ("on/off" state).',
      'Pumps & Implants: Some patients wear skin patches (rotigotine) or have an implanted chest stimulator (DBS) or gel pump.',
    ],
    treatments: [
      'Dopamine Replacement: Co-careldopa or co-beneldopa—time-critical medicines taken on a strict daily clock.',
      'Dopamine Boosters: Ropinirole, pramipexole, rotigotine skin patches, or rasagiline.',
      'Advanced Therapy: Surgical chest deep-brain stimulators (DBS) or intestinal levodopa gel pumps.',
    ],
    commonMeds: ['Co-careldopa', 'Co-beneldopa', 'Ropinirole', 'Pramipexole', 'Rasagiline'],
    acuteComplications: [
      'Missed-Dose Crisis: Suddenly stopping or missing dopamine tablets can cause extreme stiffness, high fever, racing heart, and muscle breakdown.',
      'Standing BP Drops & Falls: Weak blood-pressure reflexes plus medication cause sudden dizziness and falls on standing.',
      'Silent Aspiration & Severe Constipation: Stiff throat muscles cause food to enter the lungs, while slow bowel movement can cause pseudo-blockage.',
    ],
  },
  {
    id: 'huntingtons-disease',
    title: "Huntington's Disease",
    phoneticSpelling: 'HUN-ting-tunz dih-ZEEZ',
    category: 'Neurological',
    aliases: ['hd', 'huntington chorea', 'chorea', 'cag repeat'],
    overview:
      "An inherited condition passed down through families (a 50% chance from an affected parent) that gradually damages brain cells controlling movement, mood, and thinking. It causes uncontrollable jerky movements (chorea), swallowing problems, and behavioural changes.",
    causesAndPathophysiology: [
      'Inherited Faulty Gene: A faulty HTT gene produces an abnormal protein that slowly poisons nerve cells.',
      'Movement Centre Loss: Brain areas that smooth out movement and regulate behaviour gradually shrink over years.',
    ],
    symptomsAndBaseline: [
      'Involuntary Movements: Flowing, jerky, uncontrollable movements (chorea) that later turn into stiffness and severe balance loss.',
      'Swallow & Weight Loss: Poor swallow coordination plus constant muscle movement burns huge calories, causing severe thinness.',
      'Mood & Thinking: Irritability, depression, impulsiveness, and gradual memory/thinking decline.',
    ],
    treatments: [
      'Movement Control: Tetrabenazine, risperidone, or olanzapine to calm severe jerky movements.',
      'Mood & Behaviour: Antidepressants (sertraline, citalopram) or mood-stabilising medicines.',
      'Specialist Team Care: Speech therapy for swallowing safety, PEG feeding tubes later on, and advance care plans.',
    ],
    commonMeds: ['Tetrabenazine', 'Risperidone', 'Olanzapine', 'Sertraline'],
    acuteComplications: [
      'Choking & Aspiration Pneumonia: Poor swallow control makes food airway blockages and chest infections leading emergencies.',
      'Head Injuries & Falls: Constant jerky movements and balance loss lead to frequent falls and hidden brain bleeds (subdural haematoma).',
      'Sudden Agitation or Confusion: Pain, infection, or noisy surroundings can quickly trigger severe behavioural distress.',
    ],
  },
  {
    id: 'spinal-cord-autonomic-dysreflexia',
    title: 'Spinal Cord Injury & Autonomic Dysreflexia',
    phoneticSpelling: 'SPY-nul kord IN-juh-ree & aw-toh-NOM-ik dis-ree-FLEK-see-uh',
    category: 'Neurological',
    aliases: ['sci', 'autonomic dysreflexia', 'ad', 'paraplegia', 'tetraplegia', 'quadriplegia'],
    overview:
      'Patients with a spinal cord injury at or above T6 can suffer Autonomic Dysreflexia—a fast-moving emergency where pain or irritation below the injury (most often a blocked urinary catheter or severe constipation) causes blood pressure to spike dangerously high.',
    causesAndPathophysiology: [
      'Trapped Pain Reflex: Anything irritating below the injury squeezes lower-body blood vessels tight, driving blood pressure up sharply.',
      'Cut-Off Brake Signal: The brain senses the spike and slows the heart rate down, but calming signals cannot travel past the spinal injury to relax lower blood vessels.',
    ],
    symptomsAndBaseline: [
      'Low Normal BP: Many patients with high spinal injuries normally sit around 90/60 mmHg—so even 130–140 systolic can be dangerously high for them.',
      'Above vs Below Line: Pounding headache, red flushed face, stuffy nose, and sweating ABOVE the injury; pale, cold, goosebumped skin BELOW it.',
      'Heart Rate Clue: Often a noticeably slow pulse alongside severe anxiety and blurred vision.',
    ],
    treatments: [
      'Fixing the Trigger: Clearing a kinked/blocked catheter or relieving severe constipation quickly brings blood pressure back down.',
      'Upright Posture & Fast Meds: Sitting the patient upright lowers pressure; specialist hospital/acute protocols use fast blood-vessel relaxers like GTN or nifedipine when severe.',
      'Daily Baseline Meds: Regular baclofen for spasms and bladder relaxers (oxybutynin, solifenacin) alongside catheters.',
    ],
    commonMeds: ['Glyceryl trinitrate', 'Baclofen', 'Oxybutynin', 'Solifenacin'],
    acuteComplications: [
      'Stroke & Seizures from High BP: A sudden jump of 20–40 mmHg or more above baseline can cause brain bleeds, fits, or fluid on the lungs.',
      'Hidden Triggers Below T6: Blocked/full bladder, kinked catheter, impacted stool, pressure sores, tight clothing, or ingrown toenails.',
      'Temperature Swings: Impaired sweating and blood-vessel control below the injury leads to rapid overheating or hypothermia.',
    ],
  },

  // =========================================================================
  // 2. CARDIOVASCULAR (4)
  // =========================================================================
  {
    id: 'chronic-heart-failure',
    title: 'Chronic Heart Failure',
    phoneticSpelling: 'KRON-ik hart FAYL-yer',
    category: 'Cardiovascular',
    aliases: ['hf', 'chf', 'ccf', 'hfref', 'hfpef', 'lvf', 'heart failure', 'oedema'],
    overview:
      'A long-term condition where the heart muscle is too weak or too stiff to pump blood around the body effectively. Patients walk a tight fluid balance and commonly call 999 when fluid backs up into the lungs (pulmonary oedema) or legs.',
    causesAndPathophysiology: [
      'Weakened or Stiff Pump: Most often caused by past heart attacks, long-term high blood pressure, faulty heart valves, or heart muscle disease.',
      'Fluid Trap: Sensing low flow, the kidneys hold on to extra salt and water, making the circulation even more overloaded.',
      'Back-Pressure: Pressure backs up into the lungs (fluid in the air sacs) and veins (swollen ankles, lower back, or abdomen).',
    ],
    symptomsAndBaseline: [
      'Breathing Clues: Shortness of breath on walking, needing extra pillows to sleep flat (orthopnoea), or waking up gasping for air at night.',
      'Fluid Overload Signs: Fine bubbling crackles at the lung bases, swollen neck veins, and soft puffy ankles or lower back that pit when pressed.',
      'Low Normal Obs: Daily heart tablets mean many patients normally run low blood pressure (90s–100s systolic) and a steady heart rate even when unwell.',
    ],
    treatments: [
      'Core Heart Tablets: Four main tablet classes protect the heart—Entresto/ACE inhibitors (ramipril), beta-blockers (bisoprolol), spironolactone, and dapagliflozin.',
      'Water Tablets: Loop diuretics like furosemide or bumetanide to flush excess fluid out in urine.',
      'Implanted Devices: Many patients have pacemakers or implanted defibrillators (ICD / CRT-D) under the left collarbone.',
    ],
    commonMeds: ['Furosemide', 'Bisoprolol', 'Ramipril', 'Dapagliflozin', 'Spironolactone'],
    acuteComplications: [
      'Acute Lung Fluid Flood (LVF): Fluid rapidly fills the lungs, causing severe distress, pink frothy sputum, low SpO₂, and cold clammy panic.',
      'Kidney Strain & High Potassium: Dehydration from water tablets or poor blood flow can trigger acute kidney injury and dangerous potassium spikes.',
      'Dangerous Heart Rhythms: Scarred heart muscle can trigger VT/VF rhythms and implanted defibrillator (ICD) shocks.',
    ],
  },
  {
    id: 'postural-tachycardia-syndrome',
    title: 'Postural Tachycardia Syndrome (PoTS)',
    phoneticSpelling: 'POS-tyoo-rul tak-ih-KAR-dee-uh SIN-drohm',
    category: 'Cardiovascular',
    aliases: ['pots', 'postural orthostatic tachycardia syndrome', 'dysautonomia'],
    overview:
      'A disorder of the body’s automatic heart-rate and blood-vessel control where standing up makes the heart race excessively (jumping by 30+ bpm, or 40+ bpm in teenagers, within 10 minutes) without a major drop in blood pressure. Often overlaps with hypermobility (EDS) and post-viral illness.',
    causesAndPathophysiology: [
      'Blood Pooling in Legs: Leg blood vessels fail to tighten normally on standing, so too much blood sinks downward.',
      'Adrenaline Over-Reaction: Sensing less blood returning to the heart, the nervous system dumps adrenaline to speed up the pulse sharply.',
    ],
    symptomsAndBaseline: [
      'Standing Symptoms: Racing palpitations, dizziness, shakiness, and near-fainting triggered quickly by standing up, hot showers, or large meals.',
      'Fainting: Occasional faints that resolve quickly once lying flat.',
      'Everyday Baseline: Fatigue, "brain fog", nausea, and purple-mottled feet/lower legs when upright.',
    ],
    treatments: [
      'Daily Habits: High fluid and salt intake (where safe), compression stockings, and paced sitting/lying exercise.',
      'Rate & Vessel Meds: Ivabradine or beta-blockers (propranolol/bisoprolol) to slow the heart, or midodrine/fludrocortisone to tighten vessels and hold fluid.',
    ],
    commonMeds: ['Ivabradine', 'Propranolol', 'Midodrine', 'Fludrocortisone'],
    acuteComplications: [
      'Sudden Faints & Falls: Standing for long periods, heat, fever, or mild dehydration can drop brain blood flow suddenly and cause collapse or head injury.',
      'Adrenaline Surges: Flares can push heart rates to 130–160+ bpm with chest tightness, shaking, and severe nausea.',
      'High BP When Lying Flat: Vessel-tightening tablets like midodrine can push blood pressure unexpectedly high while lying completely flat.',
    ],
  },
  {
    id: 'pulmonary-hypertension',
    title: 'Pulmonary Hypertension',
    phoneticSpelling: 'PUL-muh-nuh-ree hy-per-TEN-shun',
    category: 'Cardiovascular',
    aliases: ['ph', 'pah', 'cteph', 'cor pulmonale', 'right heart failure'],
    overview:
      'Dangerously high blood pressure inside the blood vessels of the lungs, forcing the right side of the heart to pump against heavy resistance. Over time the right heart tires and swells, leaving patients very vulnerable to drops in oxygen, blood pressure, or sudden fluid changes.',
    causesAndPathophysiology: [
      'Narrowed Lung Vessels: Lung arteries thicken and stiffen, making it hard for blood to pass from the right heart to the left heart.',
      'Main Causes: Can start in the lung vessels themselves, or result from chronic lung disease (COPD), left heart failure, or old lung clots (CTEPH).',
      'Right Heart Strain: Pumping uphill enlarges and weakens the right ventricle, causing right-sided heart failure.',
    ],
    symptomsAndBaseline: [
      'Extreme Breathlessness: Severe shortness of breath on tiny amounts of effort like walking a few steps.',
      'Right-Heart Back-Up: Swollen neck veins, puffy ankles, upper-right tummy fullness, and chest tightness on effort.',
      'Continuous Infusion Pumps: Some specialist patients carry a permanent chest line (Hickman line) running continuous 24/7 lung-vessel medication.',
    ],
    treatments: [
      'Lung Vessel Relaxers: Sildenafil, tadalafil, bosentan, or continuous IV/under-the-skin pumps (epoprostenol/treprostinil).',
      'Blood Thinners & Oxygen: Warfarin or DOACs (especially after past lung clots) plus long-term home oxygen.',
    ],
    commonMeds: ['Sildenafil', 'Bosentan', 'Warfarin', 'Furosemide', 'Spironolactone'],
    acuteComplications: [
      'Right Heart Collapse: Even mild drops in oxygen cause lung vessels to clamp tighter, overloading the right heart into sudden shock or PEA cardiac arrest.',
      'Exertional Fainting: Too little blood can cross the lungs during mild activity, causing sudden blackout.',
      'Pump Disconnection Emergency: Any break, kink, or pause in a continuous IV pump causes severe rebound lung pressure within minutes.',
    ],
  },
  {
    id: 'atrial-fibrillation',
    title: 'Atrial Fibrillation (AF)',
    phoneticSpelling: 'AY-tree-ul fib-rih-LAY-shun',
    category: 'Cardiovascular',
    aliases: ['af', 'afib', 'paf', 'fast af', 'rvr', 'anticoagulated'],
    overview:
      'The UK’s most common ongoing heart rhythm problem, where chaotic electrical signals make the top chambers (atria) quiver instead of pumping cleanly. This causes an unevenly spaced ("irregularly irregular") pulse and lets blood pool and clot inside the heart.',
    causesAndPathophysiology: [
      'Chaotic Top-Chamber Signals: Rapid disordered signals fire across the upper chambers and pass down unpredictably to the main pumping chambers.',
      'Reduced Heart Fill: Losing the normal top-chamber squeeze cuts heart output by around 20%, noticeable during fast heart rates.',
      'Stroke Clot Risk: Sluggish blood in the upper chamber forms clots that can travel up to the brain (stroke).',
    ],
    symptomsAndBaseline: [
      'Irregular Pulse: Noticeably uneven beat-to-beat pulse with missing P waves on a 12-lead ECG.',
      'Common Everyday Baseline: Many older patients live comfortably in permanent controlled AF (rate 60–90 bpm) with no symptoms.',
      'Hidden Triggers: Sepsis, dehydration, hypoxia, thyroid trouble, or a PE often make normally steady AF suddenly race ("fast AF").',
    ],
    treatments: [
      'Rate Control: Bisoprolol, diltiazem, or digoxin to keep the pulse at a comfortable speed.',
      'Rhythm Control: Amiodarone, flecainide, or catheter ablation procedures to restore normal rhythm.',
      'Stroke Prevention: Blood thinners—DOACs (apixaban, rivaroxaban, edoxaban) or warfarin.',
    ],
    commonMeds: ['Apixaban', 'Rivaroxaban', 'Bisoprolol', 'Digoxin', 'Amiodarone'],
    acuteComplications: [
      'Uncontrolled Fast AF: Heart rates above 130–160 bpm stop the heart filling properly, triggering chest pain, low BP, or lung fluid build-up.',
      'Embolic Stroke: Clots breaking loose from the heart can cause sudden major strokes or cold, blood-starved limbs.',
      'Serious Anticoagulant Bleeding: Because most AF patients take strong blood thinners, falls/head knocks or stomach bleeds can bleed heavily.',
    ],
  },

  // =========================================================================
  // 3. RESPIRATORY (4)
  // =========================================================================
  {
    id: 'copd',
    title: 'Chronic Obstructive Pulmonary Disease (COPD)',
    phoneticSpelling: 'KRON-ik ob-STRUK-tiv PUL-muh-nuh-ree dih-ZEEZ',
    category: 'Respiratory',
    aliases: ['copd', 'emphysema', 'chronic bronchitis', 'co2 retainer', 'gold'],
    overview:
      'Long-term, mostly permanent narrowing and damage of the airways and air sacs—combining chronic bronchitis (swollen mucus-filled airways) and emphysema (damaged floppy air sacs). Chest infections and CO₂ retention are among the most common 999 breathing emergencies.',
    causesAndPathophysiology: [
      'Airway & Air-Sac Damage: Mostly caused by smoking or dust/fume exposure causing lifelong inflammation and loss of lung stretch.',
      'Trapped Air: Floppy small airways snap shut when breathing out, trapping stale air and pushing the chest outward.',
      'CO₂ Retention: In advanced disease, worn-out lungs cannot clear all carbon dioxide, so some patients adapt to running higher CO₂ and lower SpO₂.',
    ],
    symptomsAndBaseline: [
      'Everyday Baseline: Daily phlegm cough, shortness of breath on walking, barrel-shaped chest, and breathing out through pursed lips.',
      'Lower Baseline SpO₂: Many advanced patients feel fine at 88–92% SpO₂ and carry an NHS Oxygen Alert Card.',
      'Flare-Up Signs: Thicker/darker sputum, tighter wheeze, faster breathing, and using neck/shoulder muscles to pull air in.',
    ],
    treatments: [
      'Inhalers: Blue relievers (salbutamol/ipratropium) plus daily long-acting combination inhalers (such as Trimbow or Trelegy).',
      'Home Rescue Packs: Standby steroid tablets (prednisolone) and antibiotics (doxycycline/amoxicillin) kept at home for flares.',
      'Home Oxygen / BiPAP: Long-term oxygen concentrators or overnight home BiPAP machines in severe disease.',
    ],
    commonMeds: ['Salbutamol', 'Ipratropium bromide', 'Tiotropium', 'Prednisolone', 'Carbocisteine'],
    acuteComplications: [
      'High-CO₂ Acidosis (Type 2 Failure): Chest infections or overly high oxygen levels worsen CO₂ build-up, causing drowsy confusion, flapping hand tremor (asterixis), and breathing arrest.',
      'Collapsed Lung (Pneumothorax): Fragile air blisters on the lung surface can pop, causing sudden sharp chest pain and severe breathlessness.',
      'Right Heart Strain: Chronic low oxygen narrows lung blood vessels over years, causing swollen ankles and heart failure.',
    ],
  },
  {
    id: 'cystic-fibrosis',
    title: 'Cystic Fibrosis (CF)',
    phoneticSpelling: 'SIS-tik fy-BROH-sis',
    category: 'Respiratory',
    aliases: ['cf', 'cftr', 'kaftrio', 'mucoviscidosis'],
    overview:
      'An inherited genetic condition that prevents salt and water moving normally across body linings, producing abnormally thick, sticky mucus. This clogs the lungs, pancreas, and bowel—leading to repeated chest infections, digestive trouble, and CF-related diabetes.',
    causesAndPathophysiology: [
      'Faulty Salt Channel: A defective CFTR protein stops chloride and water thinning out mucus in airways and digestive ducts.',
      'Trapped Bugs: Thick, sticky airway mucus cannot be cleared easily, trapping bacteria (like Pseudomonas) and scarring airways.',
      'Blocked Pancreas: Mucus plugs stop digestive enzymes reaching food and gradually damage insulin cells (CF-related diabetes).',
    ],
    symptomsAndBaseline: [
      'Lung Baseline: Daily wet cough, crackles/wheeze on listening, rounded "clubbed" fingertips, and ongoing breathlessness.',
      'Digestive & Diabetes: Pale greasy stools if enzymes are missed, Creon capsules with every meal, and daily insulin.',
      'Chest Ports: Many adults have an implanted under-the-skin chest port (Port-a-Cath) for regular IV antibiotics and carry specialist CF team contacts.',
    ],
    treatments: [
      'Targeted Modulators: Kaftrio transforms lung health for many patients by helping the faulty salt channel work better.',
      'Airway Clearance: Nebulised mucus thinners (dornase alfa, hypertonic saline), chest physio, and targeted antibiotics.',
      'Digestion & Diabetes: Creon (pancreatin) enzyme capsules with food plus insulin.',
    ],
    commonMeds: ['Dornase alfa', 'Salbutamol', 'Azithromycin', 'Insulin', 'Pancreatin'],
    acuteComplications: [
      'Coughing Blood & Lung Collapse: Inflamed airway vessels can bleed heavily (haemoptysis), and scarred lung blisters can pop into a pneumothorax.',
      'Rapid Salt-Loss Dehydration: Losing extra salt through sweat quickly triggers severe dehydration during fever or hot weather.',
      'Sticky Bowel Blockage (DIOS): Thick undigested mucus and stool can plug the lower small bowel, causing severe right-sided tummy pain and vomiting.',
    ],
  },
  {
    id: 'bronchiectasis',
    title: 'Bronchiectasis',
    phoneticSpelling: 'brong-kee-EK-tuh-sis',
    category: 'Respiratory',
    aliases: ['bronchiectatic', 'chronic sputum', 'pseudomonas'],
    overview:
      'Permanent widening and scarring of the breathing tubes after past lung damage or infections. Because floppy damaged airways cannot sweep mucus clear, thick sputum pools daily and triggers frequent chest infections and occasional coughing up of blood.',
    causesAndPathophysiology: [
      'Cycle of Damage: Severe past pneumonia, TB, COPD, or weak immunity damages airway walls and tiny clearing hairs (cilia).',
      'Pooled Phlegm: Baggy, scarred airways trap mucus, letting bacteria settle long term and cause repeated flares.',
    ],
    symptomsAndBaseline: [
      'Daily Productive Cough: Heavy yellow/green phlegm every day, often worst first thing in the morning.',
      'Chest Sounds: Coarse crackles and scattered wheeze are frequently heard even when the patient feels at their normal baseline.',
      'Flare Clues: More or thicker sputum, fever, sharp chest pain on breathing in, or blood-streaked phlegm.',
    ],
    treatments: [
      'Airway Clearance: Daily breathing exercises, mucus-loosening devices (Acapella/Flutter), and carbocisteine.',
      'Antibiotics: Standby 14-day antibiotic courses, long-term azithromycin, or nebulised antibiotics.',
      'Inhalers: Salbutamol or tiotropium if airways tighten alongside pooled mucus.',
    ],
    commonMeds: ['Carbocisteine', 'Azithromycin', 'Salbutamol', 'Amoxicillin'],
    acuteComplications: [
      'Large-Volume Blood Coughing: Fragile inflamed vessels inside scarred airways can burst, causing sudden coughing of fresh red blood.',
      'Rapid Chest Sepsis: Resistant bacteria like Pseudomonas can spark sudden high fever, low SpO₂, and sepsis.',
      'High-CO₂ Failure: Widespread airway damage can eventually cause long-term CO₂ retention similar to COPD.',
    ],
  },
  {
    id: 'interstitial-lung-disease',
    title: 'Interstitial Lung Disease (Pulmonary Fibrosis)',
    phoneticSpelling: 'in-ter-STISH-ul lung dih-ZEEZ',
    category: 'Respiratory',
    aliases: ['ild', 'ipf', 'pulmonary fibrosis', 'fibrosing alveolitis'],
    overview:
      'A group of conditions (most commonly Idiopathic Pulmonary Fibrosis) where delicate lung tissue around the air sacs turns thick and scarred. Stiff lungs struggle to pull oxygen into the blood, causing oxygen levels to drop sharply on even minor movement.',
    causesAndPathophysiology: [
      'Lung Scarring: Repeated tiny lung injuries (sometimes no clear cause, or from arthritis, amiodarone/methotrexate, asbestos, or bird dust) build stiff scar tissue.',
      'Oxygen Barrier: Thickened air-sac walls block oxygen passing into the bloodstream and prevent the lungs from expanding fully.',
    ],
    symptomsAndBaseline: [
      'Classic Signs: Persistent dry cough, clubbed fingertips, and crisp "Velcro-like" fine crackles at both lung bases.',
      'Drops on Movement: SpO₂ may look steady sitting still in a chair, then plummet rapidly after walking across a room.',
      'Home Oxygen: Many patients rely on portable or home oxygen cylinders and concentrators.',
    ],
    treatments: [
      'Scar-Slowing Tablets: Pirfenidone or nintedanib to slow progression in pulmonary fibrosis.',
      'Immune Dampers: Prednisolone or mycophenolate when driven by autoimmune inflammation.',
      'Supportive Care: Long-term oxygen, breathing rehab, and low-dose morphine for distressing breathlessness.',
    ],
    commonMeds: ['Nintedanib', 'Pirfenidone', 'Prednisolone', 'Mycophenolate mofetil', 'Morphine'],
    acuteComplications: [
      'Sudden Severe Low Oxygen: Even a mild chest cold or short walk can cause dramatic Type 1 hypoxia (usually without CO₂ retention).',
      'Acute Fibrosis Flare: Rapid, severe worsening of scarring over days mimics heavy pneumonia and carries serious risk.',
      'Right Heart Strain: Scarred blood pathways through stiff lungs gradually overload the right side of the heart.',
    ],
  },

  // =========================================================================
  // 4. ENDOCRINE & METABOLIC (4)
  // =========================================================================
  {
    id: 'addisons-disease',
    title: "Addison's Disease (Adrenal Insufficiency)",
    phoneticSpelling: 'AD-ih-sunz dih-ZEEZ',
    category: 'Endocrine & Metabolic',
    aliases: [
      'addison',
      'addisonian',
      'adrenal insufficiency',
      'adrenal crisis',
      'addisonian crisis',
      'hypoadrenalism',
      'steroid dependent',
    ],
    overview:
      'A hormone condition where the adrenal glands (above the kidneys) fail to make enough cortisol—the body’s main stress steroid—and aldosterone (which balances salt and water). During illness, injury, or vomiting, patients cannot boost their stress steroids and can rapidly drop into a fatal adrenal crisis.',
    causesAndPathophysiology: [
      'Adrenal Gland Damage: Usually caused by the immune system slowly destroying the adrenal glands; can also follow stopping long-term steroids suddenly.',
      'Cortisol & Salt Loss: Without cortisol, blood pressure drops and blood sugar falls; without aldosterone, the kidneys waste salt and water while holding onto potassium.',
      'Stress Collapse: Physical stress without extra hydrocortisone triggers severe shock that IV fluids alone struggle to fix.',
    ],
    symptomsAndBaseline: [
      'Everyday Signs: Extreme tiredness, weight loss, salt cravings, dizziness on standing, and tanned skin in palm creases or gums.',
      'Crisis Symptoms: Severe low blood pressure, repeated vomiting, tummy or back pain, confusion, and low blood sugar.',
      'Emergency Cards: Patients usually carry an NHS Steroid Emergency Card and often keep a home emergency hydrocortisone injection kit.',
    ],
    treatments: [
      'Daily Replacement: Regular oral hydrocortisone plus fludrocortisone tablets.',
      'Sick-Day Rules: Doubling oral hydrocortisone tablets during fever, illness, or injury.',
      'Crisis Rescue: Emergency IM or IV hydrocortisone 100 mg alongside IV 0.9% saline fluids.',
    ],
    commonMeds: ['Hydrocortisone', 'Fludrocortisone', 'Prednisolone'],
    acuteComplications: [
      'Addisonian (Adrenal) Crisis: Infection, stomach bugs, trauma, or missed steroids cause severe low blood pressure and shock until emergency hydrocortisone is given.',
      'Severe Low Blood Sugar: Lack of cortisol stops the liver releasing stored glucose, dropping BM rapidly alongside vomiting.',
      'Salt & Potassium Swings: Severe low sodium and dangerously high potassium can trigger abnormal heart rhythms.',
    ],
  },
  {
    id: 'type-1-diabetes',
    title: 'Type 1 Diabetes Mellitus',
    phoneticSpelling: 'type WUN dy-uh-BEE-teez MEL-ih-tus',
    category: 'Endocrine & Metabolic',
    aliases: ['t1dm', 'type 1 diabetes', 'iddm', 'dka', 'diabetic ketoacidosis', 'insulin pump'],
    overview:
      'An autoimmune condition where the body destroys the insulin-making cells in the pancreas, leaving it unable to make any insulin. Patients depend on injected or pumped insulin every day, putting them at ongoing risk of sudden low blood sugar (hypos) and Diabetic Ketoacidosis (DKA).',
    causesAndPathophysiology: [
      'Zero Natural Insulin: Without insulin, sugar stays trapped in the bloodstream instead of fuelling muscle and organ cells.',
      'Ketone Acid Build-Up: Starving cells burn fat for fuel instead, producing acidic ketones that pull water out via urine and trigger DKA.',
    ],
    symptomsAndBaseline: [
      'High Blood Sugar / DKA: Heavy thirst, passing lots of urine, vomiting, tummy pain, deep rapid breathing (Kussmaul breathing), fruity pear-drop breath, and racing heart.',
      'Low Blood Sugar (Hypo): Sweating, shaking, confusion or aggression, slurred speech, fits, or unconsciousness (BM <4.0 mmol/L).',
      'Wearable Sensors & Pumps: Many UK patients wear Libre or Dexcom arm sensors (which lag slightly behind fingerprick BMs during fast changes) or insulin pumps.',
    ],
    treatments: [
      'Daily Insulin: Long-acting background insulin (glargine/degludec) plus fast mealtime insulin (NovoRapid/Fiasp) or a continuous insulin pump.',
      'Hypo Rescue: Fast sugary drink/gel, IV 10% glucose, or IM glucagon.',
      'DKA Hospital Care: Steady IV saline fluids, fixed-rate IV insulin, and potassium replacement.',
    ],
    commonMeds: ['Insulin aspart', 'Insulin glargine', 'Insulin degludec', 'Glucagon'],
    acuteComplications: [
      'Diabetic Ketoacidosis (DKA): Infection, missed doses, or a blocked pump leads to severe dehydration, acid blood changes, and dangerous potassium shifts.',
      'Severe Hypoglycaemia: Too much insulin or missed food starves the brain of glucose, causing seizures, coma, or heart rhythm problems.',
      'Normal-BM DKA: DKA can occasionally develop with only mildly raised blood sugar (<11 mmol/L), especially during illness, fasting, or SGLT2 tablet use.',
    ],
  },
  {
    id: 'diabetes-insipidus',
    title: 'Diabetes Insipidus (AVP Deficiency)',
    phoneticSpelling: 'dy-uh-BEE-teez in-SIP-ih-dus',
    category: 'Endocrine & Metabolic',
    aliases: ['di', 'avp deficiency', 'avp resistance', 'desmopressin', 'cranial di', 'nephrogenic di'],
    overview:
      'A rare hormone disorder (unrelated to blood sugar or diabetes mellitus) where the kidneys cannot hold on to water because of missing or ineffective water-saving hormone (vasopressin/ADH). Patients pass huge amounts of clear urine and quickly get dangerously dehydrated if they cannot drink.',
    causesAndPathophysiology: [
      'Missing Hormone (Cranial DI): Brain surgery, head injury, or a pituitary problem stops the brain releasing vasopressin.',
      'Kidney Resistance (Nephrogenic DI): Kidneys ignore the hormone—most commonly a side effect of long-term lithium therapy.',
      'High-Sodium Dehydration: Losing pure water rapidly concentrates sodium in the blood unless fluids or desmopressin are kept up.',
    ],
    symptomsAndBaseline: [
      'Massive Urine & Thirst: Passing 4–20 litres of pale watery urine daily alongside intense, constant thirst.',
      'Normal Blood Sugar: Blood glucose stays completely normal because insulin is unaffected.',
      'Dehydration Clues: Extreme tiredness, confusion, dry mouth, and fast pulse if vomiting or drowsy stops them drinking.',
    ],
    treatments: [
      'Time-Critical Hormone: Desmopressin (DDAVP) nasal spray, tablets, or under-the-tongue melts to help kidneys hold water.',
      'Kidney Resistance Care: Thiazide water tablets, anti-inflammatories, or specialist adjustment of lithium.',
    ],
    commonMeds: ['Desmopressin', 'Bendroflumethiazide', 'Lithium carbonate'],
    acuteComplications: [
      'Severe High-Sodium Dehydration: Vomiting, reduced consciousness, or missed desmopressin doses causes rapid water loss, brain cell shrinkage, seizures, and coma.',
      'Too Much Water (Low Sodium): Taking extra desmopressin alongside heavy drinking can swing sodium too low instead.',
      'Combined Hormone Crisis: Patients after pituitary surgery often also lack cortisol and can go into adrenal crisis.',
    ],
  },
  {
    id: 'phaeochromocytoma',
    title: 'Phaeochromocytoma',
    phoneticSpelling: 'FEE-oh-kroh-moh-sy-TOH-ma',
    category: 'Endocrine & Metabolic',
    aliases: ['pheochromocytoma', 'phaeo', 'pheo', 'paraganglioma', 'adrenal tumour', 'catecholamine'],
    overview:
      'A rare hormone-secreting growth in the adrenal gland that suddenly dumps massive surges of adrenaline and noradrenaline into the blood. It causes sudden spikes of extreme high blood pressure, a pounding racing heart, sweating, and severe headaches.',
    causesAndPathophysiology: [
      'Adrenaline Dumps: Stress, pressing on the tummy, surgery, or certain medicines (like metoclopramide or unopposed beta-blockers) can trigger huge hormone surges.',
      'Extreme Vessel Squeezing: Sudden adrenaline floods constrict blood vessels violently and drive the heart into overdrive.',
    ],
    symptomsAndBaseline: [
      'Classic Triad: Sudden pounding throbbing headache, drenching sweats, and fast forceful palpitations.',
      'Pale & Panicked: Marked facial paleness (rather than flushing), shaking, chest tightness, and a sudden feeling of doom.',
      'Swinging BP: Blood pressure can swing wildly between dangerously high spikes and sudden drops when standing.',
    ],
    treatments: [
      'Careful Medication Order: Alpha-blockers FIRST (doxazosin or phenoxybenzamine) before adding a beta-blocker (propranolol/bisoprolol).',
      'Surgical Removal: Keyhole removal of the adrenal growth once blood pressure is safely stabilised.',
    ],
    commonMeds: ['Doxazosin', 'Phenoxybenzamine', 'Propranolol', 'Bisoprolol'],
    acuteComplications: [
      'Adrenaline Storm: Sudden hormone bursts (or giving a beta-blocker without an alpha-blocker first) can trigger extreme hypertension, stroke, or acute lung fluid.',
      'Stress Heart Strain: Adrenaline overload can cause chest pain, stress cardiomyopathy (Takotsubo), and dangerous heart rhythms.',
      'Sudden BP Drops: Chronically tight vessels leave total blood volume low, causing sharp blood pressure drops between surges.',
    ],
  },

  // =========================================================================
  // 5. AUTOIMMUNE & HAEMATOLOGY (5)
  // =========================================================================
  {
    id: 'sickle-cell-disease',
    title: 'Sickle Cell Disease',
    phoneticSpelling: 'SIK-ul sel dih-ZEEZ',
    category: 'Autoimmune & Haematology',
    aliases: ['scd', 'sickle cell', 'sickle crisis', 'vaso-occlusive crisis', 'acute chest syndrome'],
    overview:
      'An inherited red blood cell condition where cells bend into stiff, curved "sickle" shapes when short of oxygen, cold, or dehydrated. These rigid cells jam inside small blood vessels, causing severe ischaemic pain crises, organ damage, and high infection risk.',
    causesAndPathophysiology: [
      'Sickle Haemoglobin: Faulty haemoglobin clumps together under low oxygen or dehydration, turning flexible round red cells rigid.',
      'Blocked Blood Flow: Jammed cells starve bones, chest, or tummy of oxygen (pain crisis) and break down early, causing chronic anaemia.',
      'Lost Spleen Protection: Repeated childhood blockages scar the spleen so it stops working, leaving adults exposed to fast bacterial sepsis.',
    ],
    symptomsAndBaseline: [
      'Pain Crisis: Severe deep aching pain in bones, back, chest, or tummy sparked by cold weather, infection, stress, or dehydration.',
      'Acute Chest Syndrome: Fever, cough, chest pain, fast breathing, and falling SpO₂.',
      'Baseline Clues: Typically low baseline haemoglobin (70–90 g/L) with slight yellowing of the eyes; patients often carry NHS Sickle Cell Alert Cards.',
    ],
    treatments: [
      'Pain & Warmth Rescue: Fast strong pain relief, keeping warm, IV/oral hydration, oxygen if hypoxic, and early antibiotics.',
      'Preventers: Daily hydroxycarbamide, folic acid, preventative penicillin, or regular blood exchange transfusions.',
    ],
    commonMeds: ['Hydroxycarbamide', 'Folic acid', 'Phenoxymethylpenicillin', 'Morphine', 'Paracetamol'],
    acuteComplications: [
      'Acute Chest Syndrome: Sickled cells and infection block lung blood flow, causing rapid hypoxia and breathing failure—the top cause of adult SCD death.',
      'Fast Severe Sepsis: Without a working spleen, simple chest or urine infections can rapidly progress into life-threatening septicaemia.',
      'Stroke & Spleen Trapping: Blocked brain vessels can cause sudden strokes, while trapped blood in the spleen can make haemoglobin plummet.',
    ],
  },
  {
    id: 'systemic-lupus-erythematosus',
    title: 'Systemic Lupus Erythematosus (SLE)',
    phoneticSpelling: 'sis-TEM-ik LOO-pus eh-rih-them-uh-TOH-sus',
    category: 'Autoimmune & Haematology',
    aliases: ['sle', 'lupus', 'lupus nephritis', 'malar rash'],
    overview:
      'A long-term autoimmune condition that flares up and settles down, where the immune system inflames skin, joints, kidneys, lungs, heart lining, and blood vessels. Patients commonly call 999 for pleuritic chest pain, lupus flares, heart/clot events, or infections from immune-suppressing meds.',
    causesAndPathophysiology: [
      'Immune Flare-Ups: Faulty antibodies stick to healthy cell parts and trigger inflammation wherever they settle in the body.',
      'Lining & Vessel Inflammation: Commonly inflames the heart sac (pericarditis), lung lining (pleurisy), kidney filters, and blood vessels.',
    ],
    symptomsAndBaseline: [
      'Skin & Joints: Classic butterfly-shaped cheek rash across the nose, sun sensitivity, mouth ulcers, and aching swollen joints.',
      'Organ Symptoms: Sharp chest pain worse breathing in or lying flat, puffy frothy urine (kidney inflammation), cold white/blue fingers (Raynaud’s), or headaches/fits.',
      'Fatigue & Meds: Heavy tiredness, mild fevers during flares, and frequent long-term steroid or immunosuppressant use.',
    ],
    treatments: [
      'Core Protection: Hydroxychloroquine taken long term by nearly all lupus patients to steady the immune system.',
      'Immune Dampers: Prednisolone, azathioprine, mycophenolate, methotrexate, or specialist antibody infusions.',
    ],
    commonMeds: ['Hydroxychloroquine', 'Prednisolone', 'Mycophenolate mofetil', 'Azathioprine', 'Methotrexate'],
    acuteComplications: [
      'Fast Sepsis (Masked Signs): Immune-suppressing tablets allow infections to escalate fast while hiding typical fever signs.',
      'Heart-Sac Fluid & Pleurisy: Active inflammation can cause painful pericarditis, cardiac tamponade, or fluid around the lungs.',
      'Early Clots, MI & Seizures: Inflamed vessels and "sticky blood" overlap raise the risk of heart attacks, PE, stroke, and seizures even in young adults.',
    ],
  },
  {
    id: 'ehlers-danlos-syndrome',
    title: 'Ehlers-Danlos Syndrome (EDS)',
    phoneticSpelling: 'AY-lerz DAN-los SIN-drohm',
    category: 'Autoimmune & Haematology',
    aliases: ['eds', 'heds', 'veds', 'hypermobility', 'vascular eds'],
    overview:
      'An inherited condition affecting collagen—the body’s scaffolding protein that holds joints, skin, organs, and blood vessels together. While Hypermobile EDS (hEDS) causes frequent joint dislocations, chronic pain, and PoTS, Vascular EDS (vEDS) makes large arteries and organs dangerously fragile.',
    causesAndPathophysiology: [
      'Weak Body Scaffolding: Faulty collagen makes ligaments, skin, gut walls, and blood vessels overly stretchy or easy to tear.',
      'Main Types Seen: Hypermobile EDS mainly causes bendy joints and nerve/pain symptoms, whereas Vascular EDS (vEDS) weakens artery walls and organs.',
    ],
    symptomsAndBaseline: [
      'Joints & Skin: Frequent shoulder, knee, or rib subluxations/dislocations, soft stretchy skin, and easy bruising.',
      'Common Overlaps: Frequently seen alongside PoTS (racing heart on standing), allergic-style histamine flares (MCAS), and slow stomach emptying.',
      'Local Anaesthetic Note: Numbing injections like lidocaine often wear off faster or work poorly in EDS patients.',
    ],
    treatments: [
      'Daily Management: Specialist physio, joint supports, chronic pain medicines, and PoTS fluid/rate care.',
      'Vascular Protection (vEDS): Celiprolol under vascular specialists to lower blood vessel strain alongside avoiding heavy impacts.',
    ],
    commonMeds: ['Paracetamol', 'Gabapentin', 'Amitriptyline', 'Ivabradine', 'Cetirizine'],
    acuteComplications: [
      'Sudden Vessel or Organ Tear (vEDS): In Vascular EDS, fragile walls can tear unexpectedly—causing aortic dissection, collapsed lung, or bowel rupture.',
      'Acute Dislocations & Neck Pain: Everyday movement can pop large joints out of place or cause upper neck instability symptoms.',
      'Sudden Allergic-Style Flares (MCAS): Mast-cell activation causes sudden flushing, hives, wheeze, and low blood pressure.',
    ],
  },
  {
    id: 'haemophilia',
    title: 'Haemophilia (A & B)',
    phoneticSpelling: 'hee-moh-FIL-ee-uh',
    category: 'Autoimmune & Haematology',
    aliases: ['hemophilia', 'haemophilia a', 'haemophilia b', 'factor viii', 'factor ix', 'bleeding disorder'],
    overview:
      'An inherited bleeding disorder (mostly affecting males) caused by missing clotting protein Factor VIII (Haemophilia A) or Factor IX (Haemophilia B). Even minor bumps or knocks can cause slow, deep internal bleeding into joints, muscles, throat, or the brain.',
    causesAndPathophysiology: [
      'Broken Clotting Chain: Missing Factor VIII or IX stops blood forming a strong clot after an injury.',
      'Deep Delayed Bleeding: Rather than obvious surface skin oozing, bleeds slowly keep leaking deep inside joints, tummy muscles, or the skull.',
    ],
    symptomsAndBaseline: [
      'Joint Bleeds: Warmth and tingling inside a knee, ankle, or elbow followed by painful tense swelling.',
      'Deep Bruising: Large deep muscle haematomas can develop from minor knocks or injections.',
      'Alert Cards & Kit: Patients carry UK Haemophilia Centre emergency contact cards and often keep emergency clotting factor in the fridge at home.',
    ],
    treatments: [
      'Clotting Factor Replacement: Planned or emergency IV Factor VIII / Factor IX infusions, or regular under-the-skin emicizumab.',
      'Clot Helpers: Tranexamic acid for nose/mouth bleeds and desmopressin in mild Haemophilia A.',
    ],
    commonMeds: ['Tranexamic acid', 'Desmopressin'],
    acuteComplications: [
      'Hidden Brain Bleed: Even a minor bump to the head can cause slow, delayed bleeding inside the skull with normal initial GCS.',
      'Throat & Tongue Swelling: Floor-of-mouth or neck bleeds can expand steadily and block the airway.',
      'Deep Muscle & Hip Bleeds: Heavy hidden bleeding inside the thigh or deep back muscles can cause shock, numb legs, or tight limb swelling (compartment syndrome).',
    ],
  },
  {
    id: 'antiphospholipid-syndrome',
    title: 'Antiphospholipid Syndrome (APS)',
    phoneticSpelling: 'an-tee-fos-foh-LIP-id SIN-drohm',
    category: 'Autoimmune & Haematology',
    aliases: ['aps', 'hughes syndrome', 'sticky blood', 'thrombophilia'],
    overview:
      'An autoimmune "sticky blood" condition (Hughes syndrome) that causes repeated blood clots in veins and arteries as well as pregnancy losses. Patients are often young adults presenting with DVT, PE, TIA, or stroke and usually take lifelong warfarin.',
    causesAndPathophysiology: [
      'Clot-Triggering Antibodies: Faulty antibodies irritate platelets and blood-vessel linings, pushing the blood into clotting too easily.',
      'Veins & Arteries Affected: Unlike most clotting conditions, APS forms clots in BOTH deep veins (DVT/PE) and arteries (stroke, heart attack).',
    ],
    symptomsAndBaseline: [
      'Clot History: Past blood clots at a young age alongside a mottled, lace-like purple skin pattern (livedo reticularis).',
      'Migraines & Vision Blurs: Frequent severe headaches and brief visual changes.',
      'High-Target Warfarin: Most patients take lifelong warfarin (often aiming for higher INR targets) rather than newer DOAC tablets.',
    ],
    treatments: [
      'Lifelong Warfarin: Warfarin is usually preferred over DOACs in high-risk APS, with heparin injections used during pregnancy.',
      'Support Meds: Low-dose aspirin, or hydroxychloroquine if linked with lupus.',
    ],
    commonMeds: ['Warfarin', 'Aspirin', 'Hydroxychloroquine', 'Enoxaparin'],
    acuteComplications: [
      'PE, DVT, Stroke & Heart Attack: High ongoing risk of serious clots in lungs, brain, or heart even in younger patients.',
      'Widespread Micro-Clot Storm: Rarely, multiple tiny clots block organs simultaneously over days (Catastrophic APS).',
      'Heavy Warfarin Bleeding: High-dose blood thinning raises the risk of severe bleeding after head knocks or stomach irritation.',
    ],
  },

  // =========================================================================
  // 6. GI, HEPATIC & RENAL (4)
  // =========================================================================
  {
    id: 'chronic-kidney-disease',
    title: 'Chronic Kidney Disease & Dialysis (CKD)',
    phoneticSpelling: 'KRON-ik KID-nee dih-ZEEZ',
    category: 'GI, Hepatic & Renal',
    aliases: ['ckd', 'esrf', 'eskd', 'renal failure', 'haemodialysis', 'peritoneal dialysis', 'fistula'],
    overview:
      'Long-term gradual failure of the kidneys (Stages 1–5) to filter waste, potassium, acid, and excess water from the blood. Patients with Stage 5 kidney failure rely on regular blood-cleaning dialysis (haemodialysis or tummy peritoneal dialysis) to stay well.',
    causesAndPathophysiology: [
      'Kidney Filter Loss: Most often caused over years by high blood pressure, diabetes, inherited kidney cysts, or kidney inflammation.',
      'Fluid & Potassium Trap: Failing kidneys cannot pass potassium, acid, or extra fluid out in urine.',
      'Anaemia & Toxin Build-Up: Damaged kidneys stop signalling bone marrow to make red blood cells, while waste toxins irritate the heart sac and stomach.',
    ],
    symptomsAndBaseline: [
      'Arm Fistula or Chest Line: Haemodialysis patients often have a buzz-feeling surgical fistula vein in one arm ("thrill") or a chest dialysis line.',
      'Tummy Tube: Peritoneal dialysis patients have a soft tube exit site on the abdomen.',
      'Everyday Baseline: Tiredness, itchy skin, mild chronic anaemia, and passing very little or no urine.',
    ],
    treatments: [
      'Kidney Protectors: Blood pressure tablets (ramipril/losartan) and dapagliflozin in earlier stages.',
      'Dialysis & Support: Haemodialysis 3 times a week or daily tummy dialysis, alongside calcium binders, vitamin D, and anaemia injections.',
    ],
    commonMeds: ['Ramipril', 'Dapagliflozin', 'Furosemide', 'Folic acid', 'Calcium carbonate'],
    acuteComplications: [
      'Dangerously High Potassium: Missed dialysis or illness spikes blood potassium, flattening ECG waves, widening QRS complexes, slowing the heart, and causing cardiac arrest.',
      'Sudden Lung Fluid Flood: Too much fluid between dialysis days quickly floods the lungs, causing severe breathlessness and low SpO₂.',
      'Fistula Bleeding & Line Sepsis: A damaged high-pressure arm fistula can bleed heavily fast, while dialysis lines risk fast bloodstream sepsis or peritonitis.',
    ],
  },
  {
    id: 'liver-cirrhosis',
    title: 'Liver Cirrhosis & Portal Hypertension',
    phoneticSpelling: 'LIV-er sih-ROH-sis',
    category: 'GI, Hepatic & Renal',
    aliases: ['cirrhosis', 'cld', 'chronic liver disease', 'varices', 'ascites', 'hepatic encephalopathy'],
    overview:
      'Severe permanent scarring of the liver where hard scar tissue replaces soft liver cells, blocking blood flow through the liver and stopping it making clotting proteins or clearing toxins. Life-threatening 999 emergencies include massive vomiting of blood from swollen throat veins, infected tummy fluid, and toxin-driven confusion.',
    causesAndPathophysiology: [
      'Liver Scarring: Caused over years by alcohol, fatty liver disease, viral hepatitis (B/C), or autoimmune liver disease.',
      'High Vein Back-Pressure: Blood backs up behind the scarred liver, swelling fragile food-pipe veins (varices) and leaking fluid into the belly (ascites).',
      'Toxin & Clotting Failure: Fewer clotting proteins mean heavy bruising/bleeding, while un-cleared ammonia reaches the brain and causes confusion.',
    ],
    symptomsAndBaseline: [
      'Visible Signs: Yellow skin/eyes (jaundice), red palms, tiny spider-shaped skin veins, swollen fluid-filled belly (ascites), and low normal BP.',
      'Brain Toxin Confusion: Sleep reversal, confusion, slurred speech, and a flapping tremor when hands are held up (asterixis).',
      'Easy Bleeding: Heavy bruising and prolonged bleeding from small cuts or gums.',
    ],
    treatments: [
      'Bleed Prevention: Carvedilol or propranolol to lower vein pressure plus camera banding of swollen food-pipe veins.',
      'Fluid & Toxin Control: Spironolactone and furosemide for belly fluid; lactulose and rifaximin to clear gut ammonia.',
    ],
    commonMeds: ['Spironolactone', 'Furosemide', 'Carvedilol', 'Lactulose', 'Rifaximin'],
    acuteComplications: [
      'Swollen Vein Haemorrhage: Burst food-pipe veins (varices) cause massive vomiting of fresh blood (haematemesis) and fast hypovolaemic shock made worse by poor clotting.',
      'Infected Belly Fluid (SBP): Bacteria entering belly fluid cause fever, tummy pain, and hidden life-threatening sepsis.',
      'Liver Confusion & Low Blood Sugar: Constipation, infection, or GI bleeding sparks sudden drowsiness/coma alongside low BM.',
    ],
  },
  {
    id: 'inflammatory-bowel-disease',
    title: "Crohn's Disease & Ulcerative Colitis (IBD)",
    phoneticSpelling: 'KROHNZ dih-ZEEZ & UL-suh-ruh-tiv koh-LY-tis',
    category: 'GI, Hepatic & Renal',
    aliases: ['ibd', 'crohns', 'crohn disease', 'ulcerative colitis', 'uc', 'stoma', 'toxic megacolon'],
    overview:
      "Long-term autoimmune bowel inflammation that flares up and settles down. Ulcerative colitis inflames the inner lining of the large bowel causing bloody diarrhoea, whereas Crohn's disease causes deep patchy inflammation anywhere along the gut from mouth to bottom, sometimes narrowing or tunnelling through the bowel wall.",
    causesAndPathophysiology: [
      'Overactive Gut Immunity: Faulty immune inflammation attacks the bowel lining repeatedly.',
      'UC vs Crohn’s: Ulcerative colitis stays on the inner colon lining (bloody diarrhoea); Crohn’s goes deep through the full bowel wall, causing scar narrowings (strictures) and pockets of pus.',
    ],
    symptomsAndBaseline: [
      'Acute Flare: Severe cramping tummy pain, frequent bloody diarrhoea, fever, dehydration, and fast pulse.',
      'Stoma Bags: Many patients have had bowel surgery and wear an ileostomy or colostomy stoma bag.',
      'Body Overlaps: Joint aches, mouth ulcers, tender red shin bumps, and low iron levels.',
    ],
    treatments: [
      'Gut Anti-Inflammatories: Mesalazine for ulcerative colitis; short steroid courses (prednisolone/budesonide) for flare-ups.',
      'Immune Dampers & Biologics: Azathioprine, methotrexate, or specialist antibody injections (infliximab, adalimumab).',
    ],
    commonMeds: ['Mesalazine', 'Prednisolone', 'Budesonide', 'Azathioprine', 'Loperamide'],
    acuteComplications: [
      'Toxic Megacolon & Bowel Tear: Severe inflammation makes the large bowel swell dangerously thin, risking rupture, rigid tummy, and septic shock.',
      'Fast Stoma Dehydration: Stomach bugs or flares with a high-output ileostomy rapidly drain fluid and salts, causing low BP and kidney strain.',
      'Bowel Blockage & Abscesses: Scar narrowings in Crohn’s disease frequently trap gut contents (bowel obstruction) or trigger deep tummy sepsis.',
    ],
  },
  {
    id: 'coeliac-disease',
    title: 'Coeliac Disease',
    phoneticSpelling: 'SEE-lee-ak dih-ZEEZ',
    category: 'GI, Hepatic & Renal',
    aliases: ['celiac', 'coeliac', 'gluten intolerance', 'gluten enteropathy'],
    overview:
      'An autoimmune reaction (not a simple food allergy or intolerance) triggered by eating gluten—a protein in wheat, barley, and rye. Eating gluten causes the immune system to damage the small bowel lining so food, iron, and vitamins are poorly absorbed.',
    causesAndPathophysiology: [
      'Gluten Immune Attack: Even tiny crumbs of gluten trigger antibodies that inflame and flatten the tiny finger-like absorbers lining the small bowel.',
      'Poor Nutrient Absorption: Flattened bowel lining cannot absorb iron, folic acid, vitamin B12, or calcium properly.',
    ],
    symptomsAndBaseline: [
      'Accidental Gluten Exposure: Cramping tummy pain, bloating, nausea, vomiting, and diarrhoea starting soon after accidental gluten.',
      'Long-Term Deficiencies: Low iron anaemia, tiredness, weak bones (osteoporosis), and weight loss.',
      'Common Overlaps: Frequently seen alongside Type 1 diabetes, underactive thyroid, or Addison’s disease.',
    ],
    treatments: [
      'Strict Gluten-Free Diet: Completely avoiding wheat, barley, and rye allows the bowel lining to heal.',
      'Vitamin Replacement: Iron, folic acid, B12, and vitamin D/calcium if blood levels are low.',
    ],
    commonMeds: ['Ferrous fumarate', 'Folic acid', 'Hydroxocobalamin', 'Colecalciferol'],
    acuteComplications: [
      'Severe Gluten Reaction: Accidental gluten exposure can trigger intense vomiting, abdominal cramps, and dehydration looking just like viral gastroenteritis.',
      'Related Autoimmune Emergencies: Higher chance of underlying Type 1 diabetes (DKA/hypo) or Addison’s disease (adrenal crisis).',
      'Weakened Spleen Defence: Roughly one in three adults with coeliac disease develops reduced spleen function, raising infection risk.',
    ],
  },

  // =========================================================================
  // 7. COMMON CONDITIONS EXPANSION (10)
  // =========================================================================
  {
    id: 'asthma',
    title: 'Asthma',
    phoneticSpelling: 'AS-muh',
    category: 'Respiratory',
    aliases: ['asthma', 'brittle asthma', 'status asthmaticus', 'bronchospasm', 'mart'],
    overview:
      'A common long-term lung condition where the breathing tubes stay mildly inflamed and twitchy, tightening up quickly when triggered by colds, pollen, cold air, or exercise. Narrowed, swollen airways fill with extra mucus and trap air, making it hard to breathe out.',
    causesAndPathophysiology: [
      'Twitchy Airways: Allergies and airway inflammation leave the breathing tubes extra sensitive to everyday triggers.',
      'Tight Airway Muscle: Rings of muscle around the small tubes spasm tight during a flare, squeezing airways shut.',
      'Swelling & Mucus: Swollen tube linings and thick mucus plugs block airflow even more and trap air inside the lungs.',
    ],
    symptomsAndBaseline: [
      'Classic Symptoms: Musical wheezing when breathing out, tight chest, cough (often worse at night or early morning), and shortness of breath.',
      'Normal Between Flares: Between attacks, chest listening and SpO₂ are usually completely normal.',
      'Common Triggers: Viral chest colds, pollen, pet hair, smoke, cold weather, ibuprofen/aspirin (in some patients), and beta-blockers.',
    ],
    treatments: [
      'Combined Inhalers (MART): UK NICE guidelines favour steroid/reliever combo inhalers (Symbicort, Fostair) used both daily and for relief alongside blue salbutamol inhalers.',
      'Steroid Tablets & Add-Ons: Short prednisolone courses for flare-ups; montelukast or specialist injections for severe asthma.',
      'Emergency Relief: Nebulised salbutamol and ipratropium, oral/IV steroids, and IV magnesium in severe attacks.',
    ],
    commonMeds: ['Salbutamol', 'Beclometasone dipropionate', 'Prednisolone', 'Ipratropium bromide', 'Montelukast'],
    acuteComplications: [
      'Life-Threatening Attack: Exhaustion, a silent chest (too little air moving to wheeze), blue lips (cyanosis), slow heart rate, low BP, or unable to finish sentences means imminent arrest.',
      'Normal CO₂ Red Flag: Severe asthmatics normally blow CO₂ low by breathing fast—so a normal or rising CO₂ means tiring out and failing breathing.',
      'Popped Lung (Pneumothorax): Extreme trapped-air pressure can occasionally tear an air sac and collapse a lung.',
    ],
  },
  {
    id: 'type-2-diabetes',
    title: 'Type 2 Diabetes Mellitus',
    phoneticSpelling: 'type TOO dy-uh-BEE-teez MEL-ih-tus',
    category: 'Endocrine & Metabolic',
    aliases: ['t2dm', 'type 2 diabetes', 'niddm', 'hhs', 'honk', 'hyperosmolar'],
    overview:
      'A long-term condition where body cells stop responding properly to insulin (insulin resistance) and the pancreas gradually slows insulin production, leaving blood sugar too high. Unlike Type 1 diabetes, the body still makes some insulin—though severe high-sugar dehydration (HHS) and tablet-driven low blood sugar are major 999 emergencies.',
    causesAndPathophysiology: [
      'Insulin Resistance: Muscle, liver, and fat cells ignore insulin’s signal, leaving sugar sitting high in the blood.',
      'Pancreas Wear-Out: After years of pumping extra insulin, insulin-making cells slowly tire and fall behind.',
      'Long-Term Blood Vessel Wear: High sugar over years narrows heart/brain arteries and damages eyes, kidneys, and foot nerves.',
    ],
    symptomsAndBaseline: [
      'Everyday Baseline: Often symptom-free when well controlled; long-term issues include numb/tingling feet, eye trouble, kidney disease, and heart disease.',
      'High Sugar Signs: Thirst, frequent urination, tiredness, blurred vision, and repeated skin or urine infections.',
      'Varied Treatments: Managed with diet/exercise alone, daily tablets/injections, or sometimes background/mixed insulin.',
    ],
    treatments: [
      'Core Tablets: Metformin plus SGLT2 tablets (dapagliflozin, empagliflozin) to protect the heart and kidneys.',
      'Extra Meds: Gliclazide, sitagliptin, weekly GLP-1 pens (semaglutide), and insulin if needed.',
    ],
    commonMeds: ['Metformin', 'Gliclazide', 'Dapagliflozin', 'Sitagliptin', 'Semaglutide'],
    acuteComplications: [
      'Extreme High-Sugar Dehydration (HHS): Illness or dehydration pushes BM above 30 mmol/L without heavy ketones, causing severe fluid loss, drowsiness, stroke-like weakness, and clot risk.',
      'Stubborn Low Blood Sugar (Hypos): Tablets like gliclazide can linger in kidney disease or skipped meals, causing repeated drops in BM even after glucose rescue.',
      'Normal-BM DKA on SGLT2 Tablets: Being unwell or fasting while taking dapagliflozin/empagliflozin can trigger DKA even when BM looks fairly normal.',
    ],
  },
  {
    id: 'epilepsy',
    title: 'Epilepsy',
    phoneticSpelling: 'EP-ih-lep-see',
    category: 'Neurological',
    aliases: ['seizure disorder', 'fits', 'status epilepticus', 'tonic clonic', 'absence', 'epilim', 'keppra'],
    overview:
      'A long-term brain tendency to have repeated unprovoked seizures caused by sudden bursts of overactive electrical firing in the brain. Seizures range from brief staring spells or focal jerks to full-body stiffness and shaking fits.',
    causesAndPathophysiology: [
      'Electrical Misfiring: An imbalance between "go" and "calm" brain signals makes groups of brain cells fire all at once.',
      'Focal vs Whole-Brain: Focal seizures start in one brain area (sometimes with odd smells or one-sided jerks); generalised seizures involve both sides at once.',
      'Common Causes: Genetics, scar tissue from old strokes or head injuries, or no clear cause found.',
    ],
    symptomsAndBaseline: [
      'Fit Types: Body stiffening (tonic), rhythmic jerking (clonic), brief blank staring (absence), one-limb twitching, or a warning "aura" before a fit.',
      'Post-Fit Recovery (Post-Ictal): Sleepiness, confusion, headache, sore muscles, and sometimes temporary one-sided weakness mimicking a stroke.',
      'Rescue Packs & Devices: Some patients carry emergency cheek-gel/liquid midazolam or have a chest Vagus Nerve Stimulator (VNS) magnet pack.',
    ],
    treatments: [
      'Daily Preventers: Levetiracetam, lamotrigine, sodium valproate, carbamazepine, or topiramate.',
      'Emergency Fit Stoppers: Buccal (cheek) midazolam or rectal diazepam at home/on road; IV lorazepam/diazepam and levetiracetam in hospital.',
      'VNS Implants: Chest nerve stimulators activated by swiping a special magnet across the chest for hard-to-control epilepsy.',
    ],
    commonMeds: ['Levetiracetam', 'Sodium valproate', 'Lamotrigine', 'Carbamazepine', 'Midazolam'],
    acuteComplications: [
      'Non-Stop Seizures (Status Epilepticus): A convulsive fit lasting 5+ minutes—or repeated fits without waking up in between—rapidly causes hypoxia, overheating, and brain injury.',
      'Airway Blockage & Vomit Aspiration: Loss of airway control and vomiting during or after a fit risk suffocation and chest infection.',
      'Seizure Injuries: Bitten tongue, dislocated shoulders, spine fractures, and head knocks during collapse.',
    ],
  },
  {
    id: 'ischaemic-heart-disease',
    title: 'Ischaemic Heart Disease & Angina (IHD)',
    phoneticSpelling: 'iss-KEE-mik hart dih-ZEEZ',
    category: 'Cardiovascular',
    aliases: ['ihd', 'cad', 'coronary artery disease', 'angina', 'acs', 'stemi', 'nstemi', 'mi', 'previous mi', 'cabg', 'stents', 'pci'],
    overview:
      'Narrowing of the heart’s own blood vessels (coronary arteries) by fatty cholesterol build-up, starving the heart muscle of oxygen. Tight vessels cause predictable chest tightness during effort (stable angina), while a sudden clot over a split plaque causes a heart attack (ACS / NSTEMI / STEMI).',
    causesAndPathophysiology: [
      'Cholesterol Furring: Fatty plaques build inside coronary artery walls over years, narrowing blood flow.',
      'Effort Supply Gap (Angina): Fixed narrow arteries cannot carry extra oxygen when walking uphill, stressed, feverish, or anaemic.',
      'Burst Plaque & Clot (Heart Attack): If a fatty plaque cracks open, a blood clot forms over it and suddenly blocks heart blood supply.',
    ],
    symptomsAndBaseline: [
      'Stable Angina: Heavy, squeezing chest tightness spreading to the arms, neck, jaw, or upper tummy during effort, settling within 2–10 minutes of rest or GTN spray.',
      'Surgery & Stents: Many patients have past heart stents or a long centre-chest scar from bypass surgery (CABG).',
      'Baseline ECG Marks: Old heart attack scars frequently leave permanent Q waves, flat T waves, or LBBB on their usual 12-lead ECG.',
    ],
    treatments: [
      'Angina Relievers: GTN spray under the tongue, beta-blockers (bisoprolol), calcium blockers (amlodipine), and daily nitrates.',
      'Heart-Attack Prevention: Lifelong blood-thinner antiplatelets (aspirin/clopidogrel/ticagrelor), cholesterol statins (atorvastatin), and ACE inhibitors.',
    ],
    commonMeds: ['Glyceryl trinitrate', 'Aspirin', 'Atorvastatin', 'Bisoprolol', 'Ramipril'],
    acuteComplications: [
      'Heart Attack (STEMI / NSTEMI): Sudden heavy chest pain at rest lasting >15 minutes that GTN fails to shift signals an acute blocked coronary artery.',
      'Heart Failure & Lung Fluid: Damaged pumping muscle can drop blood pressure into cardiogenic shock and back fluid up into the lungs.',
      'Sudden Cardiac Rhythms: Starved heart muscle easily triggers fatal VT/VF rhythms or complete heart block.',
    ],
  },
  {
    id: 'hypertension',
    title: 'Hypertension',
    phoneticSpelling: 'hy-per-TEN-shun',
    category: 'Cardiovascular',
    aliases: ['htn', 'high blood pressure', 'malignant hypertension', 'hypertensive emergency', 'hypertensive urgency', 'hypertensive crisis'],
    overview:
      'Persistently high pressure inside the body’s arteries (consistently ≥140/90 mmHg in clinic) that wears down vessel walls and forces the heart to pump harder. Usually silent day-to-day, longstanding high blood pressure drives strokes, heart attacks, heart failure, aortic tears, and kidney disease.',
    causesAndPathophysiology: [
      'Tighter Arteries: Most cases ("essential hypertension") develop with age, stiffened small arteries, salt retention, and genetics.',
      'Secondary Causes: A smaller share come from kidney disease, narrowed kidney arteries, hormone growths (like phaeochromocytoma), or sleep apnoea.',
      'Long-Term Wear: Extra pumping strain thickens heart muscle and weakens vessel walls.',
    ],
    symptomsAndBaseline: [
      'Usually No Symptoms: Everyday mild-to-moderate high blood pressure rarely causes headaches or dizziness.',
      'Pain & Stress Spikes: Readings of 170–190+ systolic often appear temporarily alongside pain, anxiety, or a full bladder without true emergency organ damage.',
    ],
    treatments: [
      'Daily BP Tablets: Calcium blockers (amlodipine), ACE inhibitors/ARBs (ramipril, losartan), and water-pill relatives (indapamide).',
      'Add-On Meds: Spironolactone, doxazosin, or beta-blockers if pressure stays high.',
    ],
    commonMeds: ['Amlodipine', 'Ramipril', 'Indapamide', 'Losartan', 'Bisoprolol'],
    acuteComplications: [
      'Hypertensive Emergency: Very high BP (>180/120 mmHg) WITH signs of organ injury—confusion/fits, brain bleed, chest pain/heart attack, lung fluid, or torn aorta.',
      'Aortic Dissection: Years of high pressure weaken the main chest artery wall, risking a sudden tearing chest/back emergency.',
      'Standing Drops & Falls: Frail elderly patients on strong BP tablets frequently suffer sudden dizzy drops on standing and falls.',
    ],
  },
  {
    id: 'dementia',
    title: "Dementia (Alzheimer's & Vascular)",
    phoneticSpelling: 'dih-MEN-shuh',
    category: 'Neurological',
    aliases: ['alzheimers', 'vascular dementia', 'lewy body dementia', 'cognitive impairment', 'delirium'],
    overview:
      'An umbrella term for progressive, permanent brain conditions causing worsening memory, thinking, language, and ability to manage everyday tasks. Unlike sudden confusion (delirium from an infection or illness), true dementia develops slowly over months and years.',
    causesAndPathophysiology: [
      'Alzheimer’s Disease: Abnormal protein plaques and tangles build up in the brain, slowly shrinking memory centres and lowering brain chemical signals.',
      'Vascular Dementia: Repeated small blood-vessel blockages or mini-strokes damage brain wiring in steps.',
      'Lewy Body Dementia: Protein deposits cause alertness that swings up and down, vivid visual hallucinations, Parkinson’s-style stiffness, and extreme sensitivity to sedatives.',
    ],
    symptomsAndBaseline: [
      'Memory & Daily Life: Poor short-term memory, muddling words, losing track of time/place, and relying on carers or family.',
      'Behaviour & Routine: Late-day restlessness ("sundowning"), repeating questions, or panic in bright noisy places.',
      'Care Plans: Many patients with advanced dementia hold ReSPECT forms or DNACPR plans at home or in care homes.',
    ],
    treatments: [
      'Memory Support Meds: Donepezil, rivastigmine, galantamine, or memantine to support alertness and memory signals.',
      'Vascular Control: Blood thinners, statins, and BP control in vascular dementia.',
    ],
    commonMeds: ['Donepezil', 'Memantine', 'Rivastigmine', 'Galantamine'],
    acuteComplications: [
      'Sudden Confusion (Delirium on Dementia): A sharp sudden dip into worse confusion, sleepiness, or agitation is almost always caused by a physical trigger—such as a UTI, chest infection, constipation, full bladder, pain, or low oxygen.',
      'Falls & Hidden Hip Fractures: Reduced hazard awareness and difficulty reporting pain hide hip fractures and head bleeds after unwitnessed falls.',
      'Antipsychotic Sensitivity (Lewy Body): Patients with Lewy Body dementia can react badly to standard antipsychotic drugs, developing severe stiffness and collapse.',
    ],
  },
  {
    id: 'cerebrovascular-disease',
    title: 'Previous Stroke & TIA (Cerebrovascular Disease)',
    phoneticSpelling: 'seh-ree-broh-VAS-kyoo-ler dih-ZEEZ',
    category: 'Neurological',
    aliases: ['cva', 'stroke', 'tia', 'cerebrovascular accident', 'hemiparesis', 'dysphasia'],
    overview:
      'Long-term nerve deficits and ongoing clot/bleed risk left behind after an earlier stroke (either a blocked brain blood vessel or a brain bleed) or mini-stroke (TIA). Old stroke weakness, facial droop, or speech problems can make spotting brand-new stroke changes much trickier.',
    causesAndPathophysiology: [
      'Clot Strokes (~85%): Narrowed neck/brain arteries or heart clots (such as from AF) block blood flow and scar part of the brain.',
      'Bleed Strokes (~15%): Burst fragile brain vessels from high BP or blood thinners spill blood inside the skull.',
      'Permanent Scar Effects: Damaged brain patches leave lasting one-sided weakness, stiff muscles, or a higher risk of post-stroke seizures.',
    ],
    symptomsAndBaseline: [
      'Lasting Baseline Changes: One-sided arm/leg weakness or stiffness, old facial droop, slurred or muddled speech (dysphasia), partial vision loss, or swallowing trouble.',
      'Daily Aids: Severe past strokes may leave patients using leg splints, baclofen, or tummy PEG feeding tubes.',
    ],
    treatments: [
      'Clot Stroke Prevention: Lifelong clopidogrel (or aspirin), high-dose atorvastatin, BP control, and blood thinners if AF is present.',
      'Stiffness & Seizures: Baclofen or Botox injections for tight muscles; anti-seizure tablets (levetiracetam) if post-stroke fits start.',
    ],
    commonMeds: ['Clopidogrel', 'Atorvastatin', 'Apixaban', 'Aspirin', 'Amlodipine'],
    acuteComplications: [
      'Repeat Stroke or TIA: Having one stroke greatly increases the chance of another, especially if blood thinners or BP tablets are missed.',
      'Post-Stroke Seizures: Old brain scars commonly spark new focal or full-body fits months or years later.',
      'Aspiration Chest Infections: Ongoing weak swallowing remains a top cause of repeated hospital stays.',
    ],
  },
  {
    id: 'hypothyroidism',
    title: 'Hypothyroidism',
    phoneticSpelling: 'hy-poh-THY-roid-izm',
    category: 'Endocrine & Metabolic',
    aliases: ['underactive thyroid', 'myxoedema', 'myxoedema coma', 'levothyroxine', 'hashimotos'],
    overview:
      'An underactive thyroid gland that does not make enough thyroid hormone, slowing down the body’s metabolism, heart rate, bowel speed, and temperature control. Most UK cases are caused by the immune system (Hashimoto’s) and stay completely well on a daily levothyroxine tablet.',
    causesAndPathophysiology: [
      'Immune Thyroid Wear: Antibodies gradually shrink thyroid tissue; also caused by past thyroid surgery, radiation, or drugs like amiodarone or lithium.',
      'Slowed Body Engine: Low thyroid hormone slows pulse, gut digestion, temperature warmth, and kidney water clearance.',
    ],
    symptomsAndBaseline: [
      'Underactive Signs: Heavy tiredness, feeling cold, weight gain, constipation, dry skin, slow heart rate, and a croaky voice.',
      'Well-Controlled Baseline: Once settled on daily levothyroxine, observations and daily life are completely normal.',
    ],
    treatments: [
      'Daily Replacement: One daily levothyroxine tablet taken on an empty stomach.',
      'Extreme Crisis Care: Hospital IV thyroid hormone, steroid cover, and gentle rewarming if severe.',
    ],
    commonMeds: ['Levothyroxine sodium'],
    acuteComplications: [
      'Myxoedema Coma: Rarely, long-untreated underactive thyroid combined with cold weather, infection, or sedatives causes severe hypothermia (<35°C), very slow pulse, shallow breathing, and coma.',
      'Low Blood Sodium: Poor kidney water clearance in severe cases lowers sodium and worsens confusion.',
      'Too Much Replacement: Excessive levothyroxine doses in older or heart-disease patients can spark fast AF or angina.',
    ],
  },
  {
    id: 'gord-peptic-ulcer-disease',
    title: 'GORD & Peptic Ulcer Disease',
    phoneticSpelling: 'gord & PEP-tik UL-ser dih-ZEEZ',
    category: 'GI, Hepatic & Renal',
    aliases: ['gord', 'gerd', 'acid reflux', 'peptic ulcer', 'gastric ulcer', 'duodenal ulcer', 'upper gi bleed'],
    overview:
      'Acid reflux disease (GORD) happens when stomach acid washes back up into the food pipe, whereas peptic ulcers are raw sores eaten into the stomach or upper small bowel lining—mostly caused by H. pylori bacteria or regular NSAID painkillers like ibuprofen.',
    causesAndPathophysiology: [
      'Acid Wash-Back (GORD): A weak stomach valve or hiatus hernia lets harsh acid splash up into the unprotected food pipe.',
      'Stomach Lining Sores (Ulcers): H. pylori stomach bugs or NSAIDs (like ibuprofen/naproxen) strip away protective mucus so acid burns raw ulcers.',
    ],
    symptomsAndBaseline: [
      'Typical Pain: Burning chest pain behind the breastbone (worse lying flat or after meals), sour taste in the throat, burping, or gnawing upper tummy pain.',
      'Heart Attack Look-Alike: Food-pipe spasm and acid pain often closely mimic heart chest pain and can even ease briefly after GTN spray.',
    ],
    treatments: [
      'Acid Blockers: Omeprazole, lansoprazole, or famotidine to turn down stomach acid.',
      'Coating & Bug Clearance: Liquid antacids like Gaviscon plus antibiotic courses when H. pylori is found.',
    ],
    commonMeds: ['Omeprazole', 'Lansoprazole', 'Famotidine'],
    acuteComplications: [
      'Upper Gut Bleed: Deep ulcers eating into blood vessels (especially alongside aspirin, ibuprofen, or blood thinners) cause coffee-ground or fresh blood vomiting (haematemesis) and black tarry stools (melaena).',
      'Burst (Perforated) Ulcer: An ulcer burning all the way through leaks acid into the belly, causing sudden agonising upper tummy pain, a rock-hard abdomen, and shock.',
      'Food-Pipe Scarring or Tear: Severe retching or long-term acid scarring can tear the throat lining or make swallowing stick.',
    ],
  },
  {
    id: 'rheumatoid-arthritis',
    title: 'Rheumatoid Arthritis',
    phoneticSpelling: 'ROO-muh-toid ar-THRY-tis',
    category: 'Autoimmune & Haematology',
    aliases: ['ra', 'rheumatoid', 'dmard', 'methotrexate', 'atlantoaxial subluxation'],
    overview:
      'A long-term autoimmune condition where the immune system inflames and swells joint linings—especially in hands, wrists, feet, and the top of the neck—and can also affect the lungs, heart sac, and nerves.',
    causesAndPathophysiology: [
      'Joint Lining Attack: Faulty immune inflammation thickens joint linings, gradually wearing down cartilage, bone, and ligaments.',
      'Whole-Body Inflammation: Ongoing inflammation raises heart/clot risk and can scar the lungs or inflame the heart and lung linings.',
    ],
    symptomsAndBaseline: [
      'Joint Baseline: Even swelling in small hand/foot joints, stiff mornings (>30 minutes), twisted fingers, and firm nodules near elbows.',
      'Beyond Joints: Dry eyes and mouth, gradual lung scarring, or numb tingling hands/feet.',
      'Strong Immune Meds: Patients commonly take weekly methotrexate or regular injection/tablet immune suppressants alongside occasional steroids.',
    ],
    treatments: [
      'Disease Controllers: Once-weekly methotrexate (with folic acid), sulfasalazine, leflunomide, or hydroxychloroquine.',
      'Targeted Biologics: Adalimumab, etanercept, rituximab, or newer targeted tablets when first-line drugs are not enough.',
      'Flare Relief: Short prednisolone courses or joint steroid injections.',
    ],
    commonMeds: ['Methotrexate', 'Sulfasalazine', 'Hydroxychloroquine', 'Prednisolone', 'Folic acid'],
    acuteComplications: [
      'Fragile Top-Neck Joints (C1–C2): Long-term inflammation loosens ligaments at the very top of the neck, risking spinal cord squeeze during falls or sudden head movement.',
      'Joint Infection & Fast Sepsis: Immune-suppressing meds hide infection signs; a single hot, red, excruciatingly swollen joint can be bacterial joint sepsis rather than a routine flare.',
      'Lung Fibrosis & Heart-Sac Inflammation: Rheumatoid lung scarring and methotrexate side effects weaken breathing reserve, alongside occasional pleurisy or pericarditis.',
    ],
  },

  // =========================================================================
  // 7. TRAUMA & INJURIES (7)
  // =========================================================================
  {
    id: 'fractured-neck-of-femur',
    title: 'Fractured Neck of Femur (#NOF)',
    phoneticSpelling: 'FRAK-cherd nek ov FEE-mer',
    category: 'Trauma & Injuries',
    aliases: ['nof', '#nof', 'hip fracture', 'fractured hip', 'neck of femur', 'intracapsular', 'extracapsular'],
    overview:
      'A break near the top of the thigh bone just below the hip ball—most often from a simple trip or fall in older adults with thin, osteoporotic bones, or from major accidents in younger people. Breaks sitting outside the hip joint capsule can bleed heavily into the upper thigh.',
    causesAndPathophysiology: [
      'Fragile Bone Falls: Osteoporosis makes the top of the thigh bone snap easily from a sideways hip bump or twisting fall.',
      'Inside vs Outside the Hip Capsule: Breaks inside the joint sac risk cutting off blood to the ball of the hip, while breaks just outside the capsule can bleed up to a litre into the thigh.',
      'Major Accidents: Car crashes or high falls break strong bone and tear surrounding muscle.',
    ],
    symptomsAndBaseline: [
      'Classic Leg Position: The injured leg often looks shorter and turned outward, with sharp groin or outer-hip pain on any movement.',
      'Hidden (Impacted) Breaks: Wedged breaks inside the capsule occasionally look normal in length and even let a patient bear light weight.',
      'Patient Context: Often seen in frail patients with dementia, dizziness, or blood thinners contributing to the fall.',
    ],
    treatments: [
      'Pain Relief: Paracetamol, opioids, Penthrox (methoxyflurane), or a fascia iliaca nerve block in hospital alongside gentle splinting.',
      'Hip Surgery: Prompt NHS surgery (aiming within 36 hours) using a half/full hip replacement or metal pins and plates.',
      'Recovery Support: Early physiotherapy, bone-strengthening meds, and delirium prevention.',
    ],
    commonMeds: ['Paracetamol', 'Morphine sulfate', 'Fentanyl', 'Methoxyflurane'],
    acuteComplications: [
      'Hidden Thigh Blood Loss: Breaks outside the hip capsule can lose 500–1,000 mL of blood quietly into the thigh, worsened by warfarin or DOACs.',
      'Long-Lie Muscle & Kidney Damage: Hours lying on a hard floor crush muscle tissue (rhabdomyolysis), clog kidneys, and cause hypothermia.',
      'Sudden Confusion (Delirium): Severe pain, dehydration, and unfamiliar hospital environments rapidly trigger delirium and chest infections in frail adults.',
    ],
  },
  {
    id: 'traumatic-brain-injury',
    title: 'Traumatic Brain Injury (TBI)',
    phoneticSpelling: 'traw-MAT-ik brayn IN-jer-ee',
    category: 'Trauma & Injuries',
    aliases: ['tbi', 'hi', 'head injury', 'concussion', 'sdh', 'subdural', 'subdural haematoma', 'subdural bleed', 'extradural', 'diffuse axonal injury'],
    overview:
      'Brain injury caused by a blow, fall, or violent shaking—ranging from mild concussion to life-threatening bleeding inside the skull. The first impact damages tissue straight away, while low oxygen, low blood pressure, and swelling cause worsening "secondary" brain damage minutes to hours later.',
    causesAndPathophysiology: [
      'Direct Impact & Twisting: Skull fractures, bruised brain tissue, or sheared nerve fibres from sudden high-speed stops.',
      'Skull Bleeds: Torn veins (subdural bleed) or torn skull-wall arteries (extradural bleed) trap expanding blood inside the rigid skull box.',
      'Second-Hit Swelling: Even brief low oxygen or low BP starves injured brain cells, making the brain swell and driving skull pressure dangerously high.',
    ],
    symptomsAndBaseline: [
      'Warning Symptoms: Falling GCS, confusion, memory gaps, vomiting, worsening headache, one-sided weakness, or fits.',
      'Brief Recovery Then Crash: Arterial (extradural) bleeds sometimes have a "lucid interval" where the patient seems awake briefly before dropping rapidly into coma.',
      'Slow Older-Adult Bleeds: Frail patients or those on warfarin/DOACs or aspirin/clopidogrel can develop slow subdural bleeds days or weeks after a minor head knock.',
    ],
    treatments: [
      'Brain Protection: Maintaining good oxygen, steady blood pressure, straight head position, and normal blood sugar on the way to a Major Trauma Centre.',
      'Hospital Neurosurgery: Urgent CT head scan, reversing blood thinners, pressure-lowering fluids, or surgery to drain clots.',
      'Recovery: Intensive care pressure monitoring for severe injuries and graduated brain rehab.',
    ],
    commonMeds: ['Tranexamic acid', 'Levetiracetam', 'Paracetamol', 'Mannitol'],
    acuteComplications: [
      'Dangerous Skull Pressure: Swelling or bleeding squeezes the brainstem, causing falling GCS, unequal/fixed wide pupils, and Cushing’s triad (high BP, slow pulse, irregular breathing).',
      'Extra Oxygen/BP Damage: Even short drops in SpO₂ or blood pressure sharply worsen survival and brain recovery.',
      'Loss of Airway Reflexes: Reduced consciousness leaves the patient unable to protect their airway from tongue collapse or vomit.',
    ],
  },
  {
    id: 'pneumothorax',
    title: 'Pneumothorax & Tension Pneumothorax',
    phoneticSpelling: 'nyoo-moh-THOR-aks',
    category: 'Trauma & Injuries',
    aliases: ['pneumothorax', 'tension pneumothorax', 'collapsed lung', 'sucking chest wound', 'open pneumothorax', 'haemopneumothorax'],
    overview:
      'Air leaking into the space between the lung and chest wall, squeezing the lung so it partly or fully collapses. If trapped air acts like a one-way valve and keeps building pressure (tension pneumothorax), it squashes the heart and big chest veins, causing shock and cardiac arrest.',
    causesAndPathophysiology: [
      'Blunt Chest Impacts: Broken ribs poke the lung lining, or hard chest compression pops lung air sacs.',
      'Open Chest Wounds: Stab or puncture wounds let outside air get sucked straight into the chest cavity.',
      'Tension Pressure Trap: Every breath pulls more air in without letting it escape, collapsing the lung and pushing the heart sideways.',
    ],
    symptomsAndBaseline: [
      'Simple Collapsed Lung: Sudden sharp chest pain, shortness of breath, fast breathing, and quiet or missing breath sounds on the injured side.',
      'Tension Danger Signs: Worsening struggle to breathe, fast heart rate, dropping blood pressure, bulging neck veins, blue skin, and crackly air trapped under the chest skin.',
      'Spontaneous Risk: Tall thin young adults and COPD patients with fragile lung blisters can develop one without any injury.',
    ],
    treatments: [
      'Pressure Release: Needle chest decompression or surgical chest opening (thoracostomy) by trained/critical-care teams in tension emergencies.',
      'Open Wound Seals: Vented chest seals for open chest wounds alongside oxygen.',
      'Hospital Drain: Intercostal chest drain tube connected to an underwater seal bottle until the lung stays up.',
    ],
    commonMeds: ['Oxygen', 'Morphine sulfate', 'Fentanyl', 'Paracetamol'],
    acuteComplications: [
      'Obstructive Shock & Cardiac Arrest: High chest pressure kinks the big return veins, starving the heart of blood and causing rapid shock and PEA arrest.',
      'Severe Hypoxia: A squashed lung cannot oxygenate blood properly, dropping SpO₂ quickly.',
      'Combined Chest Bleeding (Haemopneumothorax): Torn chest-wall or lung blood vessels add heavy blood loss on top of trapped air.',
    ],
  },
  {
    id: 'spinal-cord-injury',
    title: 'Spinal Cord Injury',
    phoneticSpelling: 'SPY-nul kord IN-jer-ee',
    category: 'Trauma & Injuries',
    aliases: ['c-spine', 'spinal trauma', 'neurogenic shock', 'spinal shock', 'autonomic dysreflexia', 'paraplegia', 'tetraplegia'],
    overview:
      'Bruising, squeezing, or tearing of the spinal cord inside the backbone—usually from car crashes, high falls, diving, or simple falls in older fragile necks. High neck or upper-back injuries can stop normal breathing and wipe out the nerves that keep blood pressure up.',
    causesAndPathophysiology: [
      'Vertebral Breaks & Shifts: Hard impacts crush or shift spine bones onto the delicate spinal cord.',
      'Swelling & Low Blood Flow: Swelling over the next few hours can make numbness and paralysis spread higher up if blood pressure drops.',
      'Cut Vessel-Control Nerves: Injuries at or above T6 cut off tightening signals to blood vessels while leaving heart-slowing signals active.',
    ],
    symptomsAndBaseline: [
      'Acute Danger Signs: Midline neck/back bone pain, pins and needles, limb weakness or paralysis, lost pain/temperature feeling, or abnormal erection (priapism).',
      'Established Injury Baseline: People living with past T6+ injuries often use wheelchairs, catheters, and run low normal blood pressure (~90/60 mmHg).',
      'Fragile Spine Risks: Conditions like ankylosing spondylitis and rheumatoid arthritis make severe neck breaks much more likely from minor falls.',
    ],
    treatments: [
      'Careful Packaging: Keeping the head and spine in neutral alignment with gentle handling on a scoop/vacuum mattress to a Major Trauma Centre.',
      'Hospital Surgery: Urgent MRI/CT scans, spine surgery to relieve cord pressure/stabilise bone, and keeping blood pressure well supported.',
      'Long-Term Support: Bladder/bowel routines, spasm meds, and specialist spinal unit rehab.',
    ],
    commonMeds: ['Baclofen', 'Gabapentin', 'Morphine sulfate', 'Paracetamol'],
    acuteComplications: [
      'Neurogenic Shock: High neck/upper-back injuries relax blood vessels while slowing the heart—causing low BP WITH a slow pulse and warm dry skin instead of cold clammy shock.',
      'Breathing Paralysis: Very high neck breaks (C3–C5) cut signals to the diaphragm, while lower neck injuries paralyse chest-wall breathing muscles.',
      'Autonomic Dysreflexia: Later after healing, triggers below T6 (most often a blocked catheter or constipation) spark sudden dangerous high-BP spikes with pounding headache.',
    ],
  },
  {
    id: 'pelvic-long-bone-fractures',
    title: 'Pelvic & Long-Bone Fractures',
    phoneticSpelling: 'PEL-vik & long-bohn FRAK-cherz',
    category: 'Trauma & Injuries',
    aliases: ['pelvic fracture', 'open book fracture', 'femur fracture', 'tibia fracture', 'open fracture', 'compartment syndrome'],
    overview:
      'High-force breaks of the pelvis or large limb bones (thigh bone, shin bone, upper arm) that can tear nearby arteries and hide massive internal bleeding. Open fractures—where broken bone tears out through the skin—carry a high risk of deep bone infection.',
    causesAndPathophysiology: [
      'Split Pelvis: Heavy front or side impacts crack the bony pelvic ring and tear deep pelvic blood vessels.',
      'Snapped Thigh/Shin Bones: High-speed forces snap dense bone; jagged bone ends easily tear muscle, nerves, and limb arteries.',
      'Open Wound Contamination: Skin tears let dirt and skin bacteria straight inside broken bone.',
    ],
    symptomsAndBaseline: [
      'Limb Clues: Severe pain, bent/shortened limb, tight tense swelling, weak/missing foot or wrist pulses, cold pale skin, or bleeding wounds over bone.',
      'Pelvis Clues: Pain in hips/groin/lower back, bruising around pelvis, uneven leg lengths, or blood at the urine opening after heavy impacts.',
      'Silent Pelvic Bleeding: Unstable pelvic breaks can look fairly normal on the outside while pouring blood inside.',
    ],
    treatments: [
      'Pre-Hospital Care: Early pelvic binder over the hip joints, traction/box splints, saline-soaked dressing over open fractures, pain relief, and early IV tranexamic acid.',
      'Hospital Fixation: Urgent IV antibiotics, tetanus cover, external frames, or metal rods/plates.',
      'Limb Rescue: Emergency surgery to release tight muscle pressure (fasciotomy) or repair torn limb arteries.',
    ],
    commonMeds: ['Tranexamic acid', 'Morphine sulfate', 'Ketamine', 'Paracetamol'],
    acuteComplications: [
      'Massive Hidden Bleeding: An open pelvic break can lose several litres internally; a closed broken thigh bone can hide 1–1.5 litres of blood.',
      'Tight-Muscle Pressure Trap (Compartment Syndrome): Swelling inside tight leg/arm sleeves cuts off blood flow, causing unbearable pain out of keeping with the injury and pain on stretching toes/fingers.',
      'Fat Embolism: Marrow fat droplets escaping broken long bones can reach the lungs and brain hours later, causing low SpO₂, confusion, and pinpoint chest/neck spots.',
    ],
  },
  {
    id: 'thermal-chemical-burns',
    title: 'Thermal & Chemical Burns',
    phoneticSpelling: 'THUR-mul & KEM-ik-ul bernz',
    category: 'Trauma & Injuries',
    aliases: ['burns', 'scald', 'smoke inhalation', 'chemical burn', 'alkali burn', 'acid burn', 'airway burn'],
    overview:
      'Damage to skin and deeper tissues from flames, hot liquids/steam, hot surfaces, electricity, or strong acids and alkalis. Large burns (>15–20% of body surface in adults) make blood vessels leak fluid all over the body, while enclosed-space smoke or hot air threatens rapid airway swelling.',
    causesAndPathophysiology: [
      'Heat Depth: Shallow burns blister and hurt sharply, whereas deep full-thickness burns destroy nerve endings and look pale, waxy, or leathery.',
      'Chemical Penetration: Alkalis (cement, oven/drain cleaners) soak deep into fat and keep burning until washed away thoroughly.',
      'Whole-Body Burn Shock: Big burns trigger widespread leaky capillaries, pulling water out of the bloodstream into swollen tissues.',
    ],
    symptomsAndBaseline: [
      'Airway Burn Clues: Trapped in a smoky room, black soot around nose/mouth, singed nose hairs, hoarse voice, black phlegm, or noisy breathing (stridor).',
      'Skin Signs: Red painful blisters in partial burns versus dry, white/charred painless skin in deep burns.',
      'Electrical Traps: Small entry/exit skin marks from high-voltage shocks often hide deep muscle damage underneath.',
    ],
    treatments: [
      'Cooling & Cover: 20 minutes of cool running water within 3 hours (keeping the patient warm), loose cling film (never wrapped tight around a limb), and long rinsing for chemicals.',
      'Fluids & Airway: Calculated IV fluids in burns units alongside early airway protection if throat swelling starts.',
      'Pain & Surgery: Strong analgesia, surgical releasing cuts for tight chest/limb burns, and skin grafts.',
    ],
    commonMeds: ['Paracetamol', 'Morphine sulfate', 'Fentanyl', 'Hydroxocobalamin'],
    acuteComplications: [
      'Fast Airway Swelling: Burned upper airways can swell shut completely within hours, turning mild hoarseness into sudden suffocation.',
      'Carbon Monoxide & Cyanide Poisoning: House-fire smoke stops cells using oxygen and causes confusion/unconsciousness even when a standard SpO₂ probe reads 98–100%.',
      'Hypothermia & Tourniquet Ring Effect: Exposed wet burns drop body temperature fast, while ring-shaped full burns around the chest or arms stop breathing or limb blood flow.',
    ],
  },
  {
    id: 'haemorrhagic-shock',
    title: 'Haemorrhagic Shock & Major Trauma',
    phoneticSpelling: 'hem-uh-RAJ-ik shok',
    category: 'Trauma & Injuries',
    aliases: ['massive haemorrhage', 'major trauma', 'internal bleeding', 'hypovolaemic shock', 'lethal triad', 'haemothorax'],
    overview:
      'Life-threatening lack of oxygen reaching vital organs caused by rapid heavy blood loss from external wounds or hidden internal bleeding inside the chest, abdomen, pelvis, or thighs. Ongoing heavy bleeding causes cold body temperature, acid blood, and failed clotting—making bleeding even harder to stop.',
    causesAndPathophysiology: [
      'Empty Tank Shock: Fast blood loss drops heart filling and output, forcing the body to clamp skin vessels tight to protect brain and heart.',
      'Five Bleeding Spots: Major trauma blood hides in five places—"blood on the floor and four more" (chest, belly, pelvis, and thigh bones).',
      'Clot Failure Loop: Cold body temperature, lactic acid build-up, and lost clotting proteins prevent blood forming stable clots.',
    ],
    symptomsAndBaseline: [
      'Early Warning (Compensated): Fast breathing, rising heart rate, anxiety/restlessness, cold clammy skin, and slow CRT—often BEFORE blood pressure drops.',
      'Late Danger (Decompensated): Dropping blood pressure (<90 mmHg systolic or missing wrist pulse), confusion/drowsiness, and pale mottled skin.',
      'Age & Medication Masks: Older adults or patients taking beta-blockers or blood thinners can lose dangerous blood volumes without showing a fast pulse.',
    ],
    treatments: [
      'Stop the Bleed (cABCDE): Firm direct pressure, haemostatic wound packing, tourniquets, pelvic binders, and early IV tranexamic acid (within 3 hours).',
      'Careful Fluids & MTC: Avoiding drowning clots with excessive cold saline while transferring quickly to Major Trauma Centres (with pre-hospital blood products where available).',
      'Hospital Damage Control: Massive blood/clotting transfusions and emergency surgery or vessel plugging to seal the leak.',
    ],
    commonMeds: ['Tranexamic acid', 'Ketamine', 'Fentanyl', 'Morphine sulfate'],
    acuteComplications: [
      'Trauma Lethal Triad: Low body temperature (<35°C), acid blood, and failed clotting feed into one another until blood simply oozes everywhere.',
      'Low-Volume Cardiac Arrest: When too little blood returns to fill the heart, output crashes rapidly into PEA or asystole arrest.',
      'Organ Shutdown: Prolonged lack of blood flow damages kidneys, gut, and heart muscle over the following days.',
    ],
  },
];
