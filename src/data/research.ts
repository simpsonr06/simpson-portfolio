import type { ResearchItem } from "@/lib/types";

export const researchItems: ResearchItem[] = [
  {
    id: "the-relay-rag",
    title: "The Relay — Voice AI RAG & Serving Simulation",
    area: "Voice AI & Grounded Retrieval",
    status: "Tested",
    summary:
      "5-stage agentic RAG pipeline and calibrated asyncio model-serving simulator reconciling 804 execution records with sub-2 ms out-of-domain evidence gating and citation validation.",
    focusPoints: [
      "BM25 + bigram re-ranking over page-indexed arXiv papers",
      "Token-bucket TPM policing and TTFT latency modeling",
      "Zero-hallucination bracketed citation bounds checking",
    ],
    repoUrl: "https://github.com/simpsonr06/the-relay",
    caseStudyUrl: "/projects/the-relay/",
  },
  {
    id: "url-risk-analyser",
    title: "URL Risk Analyzer — Zero-Execution Phishing Triage",
    area: "Phishing & Infrastructure Telemetry",
    status: "Tested",
    summary:
      "SSRF-hardened REST service evaluating suspicious URLs via Shannon entropy, Levenshtein brand-impersonation scoring, and asynchronous RDAP domain-age telemetry without fetching untrusted targets.",
    focusPoints: [
      "38 automated tests covering heuristics, entropy, and SSRF defense",
      "Private/loopback IP blocking on external RDAP lookups",
      "SQLite WAL persistence with deterministic 0–100 risk scoring",
    ],
    repoUrl: "https://github.com/simpsonr06/url-risk-analyser",
    caseStudyUrl: "/projects/url-risk-analyzer/",
  },
  {
    id: "security-research-backlog",
    title: "Cybersecurity & AI Security Research Tracks",
    area: "Adversarial ML, Agent Security & Supply Chain",
    status: "Concept",
    summary:
      "Structured research backlog investigating six defensive problem spaces with strict reproducibility, leakage prevention, and false-positive/false-negative reporting standards.",
    focusPoints: [
      "Adversarial ML & AI-agent security boundaries",
      "Adaptive phishing detection & robust intrusion detection",
      "Automated API security testing & software supply-chain integrity",
    ],
  },
];

