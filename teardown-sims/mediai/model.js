// Pure state & educational data for MediAI 3D Teardown.
// Fictional educational lab values only — not real patient data and not live model inference.

export const STAGES = [
  {
    id: 'input',
    label: '01 · Lab Input',
    color: '#c5a059',
    note: 'Structured fictional lab report (Hemoglobin, Fasting Glucose, WBC) with reference-range flags.',
  },
  {
    id: 'safety',
    label: '02 · Safety Gate',
    color: '#e05368',
    note: 'Deterministic pre-LLM gate: input scanning, safety checks, red-flag detection & Tele-MANAS / emergency routing.',
  },
  {
    id: 'model',
    label: '03 · MedGemma 2 E4B',
    color: '#22d3ee',
    note: 'Layered CPU inference chamber via LiteRT-LM with KV-cache continuation & dynamic token budgeting.',
  },
  {
    id: 'stream',
    label: '04 · Multilingual SSE',
    color: '#34d399',
    note: 'Three synchronized SSE output channels (English, Hindi, Hinglish) streamed to the client.',
  },
];

export const SAMPLE_LABS = [
  { param: 'Hemoglobin', value: '10.4 g/dL', range: '12.0 – 15.5', flag: 'LOW', normPos: 0.18, statusColor: '#f59e0b' },
  { param: 'Fasting Glucose', value: '138 mg/dL', range: '70 – 99', flag: 'HIGH', normPos: 0.86, statusColor: '#e05368' },
  { param: 'WBC Count', value: '7.2 ×10³/µL', range: '4.0 – 11.0', flag: 'NORMAL', normPos: 0.50, statusColor: '#34d399' },
];

export const MULTILINGUAL_EXAMPLES = {
  en: {
    label: 'English',
    channelTitle: 'ENGLISH',
    preview3d: 'Hb 10.4 (low), Glucose 138 (high), WBC normal. Consult clinician.',
    summary: 'Fictional Example: Hemoglobin (10.4 g/dL) is below the reference range and Fasting Glucose (138 mg/dL) is above range; WBC is within range. Discuss these results with a qualified clinician.',
  },
  hi: {
    label: 'Hindi',
    channelTitle: 'HINDI',
    preview3d: 'हीमोग्लोबिन कम (10.4), ग्लूकोज़ अधिक (138), WBC सामान्य।',
    summary: 'काल्पनिक उदाहरण: हीमोग्लोबिन (10.4 g/dL) सामान्य सीमा से कम है और फास्टिंग ग्लूकोज़ (138 mg/dL) सीमा से अधिक है; WBC सामान्य है। कृपया डॉक्टर से परामर्श लें।',
  },
  hinglish: {
    label: 'Hinglish',
    channelTitle: 'HINGLISH',
    preview3d: 'Hb 10.4 kam hai, Glucose 138 zyada hai, WBC normal hai.',
    summary: 'Fictional Example: Hemoglobin (10.4 g/dL) normal range se kam hai aur Fasting Glucose (138 mg/dL) range se zyada hai; WBC normal hai. Doctor se consult karein.',
  },
};
