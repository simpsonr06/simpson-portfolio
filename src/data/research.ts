import type { ResearchItem } from "@/lib/types";

export const researchItems: ResearchItem[] = [
  {
    id: "the-relay-rag",
    title: "The Relay — Voice AI RAG & Serving Simulation",
    area: "Voice AI & Grounded Retrieval",
    stage: "Completed Experiment",
    status: "Tested",
    researchQuestion:
      "Can deterministic local evidence gating eliminate ungrounded LLM calls and keep Voice AI Time-to-First-Token (TTFT) within conversational latency budgets?",
    motivation:
      "Conversational voice agents degrade when TTFT exceeds ~300 ms or when external rate limits trigger ungraceful failures on out-of-domain queries.",
    methodology:
      "Evaluated an 18-configuration BM25 + bigram re-ranking matrix over 3 arXiv papers, paired with Stage 3 sufficiency gating (BM25 >= 10.0, overlap >= 50%) and an asyncio serving simulator modeling token-bucket TPM limits.",
    summary:
      "5-stage agentic RAG pipeline and calibrated asyncio model-serving simulator reconciling 804 execution records with sub-2 ms out-of-domain evidence gating and citation validation.",
    findings: [
      "Stage 3 local refusal terminates out-of-domain queries in <2 ms with 0 LLM tokens consumed.",
      "Empirical Groq free-tier 8,000 TPM ceiling captured via HTTP 429 telemetry and handled via jittered exponential backoff.",
    ],
    limitations: [
      "Controlled corpus of three benchmark arXiv papers; serving simulator models synthetic TTFT variance rather than live multi-region GPU clusters.",
    ],
    references: [
      { label: "Vaswani et al., Attention Is All You Need (arXiv:1706.03762)", url: "https://arxiv.org/abs/1706.03762" },
      { label: "Défossez et al., Moshi (arXiv:2410.00037)", url: "https://arxiv.org/abs/2410.00037" },
    ],
    relatedProjects: [{ name: "The Relay Case Study", href: "/projects/the-relay/" }],
    focusPoints: [
      "BM25 + bigram re-ranking over page-indexed arXiv papers",
      "Token-bucket TPM policing and TTFT latency modeling",
      "Zero-hallucination bracketed citation bounds checking",
    ],
    repoUrl: "https://github.com/simpsonr06/the-relay",
    caseStudyUrl: "/projects/the-relay/",
  },
  {
    id: "ivf-clinical-drift",
    title: "IVF Insight — Cohort Selection & Chronological Calibration Drift",
    area: "Clinical ML & Statistical Integrity",
    stage: "Completed Experiment",
    status: "Tested",
    researchQuestion:
      "Does out-of-sample discrimination in retrospective IVF outcome prediction persist under strict chronological holdout splits, and how does temporal prevalence shift affect calibration?",
    motivation:
      "Random train/test splits and inclusion of cancelled non-transfer cycles frequently inflate clinical ML metrics and hide calibration drift.",
    methodology:
      "Reconciled 5,000 treatment cycles (excluding 2 synthetic boundary rows), separated Full-Cycle (N=5,000) vs Embryo-Transfer (N=3,750) cohorts, and evaluated Logistic Regression and Random Forest across a 2024-01-01 chronological cutoff.",
    summary:
      "Reproducible clinical ML investigation demonstrating cohort selection inflation (0.903 vs 0.728 ROC-AUC), multivariable age suppression, and temporal calibration drift (CITL=+0.9371).",
    findings: [
      "Full-cycle AUC (0.903) drops to 0.728 [0.689, 0.765] when conditioned on cycles reaching embryo transfer.",
      "Temporal prevalence surge (61.8% to 78.7%) induces systematic underconfidence (CITL=+0.9371, E/O=0.7971).",
    ],
    limitations: [
      "Retrospective exploratory research only — NOT a medical device or clinically validated prognostic tool.",
    ],
    references: [
      { label: "Maghdid et al. (2026), Mendeley Data IVF Dataset (CC BY 4.0)", url: "https://doi.org/10.17632/hd8yy6gzc5.1" },
    ],
    relatedProjects: [{ name: "IVF Insight Case Study", href: "/projects/ivf-insight/" }],
    focusPoints: [
      "Strict target-leakage governance barring post-transfer beta-HCG",
      "45 automated pytest checks covering reconciliation and modeling",
      "Nested regression and VIF collinearity diagnostics",
    ],
    repoUrl: "https://github.com/simpsonr06/ivf-insight",
    caseStudyUrl: "/projects/ivf-insight/",
  },
  {
    id: "url-risk-analyser",
    title: "URL Risk Analyzer — Zero-Execution Phishing Triage",
    area: "Phishing & Infrastructure Telemetry",
    stage: "Completed Experiment",
    status: "Tested",
    researchQuestion:
      "How effectively can structural heuristics, Shannon character entropy, and SSRF-hardened RDAP telemetry triage suspicious URLs without fetching untrusted targets?",
    motivation:
      "Fetching user-submitted phishing URLs exposes triage infrastructure to SSRF, browser zero-days, and server-side payload delivery.",
    methodology:
      "Combined weighted lexical heuristics, Levenshtein brand-impersonation distance, Shannon entropy DGA scoring, and asynchronous RDAP domain-age queries behind private-IP/subnet validation.",
    summary:
      "SSRF-hardened REST service evaluating suspicious URLs via Shannon entropy, Levenshtein brand-impersonation scoring, and asynchronous RDAP domain-age telemetry without fetching untrusted targets.",
    findings: [
      "38 automated pytest tests verify URL sanitization, SSRF IP filtering, entropy math, and SQLite WAL persistence.",
    ],
    limitations: [
      "Zero-execution constraint excludes post-load client-side cloaking or DOM-rendered phishing analysis.",
    ],
    references: [
      { label: "URL Risk Analyzer Repository", url: "https://github.com/simpsonr06/url-risk-analyser" },
    ],
    relatedProjects: [{ name: "URL Risk Analyzer Case Study", href: "/projects/url-risk-analyzer/" }],
    focusPoints: [
      "38 automated tests covering heuristics, entropy, and SSRF defense",
      "Private/loopback IP blocking on external RDAP lookups",
      "SQLite WAL persistence with deterministic 0–100 risk scoring",
    ],
    repoUrl: "https://github.com/simpsonr06/url-risk-analyser",
    caseStudyUrl: "/projects/url-risk-analyzer/",
  },
  {
    id: "blue-force-graph-research",
    title: "Blue Force — Provenance-Aware Exposure Graph Modeling",
    area: "Security Telemetry & Graph Analysis",
    stage: "Ongoing",
    status: "Prototype",
    researchQuestion:
      "How can lean engineering teams correlate scattered SaaS, identity, and cloud signals while preserving strict separation between observed facts and inferred attack paths?",
    motivation:
      "Alert fatigue worsens when security tools blend deterministic telemetry with opaque probabilistic risk scores.",
    methodology:
      "Modeling synthetic tenant identities, credentials, and cloud resources in an interactive @xyflow/react topology backed by deterministic rule evaluation.",
    summary:
      "Ongoing prototype exploring exposure-path traversal and OBSERVED vs INFERRED provenance separation on synthetic telemetry.",
    findings: [
      "Prototype demonstrates 66-node / 106-edge graph traversal and correlated incident timeline INC-2026-0841 on synthetic data.",
    ],
    limitations: [
      "Operates solely on synthetic Lumen Data in read-only simulation mode; not validated for production telemetry.",
    ],
    references: [
      { label: "Blue Force Repository", url: "https://github.com/simpsonr06/BlueForce" },
    ],
    relatedProjects: [{ name: "Blue Force Case Study", href: "/projects/blue-force/" }],
    focusPoints: [
      "OBSERVED vs INFERRED provenance tags",
      "Blast-radius traversal over connected SaaS & cloud nodes",
    ],
    repoUrl: "https://github.com/simpsonr06/BlueForce",
    caseStudyUrl: "/projects/blue-force/",
  },
  {
    id: "security-research-backlog",
    title: "Cybersecurity & AI Security Research Backlog",
    area: "Adversarial ML, Agent Security & Supply Chain",
    stage: "Proposed",
    status: "Concept",
    researchQuestion:
      "Which defensive gaps in adversarial ML, AI-agent tool boundaries, adaptive phishing, and software supply-chain integrity offer tractable solo-research baselines?",
    motivation:
      "Documented early-stage candidate directions prior to formal literature reviews and experimental protocols.",
    methodology:
      "Candidate scoring across research gap, contribution beyond implementation, dataset suitability, reproducibility, and false-positive/false-negative rigor.",
    summary:
      "Proposed research backlog covering six defensive problem spaces under strict reproducibility and anti-leakage standards. These are early-stage ideas, not completed publications.",
    findings: [
      "Backlog defined; literature reviews, gap validation, and baseline experiments remain pending.",
    ],
    limitations: [
      "Proposed stage only — no experimental claims or confirmed novelty.",
    ],
    references: [],
    relatedProjects: [],
    focusPoints: [
      "Adversarial ML & AI-agent security boundaries",
      "Adaptive phishing detection & robust intrusion detection",
      "Automated API security testing & software supply-chain integrity",
    ],
  },
];
