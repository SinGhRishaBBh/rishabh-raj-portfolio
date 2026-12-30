export interface ExplainerStage {
  number: number;
  shortLabel: string;
  title: string;
  simpleSummary: string;
  technicalDetail: string;
  kind: "illustrative" | "verified";
  badge: string;
}

export interface VerifiedMetric {
  label: string;
  value: string;
  detail: string;
}

export interface ScatterSamplePoint {
  id: string;
  label: string;
  evo2Rank: number;
  alphaRank: number;
  status: "concordant" | "conflict";
  note: string;
}

export interface LabRow {
  parameter: string;
  value: string;
  referenceRange: string;
  status: string;
}

export interface MultilingualExample {
  key: "en" | "hi" | "hinglish";
  label: string;
  findings: string;
  interpretations: string;
  context: string;
  followUp: string;
}

export interface GraphNodeInfo {
  id: string;
  label: string;
  category: string;
  connections: { target: string; relation: string }[];
}

export interface AqiPoint {
  step: string;
  time: string;
  aqi: number;
  note: string;
}

export interface ProjectExplainerData {
  id: string;
  title: string;
  teardownSrc: string;
  teardownTitle: string;
  disclaimer: string;
  stages: ExplainerStage[];
  workflowSteps: { label: string; detail: string }[];
  verifiedMetrics: VerifiedMetric[];
  scatterSample?: ScatterSamplePoint[];
  sampleLabs?: LabRow[];
  multilingualExamples?: MultilingualExample[];
  graphSample?: GraphNodeInfo[];
  aqiSample?: AqiPoint[];
}

export const evo2ScatterSample: ScatterSamplePoint[] = [
  {
    id: "v1",
    label: "Sample Variant A",
    evo2Rank: 0.91,
    alphaRank: 0.88,
    status: "concordant",
    note: "Both models rank this illustrative variant high-impact (concordant).",
  },
  {
    id: "v2",
    label: "Sample Variant B",
    evo2Rank: 0.78,
    alphaRank: 0.74,
    status: "concordant",
    note: "Strong rank agreement between sequence likelihood and regulatory track.",
  },
  {
    id: "v3",
    label: "Sample Variant C",
    evo2Rank: 0.84,
    alphaRank: 0.24,
    status: "conflict",
    note: "Discordant example: sequence-likelihood shift without strong regulatory track shift.",
  },
  {
    id: "v4",
    label: "Sample Variant D",
    evo2Rank: 0.28,
    alphaRank: 0.81,
    status: "conflict",
    note: "Discordant example: regulatory motif impact missed by local sequence likelihood.",
  },
  {
    id: "v5",
    label: "Sample Variant E",
    evo2Rank: 0.19,
    alphaRank: 0.21,
    status: "concordant",
    note: "Both models rank this illustrative variant low-impact (benign-like).",
  },
  {
    id: "v6",
    label: "Sample Variant F",
    evo2Rank: 0.45,
    alphaRank: 0.49,
    status: "concordant",
    note: "Moderate rank alignment in the middle of the distribution.",
  },
];

