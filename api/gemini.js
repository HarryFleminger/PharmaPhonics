/**
 * Vercel Serverless Function: `POST /api/gemini`
 * - Keeps `GEMINI_API_KEY` strictly on the server (never exposed in the browser bundle).
 * - Requires a valid `Origin` or `Referer` header (`medspeak.co.uk`, `*.vercel.app`, `localhost`);
 *   rejects requests with missing origin/referer headers.
 * - Rejects arbitrary prompts: only accepts structured `{ mode: 'clinical' | 'toxicity', drugName }`
 *   (with `drugName` capped at 120 characters) or `{ mode: 'prescription', base64Data, mimeType }`
 *   and builds the locked UK Paramedic pharmacology prompt on the server.
 * - Enforces an in-memory per-IP rate limit (max 8 requests/min) and daily circuit breaker (150/day).
 * - Hardcodes upstream model to `gemini-2.5-flash` (with `thinkingBudget: 0` and `maxOutputTokens: 1500`).
 */

const GEMINI_UPSTREAM_ENDPOINTS = [
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent',
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent',
];

const MAX_PAYLOAD_BYTES = 2 * 1024 * 1024; // 2 MB
const MAX_OUTPUT_TOKENS = 1500;
const MAX_MULTI_DRUG_OUTPUT_TOKENS = 3584;
const MAX_DRUG_NAME_LENGTH = 120;
const MAX_MEDLIST_TEXT_LENGTH = 4000;
const ONE_MINUTE_MS = 60_000;
const ONE_DAY_MS = 86_400_000;
const MAX_PER_MINUTE_PER_IP = 8;
const MAX_PER_DAY_GLOBAL = 150;

const ipTimestamps = new Map();
let globalDailyTimestamps = [];

function getGeminiApiKey() {
  const key = (process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY || '').trim();
  if (!key || key === 'your_gemini_api_key_here' || key === '...') return '';
  return key;
}

function getClientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim() !== '') {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isOriginAllowed(req) {
  const origin = req.headers?.origin || '';
  const referer = req.headers?.referer || '';
  const host = req.headers?.host || '';

  // Reject direct script/curl requests that provide neither Origin nor Referer
  if (!origin && !referer) return false;

  const isAllowedUrl = (rawUrl) => {
    if (!rawUrl) return false;
    try {
      const parsed = new URL(rawUrl);
      const hostname = parsed.hostname.toLowerCase();
      return (
        hostname === 'localhost' ||
        hostname === '127.0.0.1' ||
        hostname === 'medspeak.co.uk' ||
        hostname === 'www.medspeak.co.uk' ||
        hostname.endsWith('.medspeak.co.uk') ||
        hostname.endsWith('.vercel.app') ||
        hostname.endsWith('.onrender.com') ||
        (host && parsed.host.toLowerCase() === host.toLowerCase())
      );
    } catch {
      return false;
    }
  };

  if (origin && !isAllowedUrl(origin)) return false;
  if (!origin && referer && !isAllowedUrl(referer)) return false;
  return true;
}

function checkRateLimit(ip) {
  const now = Date.now();

  globalDailyTimestamps = globalDailyTimestamps.filter((ts) => now - ts < ONE_DAY_MS);
  if (globalDailyTimestamps.length >= MAX_PER_DAY_GLOBAL) {
    return {
      allowed: false,
      message: `Daily server study limit reached (${MAX_PER_DAY_GLOBAL} live AI lookups/day). All 101 Quick Category medications and cached lookups remain available immediately.`,
    };
  }

  const existing = (ipTimestamps.get(ip) || []).filter((ts) => now - ts < ONE_MINUTE_MS);
  if (existing.length >= MAX_PER_MINUTE_PER_IP) {
    const waitSeconds = Math.max(1, Math.ceil((ONE_MINUTE_MS - (now - existing[0])) / 1000));
    ipTimestamps.set(ip, existing);
    return {
      allowed: false,
      message: `Rate limit reached (${MAX_PER_MINUTE_PER_IP} Gemini requests/minute). Please wait ${waitSeconds}s before making another live request.`,
    };
  }

  existing.push(now);
  ipTimestamps.set(ip, existing);
  globalDailyTimestamps.push(now);
  return { allowed: true };
}

/**
 * Server-locked prompt templates so clients cannot send arbitrary free-form prompts.
 */
function buildClinicalPrompt(drugName) {
  return `You are a UK Paramedic (JRCALC) and BNF pharmacology expert. Provide clinical details for the drug '${drugName}'. Return a flat JSON object using exactly these keys: 'phoneticSpelling' (string: hyphenated UK English phonetic pronunciation covering EVERY word in '${drugName}', including any pharmaceutical salt, ester, or second word such as dipropionate, fumarate, hydrochloride, tartrate, or sodium, with stressed syllables in ALL CAPS and words separated by spaces, e.g. 'bek-lo-MET-a-zone dy-PRO-pee-oh-nate'), 'class' (string), 'indications' (array of brief strings), and 'medicSummary' (string: a plain-English, pre-hospital summary explaining why a patient is typically prescribed this medication and what an ambulance crew needs to be aware of on scene, such as bleeding risks, masked heart rates, or postural hypotension—highly relevant to a paramedic's primary survey and assessment, while strictly avoiding overly dense academic jargon). No markdown, no extra text.`;
}

function buildToxicityPrompt(drugName) {
  return `You are a UK Paramedic and Toxbase/JRCALC expert. Provide pre-hospital overdose information for '${drugName}'. Return ONLY flat JSON with exactly these keys: 'overdoseEffects' (string: plain-English summary of how the overdose presents clinically and vital sign changes) and 'toxicThreshold' (string: known toxic dose limit, e.g., '>75mg/kg' or specific mg amount).`;
}

function buildPrescriptionVisionPrompt() {
  return "You are a UK Paramedic (JRCALC), Toxbase, and BNF pharmacology expert. Examine this image of a prescription, repeat medication list, discharge summary, or medicine packaging. Keep all summary points streamlined, concise, and easy to scan (1 short sentence or phrase per bullet, max 15 words each). Return ONLY a flat JSON object with exactly these 6 keys: 'medications' (array of strings: distinct medication names visible, preserving UK brand names and Co- compound names as written such as 'Trimbow', 'Zapain', 'Co-codamol', 'Symbicort', 'Eliquis', or 'Ramipril', without dose/frequency text), 'brandBreakdowns' (array of objects: for every brand-name or multi-ingredient combination product in 'medications', include { 'brandName': string, 'subtitle': string, 'constituents': array of distinct active generic UK BNF / rINN drug names in that product, e.g. ['Beclometasone dipropionate', 'Formoterol fumarate', 'Glycopyrronium'] }; return [] if all drugs are single generics), 'patientConditions' (array of 2 to 4 brief strings: what medical conditions/PMH the patient likely has based on these meds, naming the relevant drugs in brackets), 'onSceneBullets' (array of 2 to 4 brief strings: key pre-hospital on-scene considerations such as bleeding risk, masked tachycardia, postural hypotension, or hypoglycaemia risk), 'interactionBullets' (array of 2 to 4 brief strings: dangerous drug-drug interactions, duplicate active ingredients across products, or synergistic overdose effects), and 'toxRedFlagBullets' (array of 2 to 4 brief strings: key vital sign or ECG red flags to watch for in a mixed overdose of these drugs). If no medications are visible, return empty arrays for all keys.";
}

function buildMedListTextPrompt(scrubbedText) {
  return `You are a UK Paramedic (JRCALC), Toxbase, and BNF pharmacology expert. Examine the following pasted text from a prescription table, repeat medication list, discharge summary, or clinical letter. Extract all distinct UK medications mentioned, preserving UK brand names and Co- compound names in 'medications' when written as a brand or combination (such as 'Trimbow', 'Zapain', 'Co-codamol', 'Symbicort', 'Fostair', 'Entresto', 'Eliquis', 'Xarelto', 'Ventolin', 'Epilim') without dose/frequency text, and list their constituent generic UK BNF / rINN active ingredients in 'brandBreakdowns'. Keep all summary points streamlined, concise, and easy to scan (1 short sentence or phrase per bullet, max 15 words each). Return ONLY a flat JSON object with exactly these 6 keys: 'medications' (array of strings: distinct medication or brand names found), 'brandBreakdowns' (array of objects: for every brand-name or multi-ingredient combination product in 'medications', include { 'brandName': string, 'subtitle': string, 'constituents': array of distinct active generic UK BNF / rINN drug names in that product, e.g. ['Beclometasone dipropionate', 'Formoterol fumarate', 'Glycopyrronium'] }; return [] if all drugs are single generics), 'patientConditions' (array of 2 to 4 brief strings: what medical conditions/PMH the patient likely has based on these meds, naming the relevant drugs in brackets), 'onSceneBullets' (array of 2 to 4 brief strings: key pre-hospital on-scene considerations such as bleeding risk, masked tachycardia, postural hypotension, or hypoglycaemia risk), 'interactionBullets' (array of 2 to 4 brief strings: dangerous drug-drug interactions, duplicate active ingredients across products, or synergistic overdose effects), and 'toxRedFlagBullets' (array of 2 to 4 brief strings: key vital sign or ECG red flags to watch for in a mixed overdose of these drugs). If no medications are found, return empty arrays for all keys.\n\nPASTED MEDICATION TEXT:\n${scrubbedText}`;
}

function buildAssessmentPrompt(conditionName) {
  return `You are a UK Paramedic (JRCALC / NICE) pre-hospital clinical assessment expert. Create a rapid-reference pocketbook assessment checklist AND clinical reasoning guide for a patient presenting with '${conditionName}'. Use strictly British English spelling (e.g. ischaemia, oedema, dyspnoea, haemorrhage, paediatric, hypoglycaemia) and UK NHS/JRCALC terminology. Keep every bullet ultra-concise, telegraphic, and straight to the point (1 short sentence, no filler). For 'keyQuestions', 'keyAssessments', 'differentials', 'whyQuestions', 'whyAssessments', 'whyRedFlags', and 'whyDifferentials', start each string with a short 1-4 word label followed by a colon (max 34 chars before ':'), e.g. 'Onset: Sudden or gradual? What were they doing?' or 'ACS vs GORD Trap: Inferior MI causes epigastric pain and GTN can ease oesophageal spasm — trust serial ECGs.'. Return ONLY a flat JSON object with exactly these 11 keys: 'title' (string: clean UK clinical title for the condition/presentation), 'category' (string: choose the closest fit from 'Cardiovascular', 'Respiratory', 'Neurological', 'Abdominal, GI & Renal', 'Medical, Endocrine & Sepsis', 'Trauma & MSK', or 'Maternity, Paeds & Mental Health'), 'presentationType' (string: 'symptom' if '${conditionName}' is a broad presenting complaint/symptom like Chest Pain, SOB, Dizziness, or Rash; 'condition' if it is a specific suspected diagnosis or syndrome like PE, Pericarditis, Ectopic Pregnancy, or Meningitis), 'keyQuestions' (array of 5 to 7 concise SOCRATES/SOCATE/ROS history questions in 'Label: question?' format), 'keyAssessments' (array of 4 to 6 concise bedside primary/secondary survey checks in 'Label: check' format), 'differentials' (array of 4 to 6 concise 'Condition: key distinguishing clue' strings — listing main can't-miss and common causes when 'presentationType' is 'symptom', or look-alike clinical mimics to rule out when 'presentationType' is 'condition'), 'redFlags' (array of 4 to 5 blunt time-critical red flag signs/symptoms), 'whyQuestions' (array matching 'keyQuestions' 1-for-1 in order and count, using the same 'Label:' prefix and explaining WHY each question narrows pathology or risk), 'whyAssessments' (array matching 'keyAssessments' 1-for-1 in order and count, using the same 'Label:' prefix and explaining what abnormal bedside findings reveal pathophysiologically), 'whyRedFlags' (array matching 'redFlags' 1-for-1 in order and count, in 'Short Flag Label: physiological reason it threatens life/limb or needs pre-alert' format), and 'whyDifferentials' (array of 4 to 6 'Trap / Comparison: clinical pearl on how to tell look-alikes apart or avoid diagnostic anchoring' strings). No markdown, no extra text.`;
}

function buildConditionPrompt(conditionName) {
  return `You are a UK Paramedic (JRCALC / NICE / BNF) and NHS clinical educator. Create a rapid en-route pre-hospital refresher for the medical condition '${conditionName}'. You MUST use strictly British English spelling (e.g. neurone, haematology, oedema, ischaemia, dyspnoea, diarrhoea, anaemia, coeliac, phaeochromocytoma, haemophilia, paediatric, tumour, stabilise) and strictly UK NHS/BNF nomenclature (e.g. 'Motor Neurone Disease (MND)' not 'ALS'; Paracetamol, Salbutamol, Adrenaline, Furosemide, Co-careldopa; 999, A&E, GP, ReSPECT, NHS Steroid Emergency Card). Write in purely descriptive, objective third-person clinical language: NEVER include instructions, directives, or imperatives telling a clinician what to do, give, check, or avoid (clinical actions belong in Assessments, not Conditions). Keep bullet points concise and scannable with a short 1-3 word prefix before a colon (max 24 chars before ':'). Return ONLY a flat JSON object with exactly these 9 keys: 'title' (string: official UK NHS condition title), 'phoneticSpelling' (string: hyphenated UK English pronunciation of the main condition name without bracketed acronyms, stressed syllables in ALL CAPS, words separated by spaces), 'category' (string: closest fit from 'Neurological', 'Cardiovascular', 'Respiratory', 'Endocrine & Metabolic', 'Autoimmune & Haematology', 'GI, Hepatic & Renal', or 'Trauma & Injuries'), 'overview' (string: crisp 2-3 sentence plain-English 'What It Is' summary), 'causesAndPathophysiology' (array of 3 to 5 concise 'Label: explanation' strings), 'symptomsAndBaseline' (array of 4 to 5 concise 'Label: explanation' strings covering presentation and typical patient baseline/devices), 'treatments' (array of 3 to 4 concise 'Label: explanation' strings covering NHS management), 'commonMeds' (array of 0 to 5 clean single UK BNF generic drug names without doses, e.g. ['Riluzole', 'Baclofen']), and 'acuteComplications' (array of 3 to 5 concise 'Label: explanation' strings purely describing the acute medical complications, flares, or physiological decompensations associated with this condition that commonly lead to emergency presentations). No markdown, no extra text.`;
}

function buildBrandPrompt(queryName) {
  return `You are a UK BNF and NHS prescribing expert. Interpret '${queryName}' (which may be a real brand name, an unlisted generic drug, a spelling mistake, a phonetic guess, slang/colloquial text, or rough input) and match it to the closest real UK BNF generic medication or actual licensed UK brand-name/combination product (also recognising major household US/international brands visitors carry, e.g. Tylenol, Advil, Synthroid). CRITICAL RULE: NEVER invent a brand name and NEVER echo '${queryName}' into 'productName' unless '${queryName}' itself is a real, verifiable licensed pharmaceutical brand name! If '${queryName}' is nonsense, a guess, an unrecognised word (such as 'Findop'), a colloquial description (such as 'water tablet'), or closest to a single generic drug, you MUST set 'isBrandOrCombination' to false and set both 'productName' and 'constituents' to the single closest real UK BNF generic drug name (e.g. 'Finasteride', 'Ropinirole', 'Bisoprolol fumarate', 'Furosemide'). Set 'isBrandOrCombination' to true ONLY when the closest match is a genuine, officially marketed brand/trade name or multi-ingredient Co-/combination medicine (e.g. 'Trimbow', 'Symbicort', 'Zapain', 'Madopar', 'Co-codamol', 'Tylenol'), and set 'productName' to that exact real official brand name (correcting any spelling mistake, e.g. 'Trimbo' -> 'Trimbow'). Return ONLY a flat JSON object with exactly these 4 keys: 'isBrandOrCombination' (boolean), 'productName' (string: real official UK brand name if true, or closest real UK BNF generic drug name if false — NEVER a made-up name), 'subtitle' (string: brief 2 to 5 word UK formulation/class description if 'isBrandOrCombination' is true, otherwise empty string), and 'constituents' (array of 1 to 5 strings: distinct active generic UK BNF / rINN drug names, e.g. ['Finasteride'] or ['Beclometasone dipropionate', 'Formoterol fumarate', 'Glycopyrronium']). No markdown, no extra text.`;
}

/**
 * Validates the incoming structured request body and returns the locked Gemini `contents` array.
 */
function buildLockedContentsFromBody(body) {
  if (!body || typeof body !== 'object') {
    throw new Error('Invalid JSON request payload.');
  }

  const mode = body.mode;

  if (mode === 'clinical' || mode === 'toxicity' || mode === 'brand') {
    const rawDrugName = typeof body.drugName === 'string' ? body.drugName.trim() : '';
    if (!rawDrugName) {
      throw new Error('Missing required `drugName` string.');
    }
    if (rawDrugName.length > MAX_DRUG_NAME_LENGTH) {
      throw new Error(`drugName exceeds maximum length of ${MAX_DRUG_NAME_LENGTH} characters.`);
    }
    // Strip control characters or quotes that could attempt prompt injection
    const sanitizedDrugName = rawDrugName.replace(/[\r\n"'`\\]/g, ' ').trim();
    const prompt =
      mode === 'clinical'
        ? buildClinicalPrompt(sanitizedDrugName)
        : mode === 'toxicity'
        ? buildToxicityPrompt(sanitizedDrugName)
        : buildBrandPrompt(sanitizedDrugName);

    return [{ parts: [{ text: prompt }] }];
  }

  if (mode === 'prescription') {
    const base64Data = typeof body.base64Data === 'string' ? body.base64Data.trim() : '';
    const mimeType = typeof body.mimeType === 'string' ? body.mimeType.trim() : '';

    if (!base64Data || !mimeType.startsWith('image/')) {
      throw new Error('Missing valid `base64Data` or `image/*` `mimeType` for prescription scan.');
    }

    return [
      {
        parts: [
          { text: buildPrescriptionVisionPrompt() },
          {
            inlineData: {
              mimeType,
              data: base64Data,
            },
          },
        ],
      },
    ];
  }

  if (mode === 'medlist') {
    const rawText = typeof body.text === 'string' ? body.text.trim() : '';
    if (!rawText) {
      throw new Error('Missing required `text` string for medication list extraction.');
    }
    const cappedText = rawText.slice(0, MAX_MEDLIST_TEXT_LENGTH);
    return [{ parts: [{ text: buildMedListTextPrompt(cappedText) }] }];
  }

  if (mode === 'assessment') {
    const rawCondition = typeof body.condition === 'string' ? body.condition.trim() : '';
    if (!rawCondition) {
      throw new Error('Missing required `condition` string.');
    }
    if (rawCondition.length > MAX_DRUG_NAME_LENGTH) {
      throw new Error(`condition exceeds maximum length of ${MAX_DRUG_NAME_LENGTH} characters.`);
    }
    const sanitizedCondition = rawCondition.replace(/[\r\n"'`\\]/g, ' ').trim();
    return [{ parts: [{ text: buildAssessmentPrompt(sanitizedCondition) }] }];
  }

  if (mode === 'condition') {
    const rawCondition = typeof body.condition === 'string' ? body.condition.trim() : '';
    if (!rawCondition) {
      throw new Error('Missing required `condition` string.');
    }
    if (rawCondition.length > MAX_DRUG_NAME_LENGTH) {
      throw new Error(`condition exceeds maximum length of ${MAX_DRUG_NAME_LENGTH} characters.`);
    }
    const sanitizedCondition = rawCondition.replace(/[\r\n"'`\\]/g, ' ').trim();
    return [{ parts: [{ text: buildConditionPrompt(sanitizedCondition) }] }];
  }

  throw new Error(
    "Invalid `mode`. Expected 'clinical', 'toxicity', 'brand', 'prescription', 'medlist', 'assessment', or 'condition'."
  );
}

async function parseJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    const serialized = JSON.stringify(req.body);
    if (serialized.length > MAX_PAYLOAD_BYTES) {
      const err = new Error('Request payload exceeds 2 MB limit.');
      err.statusCode = 413;
      throw err;
    }
    return req.body;
  }

  if (typeof req.body === 'string') {
    if (req.body.length > MAX_PAYLOAD_BYTES) {
      const err = new Error('Request payload exceeds 2 MB limit.');
      err.statusCode = 413;
      throw err;
    }
    return JSON.parse(req.body);
  }

  return new Promise((resolve, reject) => {
    const chunks = [];
    let totalBytes = 0;

    req.on('data', (chunk) => {
      totalBytes += chunk.length;
      if (totalBytes > MAX_PAYLOAD_BYTES) {
        const err = new Error('Request payload exceeds 2 MB limit.');
        err.statusCode = 413;
        reject(err);
        req.destroy?.();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON request body.'));
      }
    });

    req.on('error', reject);
  });
}

function sendJson(res, status, data) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(status).json(data);
  }
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(data));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method Not Allowed. Use POST.' });
  }

  if (!isOriginAllowed(req)) {
    return sendJson(res, 403, { error: 'Forbidden origin.' });
  }

  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    return sendJson(res, 500, {
      error:
        'Server GEMINI_API_KEY is not configured. Please add GEMINI_API_KEY in your Vercel Environment Variables.',
    });
  }

  const ip = getClientIp(req);
  const rateCheck = checkRateLimit(ip);
  if (!rateCheck.allowed) {
    return sendJson(res, 429, { error: rateCheck.message });
  }

  let body;
  try {
    body = await parseJsonBody(req);
  } catch (err) {
    const status = err?.statusCode === 413 ? 413 : 400;
    return sendJson(res, status, {
      error: err instanceof Error ? err.message : 'Invalid request body.',
    });
  }

  let contents;
  try {
    contents = buildLockedContentsFromBody(body);
  } catch (err) {
    return sendJson(res, 400, {
      error: err instanceof Error ? err.message : 'Invalid request parameters.',
    });
  }

  try {
    let lastStatus = 502;
    let lastJson = { error: 'Upstream Gemini request failed.' };
    const isMultiDrugMode =
      body.mode === 'medlist' ||
      body.mode === 'prescription' ||
      body.mode === 'condition' ||
      body.mode === 'assessment';
    const maxOutputTokens = isMultiDrugMode
      ? MAX_MULTI_DRUG_OUTPUT_TOKENS
      : MAX_OUTPUT_TOKENS;

    for (const endpoint of GEMINI_UPSTREAM_ENDPOINTS) {
      const generationConfig = {
        responseMimeType: 'application/json',
        maxOutputTokens,
        thinkingConfig: { thinkingBudget: 0 },
      };

      const upstreamPayload = JSON.stringify({
        contents,
        generationConfig,
      });

      const upstreamRes = await fetch(`${endpoint}?key=${encodeURIComponent(apiKey)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: upstreamPayload,
      });

      lastStatus = upstreamRes.status;
      const text = await upstreamRes.text();
      try {
        lastJson = JSON.parse(text);
      } catch {
        lastJson = { error: text || upstreamRes.statusText };
      }

      if (upstreamRes.ok) {
        break;
      }
    }

    return sendJson(res, lastStatus, lastJson);
  } catch (err) {
    return sendJson(res, 502, {
      error: err instanceof Error ? err.message : 'Failed to reach Google Gemini API.',
    });
  }
}
