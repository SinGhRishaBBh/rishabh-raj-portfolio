

export interface ProjectDetail {
  id: string;
  quest: string;
  name: string;
  subtitle: string;
  tagline: string;
  focus: "research" | "engineering" | "applied-ml";
  description: string;
  longDescription: string;
  problem: string;
  approach: string;
  architecture: string;
  results: string;
  contribution: string;
  technologies: string[];
  highlights: string[];
  previewImage: string;
  repoUrl?: string;
  projectUrl?: string;
}

export const projectsData: ProjectDetail[] = [
  {
    id: "evo2",
    quest: "Quest 01",
    name: "Evo2 Benchmarking Pipeline",
    subtitle: "Decoding the Code of Life",
    tagline: "Genomic Foundation Model Evaluation on HPC Infrastructure",
    focus: "research",
    description:
      "A comprehensive benchmarking pipeline for evaluating the Evo2 genomic foundation model on variant-effect prediction tasks, running on NVIDIA DGX systems with SLURM/PBS scheduling.",
    longDescription:
      "This project established a rigorous benchmarking pipeline for the Evo2 genomic foundation model at CSIR–IGIB. The pipeline encompassed data preparation, distributed inference, and systematic evaluation of variant-effect predictions across curated genomic datasets.",
    problem:
      "Evaluating zero-shot variant pathogenicity prediction across massive model architectures requires unified datasets and high-throughput pipelines. Standardizing clinical variant benchmarks like ClinVar is key to understanding model reliability.",
    approach:
      "Designed an end-to-end framework computing log-likelihood ratio scores for reference vs. alternate alleles, comparing predictions directly against ClinVar pathogenicity annotations using AUC-ROC and PR metrics.",
    architecture:
      "Orchestrated multi-GPU parallel inference using SLURM and PBS job schedulers across NVIDIA DGX systems. Implemented data parsing modules optimized for genomic file formats (VCF/FASTA).",
    results:
      "Achieved high-throughput model evaluation, establishing baseline variant-effect prediction scores for ClinVar variants in a reproducible environment.",
    contribution:
      "Built and deployed the pipeline, configured job schedulers on the NVIDIA DGX cluster, optimized multi-GPU inference throughput, and generated validation metrics.",
    technologies: ["Evo2", "AlphaGenome", "PyTorch", "CUDA", "SLURM", "PBS", "DGX", "Python", "HPC", "Genomics"],
    highlights: [
      "Designed end-to-end evaluation pipeline for Evo2 and AlphaGenome foundation models",
      "Executed large-scale distributed inference on NVIDIA DGX HPC infrastructure",
      "Managed job scheduling with SLURM/PBS for reproducible large-scale experiments",
      "Evaluated variant-effect prediction performance on curated genomic benchmarks",
    ],
    previewImage: "/project-evo2.png",
    repoUrl: "https://github.com/SinGhRishaBBh",
  },
  {
    id: "airware",
    quest: "Quest 02",
    name: "AirWare",
    subtitle: "The Breath of the City",
    tagline: "Real-Time Air Quality Monitoring & Environmental AI",
    focus: "applied-ml",
    description:
      "An intelligent air quality monitoring platform leveraging machine learning and sensor data to model and visualize urban environmental conditions.",
    longDescription:
      "AirWare is an applied AI system designed for real-time urban air quality index forecasting. It integrates multi-source sensor inputs, trains forecasting models, and serves data through a React-based interactive map dashboard.",
    problem:
      "Urban environments suffer from highly localized, dynamic pollution changes. Traditional static sensors lack the predictive modeling necessary to forecast health risks in real time.",
    approach:
      "Utilized LSTM and XGBoost models trained on historic environmental data to predict AQI values, deployed a FastAPI backend for real-time inference, and constructed a modern React map visualization layer.",
    architecture:
      "Distributed microservice setup with FastAPI handling database transactions (PostgreSQL/MongoDB) and model execution, communicating with a lightweight frontend over REST APIs.",
    results:
      "Developed a working forecasting model with high validation accuracy, yielding a comprehensive monitoring suite submitted for CSIR-CRRI technical publication.",
    contribution:
      "Trained the predictive ML models, built backend APIs, established the database schema, and implemented the frontend map dashboard.",
    technologies: ["Python", "FastAPI", "Machine Learning", "Scikit-learn", "Pandas", "PostgreSQL", "React", "Data Visualization"],
    highlights: [
      "Developed ML models for air quality index prediction and environmental data analysis",
      "Built backend data ingestion and prediction APIs using FastAPI",
      "Integrated real-time sensor data pipelines for continuous monitoring",
      "Created responsive visualization dashboards for environmental insights",
    ],
    previewImage: "/laboratory-bg.png",
    repoUrl: "https://github.com/SinGhRishaBBh",
  },
  {
    id: "infrascan",
    quest: "Quest 03",
    name: "Bridge Damage Detection",
    subtitle: "The Structures We Trust",
    tagline: "Computer Vision for Structural Health Monitoring",
    focus: "engineering",
    description:
      "A computer vision pipeline for automated detection of structural damage in bridges using deep learning-based image classification and segmentation.",
    longDescription:
      "Developed an automated vision system utilizing deep convolutional networks to detect, classify, and segment structural damage (cracks, spallation, exposed bars, corrosion) from inspection imagery.",
    problem:
      "Manual structural inspections of large-scale infrastructure are slow, dangerous, subjective, and prone to error, delaying critical maintenance interventions.",
    approach:
      "Trained custom convolutional models on the CODEBRIM dataset for multi-label classification and spatiotemporal defect segmentation, combining PyTorch with OpenCV processing filters.",
    architecture:
      "Modular image-processing pipeline where incoming inspection high-res frames are tiled, passed through classification heads, and segmented to localize structural anomalies.",
    results:
      "A robust computer vision prototype producing high classification accuracy and precise localization of spallation, cracks, and rust patches.",
    contribution:
      "Designed and implemented the classification and segmentation models and integrated the inspection visualizer overlay.",
    technologies: ["Python", "PyTorch", "OpenCV", "Image Classification", "Segmentation", "Deep Learning", "Computer Vision"],
    highlights: [
      "Built image classification and segmentation pipeline for structural damage detection",
      "Trained deep learning models on bridge inspection image datasets",
      "Implemented automated damage region detection using OpenCV and PyTorch",
      "Developed evaluation framework with performance metrics for model assessment",
    ],
    previewImage: "/stronghold-bg.png",
    repoUrl: "https://github.com/SinGhRishaBBh",
  },
  {
    id: "mediai",
    quest: "Quest 04",
    name: "MediAI",
    subtitle: "Multilingual Clinical Lab Explainer",
    tagline: "Multilingual Clinical Lab Explainer & Triage App (Informational — Not Clinically Validated)",
    focus: "applied-ml",
    description:
      "A multilingual clinical lab explainer and triage application supporting English, Hindi, and Hinglish. Informational only and not clinically validated.",
    longDescription:
      "MediAI is a multilingual clinical lab explainer and triage application supporting English, Hindi, and Hinglish. Built with MedGemma and LiteRT-LM on a Python and Gradio backend hosted on Hugging Face Spaces, paired with a React Native and Expo TypeScript client communicating via REST API and Server-Sent Events. MediAI is strictly informational and is not clinically validated.",
    problem:
      "Patients often struggle to interpret clinical laboratory reports and triage guidance, particularly across regional languages such as Hindi and Hinglish.",
    approach:
      "Combined MedGemma and LiteRT-LM behind a Python and Gradio service on Hugging Face Spaces, connected to a React Native and Expo TypeScript mobile app using REST API and Server-Sent Events. Outputs are explicitly framed as informational and not clinically validated.",
    architecture:
      "Client-server architecture with a React Native (Expo, TypeScript) frontend and a Python backend using MedGemma, LiteRT-LM, and Gradio on Hugging Face Spaces, streaming responses over REST API and Server-Sent Events.",
    results:
      "Working multilingual clinical lab explanation and triage prototype supporting English, Hindi, and Hinglish. Intended strictly for informational use and not clinically validated.",
    contribution:
      "Designed and implemented the multilingual lab explanation and triage workflow, Python/Gradio backend on Hugging Face Spaces, and React Native / Expo TypeScript client with REST API and Server-Sent Events streaming.",
    technologies: [
      "MedGemma",
      "LiteRT-LM",
      "Python",
      "Gradio",
      "Hugging Face Spaces",
      "React Native",
      "Expo",
      "TypeScript",
      "REST API",
      "Server-Sent Events",
    ],
    highlights: [
      "Multilingual clinical lab explanations and triage in English, Hindi, and Hinglish",
      "Powered by MedGemma and LiteRT-LM with Python and Gradio on Hugging Face Spaces",
      "Cross-platform React Native and Expo client in TypeScript",
      "Real-time streaming via REST API and Server-Sent Events (informational only, not clinically validated)",
    ],
    previewImage: "/laboratory-bg.png",
    repoUrl: "https://github.com/SinGhRishaBBh",
  },
  {
    id: "graph-memory",
    quest: "Quest 05",
    name: "Graph Memory",
    subtitle: "Cross-Platform AI Memory",
    tagline: "Knowledge-Graph AI Memory System (In Development)",
    focus: "engineering",
    description:
      "A cross-platform AI memory system using a knowledge graph, built with Python, KuzuDB, and LiquidAI LFM2-1.2B. In development.",
    longDescription:
      "Graph Memory is a cross-platform AI memory system that uses a knowledge graph to organize and retrieve persistent context across platforms. Built with Python, KuzuDB, and LiquidAI LFM2-1.2B. This project is currently in development.",
    problem:
      "AI assistants often lack persistent, structured, cross-platform memory capable of representing entities and relationships rather than flat text snippets.",
    approach:
      "Integrating KuzuDB as an embedded graph database in Python with LiquidAI LFM2-1.2B to extract, link, and query structured knowledge-graph memory across platforms. Currently in development.",
    architecture:
      "Python knowledge-graph memory layer backed by KuzuDB and LiquidAI LFM2-1.2B for entity-relation extraction and graph retrieval. Currently in development.",
    results:
      "In development — building core knowledge-graph storage and model integration with KuzuDB and LiquidAI LFM2-1.2B.",
    contribution:
      "Designing and building the cross-platform knowledge-graph memory architecture, KuzuDB integration, and LiquidAI LFM2-1.2B pipeline in Python (in development).",
    technologies: ["Python", "KuzuDB", "LiquidAI LFM2-1.2B", "Knowledge Graph", "In Development"],
    highlights: [
      "Cross-platform AI memory architecture backed by a knowledge graph",
      "Embedded graph storage and querying with KuzuDB in Python",
      "Local language model integration using LiquidAI LFM2-1.2B",
      "Currently in development",
    ],
    previewImage: "/dojo-bg.png",
    repoUrl: "https://github.com/SinGhRishaBBh",
  },
];
