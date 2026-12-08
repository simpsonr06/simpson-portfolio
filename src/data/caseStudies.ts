import type { ProjectDomain, ProjectStatus } from "@/lib/types";

export interface CaseStudyScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface CaseStudy {
  slug: "blue-force" | "ivf-insight" | "the-relay" | "url-risk-analyzer";
  title: string;
  subtitle: string;
  domain: ProjectDomain;
  status: ProjectStatus;
  overview: string;
  problemStatement: string;
  objectives: string[];
  architecture: {
    summary: string;
    layers: Array<{ name: string; responsibility: string }>;
  };
  stack: string[];
  implementationDetails: string[];
  screenshots: CaseStudyScreenshot[];
  technicalChallenges: string[];
  testingAndValidation: string[];
  limitations: string[];
  githubUrl: string;
  liveUrl?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "blue-force",
    title: "Blue Force",
    subtitle: "Unified Security Intelligence Platform",
    domain: "Cybersecurity",
    status: "Prototype",
    overview:
      "Blue Force is an early-stage prototype of a unified security intelligence platform designed for small businesses and lean teams operating without dedicated security operations centers. It operates exclusively on synthetic demonstration data (the fictional Lumen Data tenant) in read-only simulation mode.",
    problemStatement:
      "Small, remote-first organizations frequently rely on a fragmented mix of SaaS tools, chat platforms, cloud providers, GPU marketplaces, and shared LLM API accounts managed by a single founder or acting IT administrator. When a contractor account is compromised or a secret is leaked, security signals remain scattered across disconnected tools.",
    objectives: [
      "Normalize identity, integration, credential, and cloud asset metadata into a single unified inventory.",
      "Model cross-system relationships in an interactive Exposure Graph with explicit evidence provenance.",
      "Evaluate synthetic telemetry using deterministic, explainable detection rules rather than opaque probabilistic scoring.",
      "Correlate related alerts into a unified incident timeline while preserving independent attack branches.",
    ],
    architecture: {
      summary:
        "Decoupled frontend-backend prototype pairing a React Flow topology UI with a FastAPI graph traversal and deterministic rule evaluation engine.",
      layers: [
        {
          name: "Security Overview & Inventory",
          responsibility:
            "Aggregates synthetic posture metrics, 7 simulated read-only connector health statuses, 35 synthetic identities, 4 service accounts, and 7 masked secret identifiers.",
        },
        {
          name: "Exposure Graph Engine",
          responsibility:
            "Interactive @xyflow/react topology (66 nodes, 106 edges in demo dataset) backed by backend/app/engine/graph_analyzer.py for attack-path traversal and blast-radius analysis.",
        },
        {
          name: "Deterministic Detection & Correlation",
          responsibility:
            "Evaluates synthetic UTC-normalized events against 5 deterministic rules, correlates alerts into incident INC-2026-0841, and separates OBSERVED vs. INFERRED provenance.",
        },
      ],
    },
    stack: ["TypeScript", "React", "React Flow (@xyflow/react)", "Python", "FastAPI", "SQLAlchemy"],
    implementationDetails: [
      "Implemented Security Overview (/), Integration Connectors (/integrations), Asset & Identity Inventory (/inventory), Exposure Graph (/exposure-graph), Threat Detection Engine (/detections), and Incident Management (/incidents, /incidents/[id]).",
      "Built an alert inspection drawer and multi-stage correlated incident timeline with severity/status filtering and human-approval-gated response recommendations.",
      "Kept Investigation (/investigation), Response Playbooks (/response), and Audit (/audit) explicitly scoped as planned ModuleShell placeholders.",
    ],
    screenshots: [
      {
        src: "/projects/blue-force.png",
        alt: "Blue Force security overview dashboard showing posture metrics and telemetry stream",
        caption: "Security Overview (/) displaying synthetic posture metrics, connector health, and correlated incident INC-2026-0841.",
      },
      {
        src: "/projects/blue-force-graph.png",
        alt: "Blue Force interactive exposure graph showing attack-path traversal",
        caption: "Exposure Graph (/exposure-graph) visualizing 66 nodes, 106 edges, attack-path highlighting, and blast-radius provenance.",
      },
      {
        src: "/projects/blue-force-detection.png",
        alt: "Blue Force threat detection engine showing deterministic rules and alert drawer",
        caption: "Threat Detection Engine (/detections) evaluating synthetic telemetry against 5 deterministic rules.",
      },
    ],
    technicalChallenges: [
      "Maintaining clear visual and data-model separation between directly observed telemetry (OBSERVED) and graph-derived attack paths (INFERRED).",
      "Keeping multi-branch attack correlation legible inside a compact incident timeline without hiding independent lateral paths.",
    ],
    testingAndValidation: [
      "Verified locally against synthetic Lumen Data demonstration scenarios covering 7 simulated connectors and correlated incident INC-2026-0841.",
    ],
    limitations: [
      "Prototype only: not hardened or validated for production, multi-tenant, or internet-facing deployment.",
      "All identities, events, cloud resources, and connector syncs are synthetic; no external provider APIs are called.",
      "Authentication, RBAC, database migrations, and autonomous remediation are intentionally not implemented.",
    ],
    githubUrl: "https://github.com/simpsonr06/BlueForce",
  },
  {
    slug: "ivf-insight",
    title: "IVF Insight",
    subtitle: "Clinical Data Analysis, Predictive Modelling & Chronological Holdout Evaluation",
    domain: "Clinical ML & Data Science",
    status: "Tested",
    overview:
      "IVF Insight is a reproducible retrospective biomedical data science and machine learning investigation of 5,000 assisted reproductive technology (ART) treatment cycles (2019–2025). It evaluates whether clinical, laboratory, and embryological features available at sequential clinical milestones provide out-of-sample discriminatory signal for recorded_cycle_outcome.",
    problemStatement:
      "Retrospective clinical ML studies often suffer from data leakage, unflagged synthetic normalization rows, random train/test splits that mask temporal calibration drift, and conflation of cancelled cycles with embryo-transfer cycles.",
    objectives: [
      "Reconcile raw Excel and Min-Max normalized CSV representations to restore dataset hygiene.",
      "Separate Full-Cycle (N=5,000) and Embryo-Transfer (N=3,750) cohorts to avoid inflated discrimination from cancelled cycles.",
      "Evaluate models under strict chronological holdout splits (2024-01-01 cutoff) and quantify temporal calibration drift.",
      "Audit multivariable suppression and collinearity using nested regression models and VIF diagnostics.",
    ],
    architecture: {
      summary:
        "Modular Python research pipeline (src/ivf_insight/) paired with pinned dependencies, reproducible Jupyter notebooks, and a FastAPI + React/TypeScript inspection interface.",
      layers: [
        {
          name: "Reconciliation & Governance",
          responsibility:
            "reconciliation.py and governance.py filter 2 synthetic boundary rows (rows 5000–5001), sanitize encoding, and enforce scenario-milestone feature boundaries while barring beta-HCG target leakage.",
        },
        {
          name: "Chronological Modeling & Validation",
          responsibility:
            "experiments.py and validation.py train Logistic Regression and Random Forest models across Baseline (4 feats), Post-Retrieval (8 feats), and Pre-Transfer (14 feats) milestones with 95% bootstrap CIs.",
        },
        {
          name: "Statistical Integrity & Reporting",
          responsibility:
            "integrity_audit.py and report.py perform Harrell/Cox recalibration, CITL drift analysis, VIF audits, and compile the 16-page academic monograph.",
        },
      ],
    },
    stack: ["Python", "Scikit-learn", "Statsmodels", "FastAPI", "React", "TypeScript", "Pytest"],
    implementationDetails: [
      "Demonstrated that Full-Cycle ROC-AUC (0.903) is heavily influenced by 1,250 non-transfer cycles, whereas Transfer-only Pre-Transfer discrimination is 0.728 [0.689, 0.765] with Random Forest.",
      "Identified reciprocal statistical suppression on Female Age (OR=1.358) when adjusting for correlated Male Partner Age (r=0.526, OR=0.753).",
      "Quantified severe temporal prevalence shift (61.8% to 78.7%) across the 2024-01-01 chronological holdout, producing calibration-in-the-large drift (CITL=+0.9371, E/O=0.7971).",
    ],
    screenshots: [],
    technicalChallenges: [
      "Preventing post-transfer target leakage (beta-HCG) while preserving milestone-specific prognostic evaluation.",
      "Diagnosing high collinearity in fertilized oocytes (VIF=11.14) and unresolved clinical endpoint definitions in the source Mendeley dataset.",
    ],
    testingAndValidation: [
      "8 automated pytest suites with 45 passing tests covering reconciliation, feature governance, modeling, and API contracts.",
      "Sensitivity verified across alternative chronological cutoffs from 2023-01-01 to 2024-07-01 (AUC 0.709–0.750).",
    ],
    limitations: [
      "Retrospective, exploratory research only — NOT a medical device, NOT SaMD, and NOT clinically validated for patient counselling or embryo selection.",
      "Single-center origin (Erbil, Kurdistan Region of Iraq); exact clinical endpoint definition and cryopreservation protocol for 'frezzing' remain undocumented in source data.",
    ],
    githubUrl: "https://github.com/simpsonr06/ivf-insight",
  },
  {
    slug: "the-relay",
    title: "The Relay",
    subtitle: "Voice AI Question-Answering Pipeline & Model-Serving Simulation",
    domain: "Voice AI & RAG",
    status: "Tested",
    overview:
      "The Relay is an end-to-end 5-stage agentic RAG pipeline and calibrated model-serving simulation engineered for real-time conversational Voice AI over dense machine learning research papers, where Time-to-First-Token (TTFT) delays beyond 300 ms disrupt dialogue cadence.",
    problemStatement:
      "Conversational Voice AI systems over technical literature must balance strict factual grounding and page-level citation accuracy against tight TTFT latency budgets and external API rate-limit ceilings.",
    objectives: [
      "Build a page-aware PDF ingestion and BM25 retrieval pipeline across benchmark arXiv papers.",
      "Enforce deterministic local evidence sufficiency gating so out-of-domain queries fail fast without LLM token waste.",
      "Measure and simulate Voice AI serving bottlenecks including TPM token buckets, concurrency queuing, and chunk streaming.",
      "Verify bracketed citation syntax and page bounds post-generation.",
    ],
    architecture: {
      summary:
        "5-stage AgenticRAGPipeline (src/pipeline/) integrated with a PyMuPDF + BM25 retrieval layer (src/retrieval/), Groq SDK client (src/providers/), and asyncio serving simulator (src/simulation/).",
      layers: [
        {
          name: "Stage 1–2: Intent & Page-Aware BM25",
          responsibility:
            "Extracts domain keywords and retrieves token-bounded chunks (256/32, 512/64, 1024/128) with preserved [Paper Title, Page X] spans and optional bigram re-ranking.",
        },
        {
          name: "Stage 3: Deterministic Evidence Gating",
          responsibility:
            "Enforces BM25 >= 10.0 and keyword overlap >= 50% with max 2 refinement attempts; refuses ungrounded/out-of-domain queries locally in <2 ms with 0 LLM tokens.",
        },
        {
          name: "Stage 4–5: Streaming & Citation Validation",
          responsibility:
            "Streams grounded answers via Groq (openai/gpt-oss-20b) or SimulatedServingProvider (mu=280 ms, sigma=40 ms TTFT, 10 ms chunks) and validates [Paper, Page X] bounds.",
        },
      ],
    },
    stack: ["Python", "Groq SDK", "PyMuPDF", "Rank-BM25", "FastAPI", "AsyncIO", "Pydantic", "Pytest"],
    implementationDetails: [
      "Ingests three arXiv papers: Attention Is All You Need (1706.03762v7), Moshi (2410.00037v1), and Dynamic Chunking (2507.07955v2).",
      "Discovered an empirical 8,000 TPM free-tier ceiling via captured HTTP 429 responses and implemented exponential backoff with additive jitter.",
      "Evaluated an 18-configuration retrieval matrix (3 chunk sizes x 3 top-k x 2 re-ranking states) and reconciled 804 canonical execution records in results.csv.",
    ],
    screenshots: [],
    technicalChallenges: [
      "Handling live model-catalog shifts (verifying llama-3.3-70b-versatile unavailability and switching to openai/gpt-oss-20b) while maintaining $0.00 developer cash expenditure.",
      "Modeling realistic asyncio.Queue concurrency contention and token-bucket TPM policing without requiring live API keys for reproducible evaluation.",
    ],
    testingAndValidation: [
      "Release verified and reconciled against the canonical 12-column Vaani schema dataset (N=804 execution records).",
      "Automated pytest suites covering PDF SHA-256 ingestion integrity, Stage 3 refusal timing (<2 ms), and statistical percentile recomputation.",
    ],
    limitations: [
      "Corpus scoped to three benchmark arXiv PDFs for controlled evaluation.",
      "SimulatedServingProvider models synthetic TTFT and TPM dynamics rather than live multi-region production GPU cluster telemetry.",
    ],
    githubUrl: "https://github.com/simpsonr06/the-relay",
  },
  {
    slug: "url-risk-analyzer",
    title: "URL Risk Analyzer",
    subtitle: "Zero-Execution Phishing Detection & Domain Telemetry API",
    domain: "Cybersecurity",
    status: "Tested",
    overview:
      "URL Risk Analyzer is a security-hardened REST API and triage dashboard for real-time URL risk assessment. It evaluates suspicious link structures, Shannon character entropy, typosquatting, and RDAP domain registration telemetry without crawling or executing untrusted payloads.",
    problemStatement:
      "Security analysts need rapid triage of suspicious phishing URLs, homoglyph tricks, and newly registered domains without exposing analysis infrastructure to browser zero-days or Server-Side Request Forgery (SSRF).",
    objectives: [
      "Analyze URL structure, entropy, and brand-impersonation signals deterministically with zero outbound HTTP requests to submitted target URLs.",
      "Enrich eligible domains asynchronously via authoritative RDAP registries while blocking private, loopback, and cloud metadata IP ranges.",
      "Provide persistent scan telemetry in SQLite WAL mode with rate-limited API endpoints.",
    ],
    architecture: {
      summary:
        "FastAPI service fronted by a token-bucket rate limiter (60 req/min) and URL/IP validator feeding a three-module zero-execution scoring engine and SQLite WAL storage.",
      layers: [
        {
          name: "Validation & SSRF Defense",
          responsibility:
            "Rejects raw IP targets, loopback addresses (127.0.0.1), cloud metadata (169.254.169.254), and private subnets (10.0.0.0/8, 192.168.0.0/16) prior to external RDAP lookups.",
        },
        {
          name: "Heuristics, Entropy & RDAP",
          responsibility:
            "Combines weighted heuristics (HTTPS absence, @ delimiters, deep subdomains, risky TLDs), Levenshtein brand distance, Shannon entropy for DGA detection, and RDAP domain age (<30 / <90 days).",
        },
        {
          name: "Persistence & API Surface",
          responsibility:
            "Stores scan history in SQLite with Write-Ahead Logging (WAL) and exposes /api/analyze, /api/recent, /api/stats, and /health endpoints.",
        },
      ],
    },
    stack: ["Python", "FastAPI", "SQLite (WAL)", "RDAP", "Docker", "Pytest"],
    implementationDetails: [
      "Engineered composite 0–100 risk scoring with explainable indicator lists so analysts see exact triggers (e.g., brand impersonation + phishing keywords).",
      "Implemented in-memory sliding-window rate limiting and DOM-escaped XSS defenses in the single-page operational dashboard.",
      "Packaged with Dockerfile and docker-compose.yml mounting a persistent volume for SQLite telemetry.",
    ],
    screenshots: [],
    technicalChallenges: [
      "Preventing SSRF via redirect chains or malformed hostnames during external RDAP registry queries.",
      "Balancing heuristic sensitivity on newly registered or high-entropy legitimate CDN domains against phishing indicators.",
    ],
    testingAndValidation: [
      "38 automated pytest tests passing across URL validation, IP filtering, heuristic weights, Shannon entropy, RDAP lookups, SQLite persistence, rate limits, and health probes.",
      "Isolated disposable test databases prevent interference with historical scan records.",
    ],
    limitations: [
      "Zero-execution constraint means client-side cloaking or post-load DOM phishing payloads are not inspected.",
      "Heuristic scoring provides triage signals rather than definitive legal proof of malice or guaranteed legitimacy.",
    ],
    githubUrl: "https://github.com/simpsonr06/url-risk-analyser",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((item) => item.slug === slug);
}