export const projectExplainers: Record<string, ProjectExplainerData> = {
  evo2: {
    id: "evo2",
    title: "Evo2 + AlphaGenome Benchmarking Pipeline",
    teardownSrc: "/teardowns/evo2.html",
    teardownTitle: "Evo2 and AlphaGenome 3D DNA Variant Cutaway and Dual-Model Scoring Chamber",
    disclaimer:
      "Illustrative 3D & walkthrough · Not live Evo2/AlphaGenome inference",
    stages: [
      {
        number: 1,
        shortLabel: "DNA VARIANTS",
        title: "Understanding DNA Variants",
        simpleSummary:
          "DNA is a four-letter instruction manual (A, T, G, C). A genetic variant happens when one letter at a specific position differs from the standard reference sequence.",
        technicalDetail:
          "Each nucleotide position carries a Reference (Ref) allele and a complementary base (A–T, G–C). An Alternate (Alt) allele represents a single-nucleotide substitution at that coordinate. Cancer genomics datasets like ClinVar and COSMIC annotate whether such substitutions in genes like BRCA1 or TP53 are pathogenic or benign.",
        kind: "illustrative",
        badge: "Illustrative Sequence",
      },
      {
        number: 2,
        shortLabel: "EVO2 MODEL",
        title: "Understanding Evo2",
        simpleSummary:
          "Evo2 is a foundation model trained on DNA sequences across biology. It estimates how 'natural' or probable a DNA sequence looks compared to its mutated version.",
        technicalDetail:
          "Evo2 processes DNA autoregressively and computes sequence log-likelihoods. Comparing alternate vs. reference alleles yields ΔLL = log P(alt) − log P(ref). Negative ΔLL means the alternate sequence has lower model likelihood (potential functional disruption), whereas near-zero or positive ΔLL suggests the substitution fits learned evolutionary constraints.",
        kind: "illustrative",
        badge: "Conceptual Scoring",
      },
      {
        number: 3,
        shortLabel: "ALPHAGENOME",
        title: "Understanding AlphaGenome",
        simpleSummary:
          "While Evo2 scores raw DNA sequence likelihood, AlphaGenome predicts how a variant changes biological regulation — such as gene expression and DNA accessibility.",
        technicalDetail:
          "AlphaGenome provides multi-modal regulatory track predictions (gene expression, chromatin accessibility, transcription factor binding). In benchmarking, its functional outputs complement Evo2's sequence-likelihood scores, revealing where sequence-level and regulatory-level predictions agree or diverge.",
        kind: "illustrative",
        badge: "Complementary Model",
      },
      {
        number: 4,
        shortLabel: "COMPARISON",
        title: "Benchmarking & Spearman Correlation",
        simpleSummary:
          "Benchmarking compares two models on the same variants to see if they rank variants in a similar order — and where they disagree.",
        technicalDetail:
          "Spearman rank correlation (ρ) measures monotonic rank alignment between Evo2 and AlphaGenome outputs without assuming a linear scale. High rank correlation does not automatically mean point-by-point agreement: two models can share general ordering while still disagreeing on specific biologically complex variants.",
        kind: "illustrative",
        badge: "Illustrative Sample Plot",
      },
      {
        number: 5,
        shortLabel: "RESULTS",
        title: "Actual Research Workflow",
        simpleSummary:
          "In the real CSIR–IGIB pipeline, curated ClinVar and COSMIC cancer variants were processed through Evo2 and AlphaGenome on GPU/HPC clusters and compared statistically.",
        technicalDetail:
          "Verified pipeline: ClinVar & COSMIC variant datasets → Variant processing → Evo2 7B inference (Singularity containers + SLURM on GPU/HPC) → AlphaGenome analysis → Spearman correlation benchmarking, plus a LightGBM classifier trained on Evo2 embedding-difference vectors.",
        kind: "verified",
        badge: "Verified Workflow",
      },
      {
        number: 6,
        shortLabel: "ARCHITECTURE",
        title: "Verified Research Results",
        simpleSummary:
          "The pipeline benchmarked ~8,400 overlapping ClinVar–COSMIC variants, trained a LightGBM classifier on ~25,000 ClinVar variants, and verified HPC reproducibility across 720 variants.",
        technicalDetail:
          "Verified outcomes from institutional work at CSIR–IGIB: (1) ~8,400 ClinVar–COSMIC intersecting variants evaluated with Spearman correlation; (2) LightGBM classifier on Evo2 embedding-difference vectors across ~25,000 ClinVar variants vs. log-likelihood baseline; (3) Evo2 7B Singularity/SLURM reproducibility validated at Pearson r > 0.998 across 720 variants.",
        kind: "verified",
        badge: "Verified Results",
      },
    ],
    workflowSteps: [
      { label: "Variant Dataset", detail: "ClinVar & COSMIC (~8,400 intersecting; ~25,000 ClinVar)" },
      { label: "Variant Processing", detail: "Ref / Alt sequence extraction (BRCA1, TP53 & cancer loci)" },
      { label: "Evo2 Analysis", detail: "Evo2 7B via Singularity & SLURM GPU/HPC" },
      { label: "AlphaGenome Analysis", detail: "Multi-modal regulatory track outputs" },
      { label: "Score Comparison", detail: "Spearman correlation benchmarking" },
      { label: "Pathogenicity Classifier", detail: "LightGBM on Evo2 embedding-difference vectors" },
    ],
    verifiedMetrics: [
      {
        label: "ClinVar–COSMIC Intersection",
        value: "~8,400",
        detail: "Cancer-associated variants benchmarked with Spearman correlation",
      },
      {
        label: "ClinVar LightGBM Set",
        value: "~25,000",
        detail: "Variants used for Evo2 embedding-difference classifier vs. log-likelihood baseline",
      },
      {
        label: "GPU/HPC Reproducibility",
        value: "r > 0.998",
        detail: "Pearson correlation across 720 variants (Evo2 7B, Singularity + SLURM)",
      },
    ],
    scatterSample: evo2ScatterSample,
  },
  mediai: {
    id: "mediai",
    title: "MediAI — Multilingual Clinical Lab Explainer",
    teardownSrc: "/teardowns/mediai.html",
    teardownTitle: "MediAI 3D Pipeline Cutaway: Input, Safety Gate, MedGemma 2 E4B, and Multilingual SSE",
    disclaimer:
      "Educational demo · Fictional labs · Not clinically validated",
    stages: [
      {
        number: 1,
        shortLabel: "PROBLEM",
        title: "Input & Reference Ranges",
        simpleSummary:
          "A laboratory report lists measured biomarkers alongside healthy reference ranges. Structuring these values makes it clear which readings are inside or outside typical bounds.",
        technicalDetail:
          "Each lab row pairs a parameter name, numeric value, unit, and reference interval. MediAI structures incoming report data before running deterministic pre-LLM safety checks (emergency escalation, Tele-MANAS routing, dosing restrictions) and preparing the prompt.",
        kind: "illustrative",
        badge: "Fictional Sample Data",
      },
      {
        number: 2,
        shortLabel: "INPUT DATA",
        title: "Model Processing",
        simpleSummary:
          "The prepared input passes through a medical language model (Google MedGemma 2 E4B), which reads the structured prompt and generates an explanation word by word (tokens).",
        technicalDetail:
          "Pipeline: Laboratory input → Input preparation & deterministic pre-LLM safety checks → MedGemma 2 E4B inference (via LiteRT-LM on CPU with dynamic token budgeting and KV-cache continuation) → Output generation. Prompt structure enforces section boundaries and safety disclaimers.",
        kind: "illustrative",
        badge: "Conceptual Pipeline",
      },
      {
        number: 3,
        shortLabel: "MULTILINGUAL",
        title: "Multilingual Explanation",
        simpleSummary:
          "Patients often prefer health explanations in their everyday language. Select English, Hindi, or Hinglish below to compare how the same fictional report is explained.",
        technicalDetail:
          "The pre-written examples below illustrate multilingual formatting across English, Hindi, and Hinglish. This static portfolio walkthrough is not connected to a live MedGemma backend.",
        kind: "illustrative",
        badge: "Illustrative — Not Live Inference",
      },
      {
        number: 4,
        shortLabel: "OUTPUT",
        title: "Structured Output",
        simpleSummary:
          "Instead of a wall of text, explanations are organized into four clear sections: Findings, Possible Interpretations, Context, and Suggested Follow-up.",
        technicalDetail:
          "Structuring output separates objective observations (Findings) from educational background (Possible Interpretations & Context) and next-step guidance (Suggested Follow-up). Educational demonstration only — not a medical diagnosis and not clinically validated.",
        kind: "illustrative",
        badge: "Not a Medical Diagnosis",
      },
      {
        number: 5,
        shortLabel: "IMPLEMENTATION",
        title: "Actual Implementation",
        simpleSummary:
          "MediAI pairs a Python/Gradio backend on Hugging Face Spaces running MedGemma 2 E4B on CPU with a React Native Expo TypeScript mobile client streaming responses over REST and SSE.",
        technicalDetail:
          "Verified stack: Google MedGemma 2 E4B + LiteRT-LM, Python + Gradio hosted on Hugging Face Spaces, React Native Expo + TypeScript frontend communicating via REST API and Server-Sent Events (SSE), CPU inference with dynamic token budgeting and KV-cache continuation, and deterministic pre-LLM safety checks.",
        kind: "verified",
        badge: "Verified Architecture",
      },
      {
        number: 6,
        shortLabel: "VERIFICATION",
        title: "Performance & Safety Verification",
        simpleSummary:
          "Documented engineering work focuses on CPU-feasible inference (dynamic token budgeting and KV-cache continuation) and verified safety parity between Python and TypeScript.",
        technicalDetail:
          "Verified facts from project documentation: 15/15 Python–TypeScript parity tests passing for deterministic pre-LLM safety checks (emergency escalation, Tele-MANAS routing, dosing restrictions); CPU inference using dynamic token budgeting and KV-cache continuation. No clinical validation has been performed.",
        kind: "verified",
        badge: "Verified Facts",
      },
    ],
    workflowSteps: [
      { label: "React Native Expo", detail: "TypeScript mobile client sends lab input via REST" },
      { label: "Pre-LLM Safety Gate", detail: "Deterministic escalation, Tele-MANAS & dosing checks" },
      { label: "Prompt Preparation", detail: "Structured multilingual & section-guided prompt" },
      { label: "MedGemma 2 E4B", detail: "CPU inference via LiteRT-LM + KV-cache continuation" },
      { label: "Gradio / HF Spaces", detail: "Python backend streams tokens via Server-Sent Events" },
      { label: "Structured Output", detail: "Findings, Interpretations, Context & Follow-up" },
    ],
    verifiedMetrics: [
      {
        label: "Safety Parity Tests",
        value: "15 / 15",
        detail: "Python–TypeScript parity tests for deterministic pre-LLM safety checks",
      },
      {
        label: "Inference Runtime",
        value: "CPU + KV-Cache",
        detail: "Google MedGemma 2 E4B via LiteRT-LM with dynamic token budgeting",
      },
      {
        label: "Clinical Status",
        value: "Informational",
        detail: "Not clinically validated; educational & informational tool only",
      },
    ],
    sampleLabs: [
      { parameter: "Hemoglobin", value: "10.4 g/dL", referenceRange: "12.0 – 15.5 g/dL", status: "Below Reference" },
      { parameter: "Fasting Glucose", value: "138 mg/dL", referenceRange: "70 – 99 mg/dL", status: "Above Reference" },
      { parameter: "WBC Count", value: "7.2 × 10³/µL", referenceRange: "4.0 – 11.0 × 10³/µL", status: "Within Range" },
    ],
    multilingualExamples: [
      {
        key: "en",
        label: "English",
        findings: "Hemoglobin (10.4 g/dL) is below the typical reference range; Fasting Glucose (138 mg/dL) is above range; WBC count is within range.",
        interpretations: "Lower hemoglobin can be associated with iron deficiency or nutritional factors; elevated fasting glucose may warrant glycemic evaluation.",
        context: "Fictional educational example. Lab values are interpreted alongside symptoms, history, and repeat testing.",
        followUp: "Share these results with a qualified physician for proper clinical evaluation. Not a medical diagnosis.",
      },
      {
        key: "hi",
        label: "Hindi",
        findings: "हीमोग्लोबिन (10.4 g/dL) सामान्य सीमा से कम है; फास्टिंग ग्लूकोज़ (138 mg/dL) सामान्य से अधिक है; WBC सामान्य सीमा में है।",
        interpretations: "कम हीमोग्लोबिन आयरन की कमी या पोषण से जुड़ा हो सकता है; बढ़ा हुआ ग्लूकोज़ शुगर की जांच की ओर संकेत कर सकता है।",
        context: "यह एक काल्पनिक शैक्षिक उदाहरण है। सही व्याख्या के लिए लक्षणों और मेडिकल इतिहास को देखना आवश्यक है।",
        followUp: "कृपया सटीक सलाह के लिए योग्य डॉक्टर से परामर्श लें। यह चिकित्सीय निदान नहीं है।",
      },
      {
        key: "hinglish",
        label: "Hinglish",
        findings: "Hemoglobin (10.4 g/dL) normal range se kam hai; Fasting Glucose (138 mg/dL) range se zyada hai; WBC count normal hai.",
        interpretations: "Kam hemoglobin iron deficiency ya diet se judaa ho sakta hai; high fasting glucose ke liye blood sugar evaluation zaroori ho sakta hai.",
        context: "Yeh ek fictional educational example hai. Lab values ko symptoms aur medical history ke saath dekha jata hai.",
        followUp: "Proper medical advice ke liye qualified doctor se consult karein. Yeh medical diagnosis nahi hai.",
      },
    ],
  },
  "graph-memory": {
    id: "graph-memory",
    title: "Graph Memory — Graph-Based AI Memory (Experimental)",
    teardownSrc: "/teardowns/graph-memory.html",
    teardownTitle: "Graph Memory 3D Living Knowledge Graph (Illustrative)",
    disclaimer:
      "Experimental prototype · Illustrative graph · Not live KuzuDB",
    stages: [
      {
        number: 1,
        shortLabel: "OVERVIEW",
        title: "What Is AI Memory?",
        simpleSummary:
          "Most AI chats forget everything once the window closes. Like keeping a well-indexed notebook instead of loose sticky notes, AI memory organizes facts so context can persist across sessions.",
        technicalDetail:
          "Unstructured text (raw chat logs) requires re-reading long histories and loses explicit links between entities. Structured knowledge represents facts as connected entities and relationships, making context easier to organize and retrieve. Graph Memory explores this pattern as an experimental Python prototype.",
        kind: "illustrative",
        badge: "Conceptual Overview",
      },
      {
        number: 2,
        shortLabel: "NODES & EDGES",
        title: "Nodes and Edges",
        simpleSummary:
          "A knowledge graph works like a mind map: 'Nodes' are the things (people, tools, projects), and 'Edges' are the labeled arrows explaining how they connect.",
        technicalDetail:
          "In a graph, a node stores an entity (e.g., Rishabh, Graph Memory, KuzuDB) and a directed edge encodes a typed relationship (e.g., works_on, uses). Multiple edges weave individual facts into a connected network. The examples below are illustrative only, not stored production records.",
        kind: "illustrative",
        badge: "Illustrative Graph",
      },
      {
        number: 3,
        shortLabel: "EXTRACTION",
        title: "From Information to a Graph",
        simpleSummary:
          "To turn a plain sentence into a graph, you identify the key subjects (entities) and the action or link between them (relationship). Think of underlining nouns and verbs in a paragraph.",
        technicalDetail:
          "Conceptual flow: Information → Entity → Relationship → Knowledge Graph. This diagram illustrates how unstructured facts can be modeled as graph triples; it is a conceptual explanatory model rather than a claim of a finished production extraction pipeline.",
        kind: "illustrative",
        badge: "Conceptual Flow",
      },
      {
        number: 4,
        shortLabel: "KUZUDB",
        title: "KuzuDB",
        simpleSummary:
          "KuzuDB is an embedded graph database — like a filing cabinet built specifically for connected relationships rather than isolated spreadsheets.",
        technicalDetail:
          "Unlike row-and-column tables that rely on heavy joins for multi-hop links, graph databases like KuzuDB store nodes and relationship edges natively. In Graph Memory, KuzuDB is used in Python to represent connected entities and context. This walkthrough does not execute live KuzuDB queries.",
        kind: "illustrative",
        badge: "Conceptual DB View",
      },
      {
        number: 5,
        shortLabel: "RETRIEVAL",
        title: "Graph Retrieval and Exploration",
        simpleSummary:
          "When you look up one topic in a graph, you can immediately see everything directly connected to it — like clicking one person on a team chart to see their projects and tools.",
        technicalDetail:
          "Selecting an entity lets you inspect its 1-hop neighborhood (directly connected nodes and edge types) to gather relevant context. The interactive explorer below simulates this neighborhood traversal on illustrative entities; Graph Memory itself remains experimental and under development.",
        kind: "illustrative",
        badge: "Illustrative Traversal",
      },
      {
        number: 6,
        shortLabel: "ARCHITECTURE",
        title: "AI Integration (LiquidAI LFM2-1.2B)",
        simpleSummary:
          "Graph Memory explores pairing KuzuDB with LiquidAI LFM2-1.2B, a compact language model that can run locally, to connect stored graph context with AI interactions.",
        technicalDetail:
          "Verified project scope: implemented in Python using KuzuDB for graph-based storage/retrieval and exploring local LiquidAI LFM2-1.2B integration. The language model does not independently manage the database, and the system is experimental / in development with no published benchmark metrics.",
        kind: "verified",
        badge: "Experimental Scope",
      },
    ],
    workflowSteps: [
      { label: "Python Core", detail: "Coordinates prototype logic (in development)" },
      { label: "KuzuDB", detail: "Embedded graph storage for entities & relationships" },
      { label: "LiquidAI LFM2-1.2B", detail: "Local language model integration being explored" },
    ],
    verifiedMetrics: [
      {
        label: "Project Status",
        value: "Experimental",
        detail: "Under active development; not production-ready",
      },
      {
        label: "Graph Engine",
        value: "KuzuDB",
        detail: "Embedded graph database in Python for entities, relationships & context",
      },
      {
        label: "Local Model",
        value: "LFM2-1.2B",
        detail: "Exploring local LiquidAI LFM2-1.2B integration (no fabricated benchmarks)",
      },
    ],
    graphSample: [
      {
        id: "rishabh",
        label: "Rishabh",
        category: "Person",
        connections: [{ target: "Graph Memory", relation: "works_on" }],
      },
      {
        id: "graph-memory",
        label: "Graph Memory",
        category: "Project",
        connections: [
          { target: "Rishabh", relation: "worked_on_by" },
          { target: "KuzuDB", relation: "uses" },
          { target: "LiquidAI LFM2-1.2B", relation: "explores" },
          { target: "Python", relation: "built_with" },
        ],
      },
      {
        id: "kuzudb",
        label: "KuzuDB",
        category: "Graph DB",
        connections: [{ target: "Graph Memory", relation: "used_by" }],
      },
      {
        id: "lfm2",
        label: "LiquidAI LFM2-1.2B",
        category: "Language Model",
        connections: [{ target: "Graph Memory", relation: "explored_in" }],
      },
    ],
  },
  airware: {
    id: "airware",
    title: "AirWare — LSTM-XGBoost AQI Prediction Dashboard",
    teardownSrc: "/teardowns/airware.html",
    teardownTitle: "The AQI Prediction Laboratory (Illustrative 3D Pipeline)",
    disclaimer:
      "Illustrative demo · Fictional AQI · Not live model inference",
    stages: [
      {
        number: 1,
        shortLabel: "AQI BASICS",
        title: "Understanding Air Quality (AQI)",
        simpleSummary:
          "The Air Quality Index (AQI) turns complex pollutant measurements into one easy-to-read number. Tracking how AQI rises and falls helps cities and people plan ahead.",
        technicalDetail:
          "Air quality fluctuates with traffic, weather, and atmospheric dispersion. Monitoring historical AQI observations provides the baseline needed to anticipate upcoming pollution spikes rather than reacting only after air quality worsens.",
        kind: "illustrative",
        badge: "Illustrative Readings",
      },
      {
        number: 2,
        shortLabel: "TIME-SERIES",
        title: "Understanding Time-Series Data",
        simpleSummary:
          "Time-series data is a sequence of measurements recorded in time order — like hourly temperature readings. Order matters because what happened an hour ago shapes what happens next.",
        technicalDetail:
          "Forecasting models read a sliding input window of past observations to predict a future horizon. Because the AirWare model training scripts are outside this portfolio repository, exact window size and horizon parameters are not assumed here.",
        kind: "illustrative",
        badge: "Interactive Timeline",
      },
      {
        number: 3,
        shortLabel: "LSTM",
        title: "How LSTM Works",
        simpleSummary:
          "Ordinary neural networks treat each input in isolation. An LSTM (Long Short-Term Memory) network carries a running memory across time steps, using three gates to decide what to forget, store, and output.",
        technicalDetail:
          "Analogy: Forget gate = clearing outdated noise; Input gate = writing new trend signals into the Cell State; Output gate = filtering Cell State into the Hidden State passed forward. Select any gate below to inspect its role.",
        kind: "illustrative",
        badge: "Conceptual LSTM Cell",
      },
      {
        number: 4,
        shortLabel: "XGBOOST",
        title: "Understanding XGBoost",
        simpleSummary:
          "XGBoost makes predictions using an ensemble of decision trees — like a team of simple yes/no checklists where each new tree learns to fix the mistakes of the earlier ones.",
        technicalDetail:
          "Gradient boosting builds trees sequentially on residual errors, complementing sequence models on tabular/engineered features. The tree below is an illustrative structure; exact tree count, depth, and feature set are not fabricated here.",
        kind: "illustrative",
        badge: "Illustrative Tree",
      },
      {
        number: 5,
        shortLabel: "ENSEMBLE",
        title: "Ensemble Prediction",
        simpleSummary:
          "AirWare combines LSTM and XGBoost into an ensemble forecasting system. Combining different model families can reduce individual model weaknesses.",
        technicalDetail:
          "Verified from resume: AirWare uses an LSTM–XGBoost ensemble achieving MAE 23.71 and MAPE 11.90% on held-out data. Because the AirWare training repository is not stored inside D:\\portfolio, the exact combination rule (e.g., weighted averaging, stacking, or residual correction) cannot be verified from local source code and is shown conceptually rather than assumed.",
        kind: "verified",
        badge: "Verified Scope + Honest Note",
      },
      {
        number: 6,
        shortLabel: "ARCHITECTURE",
        title: "Architecture, Dashboard & Results",
        simpleSummary:
          "Predictions flow from Python models through a FastAPI backend and MongoDB into a Next.js + Leaflet map dashboard, evaluated with MAE, MAPE, and LSTM R².",
        technicalDetail:
          "Verified stack (CSIR–CRRI): Next.js / React / TypeScript / Tailwind CSS + Leaflet frontend ↔ FastAPI backend ↔ Python (LSTM + XGBoost) ↔ MongoDB. Metrics: Ensemble MAE 23.71 (average absolute AQI error) and Ensemble MAPE 11.90% (average percentage error) on held-out data; LSTM-specific R² 0.88 (variation explained by the LSTM model). These do not guarantee accuracy under all real-world conditions.",
        kind: "verified",
        badge: "Verified Architecture & Metrics",
      },
    ],
    workflowSteps: [
      { label: "API Data Ingestion", detail: "Environmental & historical AQI observations ingested into Python" },
      { label: "LSTM Model", detail: "Sequential modelling (LSTM R²: 0.88)" },
      { label: "XGBoost Model", detail: "Gradient-boosted tree ensemble" },
      { label: "Ensemble Forecast", detail: "Combined LSTM–XGBoost output (MAE 23.71, MAPE 11.90%)" },
      { label: "FastAPI + MongoDB", detail: "API service and persistence layer" },
      { label: "Next.js + Leaflet", detail: "Interactive TypeScript & Tailwind CSS map dashboard" },
    ],
    verifiedMetrics: [
      {
        label: "Ensemble MAE",
        value: "23.71",
        detail: "Average absolute difference between ensemble predictions and held-out AQI values",
      },
      {
        label: "Ensemble MAPE",
        value: "11.90%",
        detail: "Average absolute percentage error of the LSTM–XGBoost ensemble on held-out data",
      },
      {
        label: "LSTM R²",
        value: "0.88",
        detail: "LSTM-specific R² (proportion of target variation explained by the LSTM model)",
      },
    ],
    aqiSample: [
      { step: "t-5", time: "06:00", aqi: 98, note: "Illustrative morning reading inside conceptual input window." },
      { step: "t-4", time: "09:00", aqi: 112, note: "Illustrative mid-morning increase." },
      { step: "t-3", time: "12:00", aqi: 126, note: "Illustrative midday reading." },
      { step: "t-2", time: "15:00", aqi: 141, note: "Illustrative afternoon peak." },
      { step: "t-1", time: "18:00", aqi: 134, note: "Illustrative early-evening observation." },
      { step: "t", time: "21:00", aqi: 148, note: "Latest illustrative observation before conceptual forecast." },
    ],
  },
  infrascan: {
    id: "infrascan",
    title: "InfraScan AI — Infrastructure Damage Detection",
    teardownSrc: "/teardowns/infrascan.html",
    teardownTitle: "The InfraScan Laboratory (Illustrative 3D Pipeline)",
    disclaimer:
      "Illustrative demo · Not live inference · Verified stack only",
    stages: [
      {
        number: 1,
        shortLabel: "PROBLEM",
        title: "The Problem",
        simpleSummary:
          "Inspecting bridges and concrete structures by hand is slow, requires scaffolding or traffic closures, and depends heavily on individual inspector judgment.",
        technicalDetail:
          "InfraScan AI explores computer-vision-assisted structural inspection to help organize defect findings and visual evidence consistently from inspection photographs — supporting human reviewers rather than replacing certified structural engineers.",
        kind: "illustrative",
        badge: "Problem Context",
      },
      {
        number: 2,
        shortLabel: "INPUT DATA",
        title: "Understanding the Input",
        simpleSummary:
          "The system takes photographs of concrete bridge surfaces showing structural conditions like cracks, spallation (chipping), efflorescence (salt deposits), or exposed steel bars.",
        technicalDetail:
          "Verified datasets from project documentation: the dacl10k bridge defect dataset (current Swin-B + Grad-CAM system) and an earlier 6-class imbalanced dataset (SegFormer-B4 semantic segmentation), alongside CODEBRIM defect categories.",
        kind: "illustrative",
        badge: "Illustrative Input",
      },
      {
        number: 3,
        shortLabel: "PROCESSING",
        title: "Processing and Preparation",
        simpleSummary:
          "Before an AI model can read a high-resolution bridge photograph, the image is formatted and prepared into consistent inputs.",
        technicalDetail:
          "Conceptual pipeline: Raw Inspection Image → Image Formatting / Preparation → PyTorch Model Input Tensor. Because the standalone InfraScan training scripts are not stored inside D:\\portfolio, specific preprocessing thresholds, resize dimensions, or augmentation parameters are not invented here.",
        kind: "illustrative",
        badge: "Conceptual Preparation",
      },
      {
        number: 4,
        shortLabel: "CORE MODELS",
        title: "Core Models & Grad-CAM",
        simpleSummary:
          "InfraScan uses Vision Transformer models (Swin-B, and earlier SegFormer-B4) to recognize bridge defects, paired with Grad-CAM to highlight which parts of the photo influenced the decision.",
        technicalDetail:
          "Swin-B (hierarchical Vision Transformer) is used on dacl10k with Grad-CAM visual explanations; earlier work applied SegFormer-B4 semantic segmentation on a 6-class imbalanced dataset. Select each component below to inspect its role.",
        kind: "verified",
        badge: "Verified Model Stack",
      },
      {
        number: 5,
        shortLabel: "RESULTS",
        title: "Results and Interpretation",
        simpleSummary:
          "Instead of outputting only a raw label, InfraScan pairs predictions with Grad-CAM heatmaps and generates structured PDF inspection reports via ReportLab.",
        technicalDetail:
          "Outputs represent assistive defect classifications/masks, visual saliency overlays (Grad-CAM), and downloadable PDF reports for the dashboard UI. Limitation: automated vision outputs require human engineering review, and numeric accuracy/precision/latency metrics are omitted because they are not verified in resume.pdf.",
        kind: "illustrative",
        badge: "Assistive Output",
      },
      {
        number: 6,
        shortLabel: "ARCHITECTURE",
        title: "Architecture & Verified Technologies",
        simpleSummary:
          "Inspection images flow through Python/PyTorch vision models and Grad-CAM, into a FastAPI backend that generates ReportLab PDF reports for the dashboard UI.",
        technicalDetail:
          "Verified technologies from resume.pdf: Python, PyTorch, Swin-B, SegFormer-B4, Grad-CAM, FastAPI, ReportLab, dacl10k, plus dashboard UI. No numeric evaluation metrics are fabricated.",
        kind: "verified",
        badge: "Verified Architecture",
      },
    ],
    workflowSteps: [
      { label: "Bridge Imagery", detail: "Concrete surface inspection photos (dacl10k dataset)" },
      { label: "PyTorch Preparation", detail: "Image formatting into model input tensors" },
      { label: "Swin-B / SegFormer-B4", detail: "Defect detection (Swin-B) & earlier 6-class segmentation" },
      { label: "Grad-CAM", detail: "Visual explanation highlighting influential image regions" },
      { label: "FastAPI + ReportLab", detail: "API backend generating structured PDF inspection reports" },
      { label: "Dashboard UI", detail: "Interactive inspection review & report access" },
    ],
    verifiedMetrics: [
      {
        label: "Primary Dataset",
        value: "dacl10k",
        detail: "Bridge defect detection with Swin-B and Grad-CAM explanations",
      },
      {
        label: "Earlier Segmentation",
        value: "SegFormer-B4",
        detail: "Semantic segmentation on a 6-class imbalanced dataset",
      },
      {
        label: "Reporting Pipeline",
        value: "ReportLab PDF",
        detail: "FastAPI backend + generated PDF reports + Dashboard UI",
      },
    ],
  },
};
