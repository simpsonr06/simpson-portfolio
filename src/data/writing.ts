import type { WritingArticle } from "@/lib/types";

export const writingArticles: WritingArticle[] = [
  {
    slug: "deterministic-evidence-gating-in-voice-rag",
    title: "Deterministic Evidence Gating for Low-Latency Voice AI RAG",
    summary:
      "Engineering notes from The Relay on keeping out-of-domain refusals under 2 ms and enforcing page-bounded citation validation.",
    publishedAt: "Documented Note · The Relay",
    category: "AI & LLM Engineering",
    readingTime: "4 min read",
    tags: ["Voice AI", "RAG", "BM25", "Latency"],
    sections: [
      {
        heading: "Why Latency and Grounding Collide in Voice AI",
        paragraphs: [
          "In conversational voice agents, Time-to-First-Token (TTFT) above ~300 ms noticeably disrupts dialogue cadence. Sending every user query directly to a cloud LLM wastes both latency budget and token quota—especially when a query falls outside the indexed corpus.",
          "While building The Relay over three benchmark arXiv papers, Stage 3 deterministic evidence gating was introduced before generation: retrieved chunks must satisfy both a BM25 threshold (>= 10.0) and keyword overlap (>= 50%), with at most two bounded refinement attempts.",
        ],
      },
      {
        heading: "Sub-2 ms Local Refusal and Citation Bounds",
        paragraphs: [
          "When Stage 3 gating determines evidence is insufficient, the pipeline refuses locally in under 2 ms with zero LLM tokens consumed. For grounded queries, Stage 5 validates bracketed citations ([Paper, Page X]) against the exact page spans extracted by PyMuPDF.",
          "This separation keeps retrieval verification deterministic while allowing the serving simulator to model realistic token-bucket TPM policing and 10 ms chunk streaming.",
        ],
      },
    ],
    references: [
      { label: "The Relay Repository", url: "https://github.com/simpsonr06/the-relay" },
      { label: "Vaswani et al., Attention Is All You Need (arXiv:1706.03762)", url: "https://arxiv.org/abs/1706.03762" },
    ],
    relatedCaseStudy: "/projects/the-relay/",
  },
  {
    slug: "zero-execution-url-triage-and-ssrf-boundaries",
    title: "Zero-Execution URL Triage Without Opening SSRF Attack Surfaces",
    summary:
      "How URL Risk Analyzer scores phishing heuristics, Shannon entropy, and RDAP domain age without fetching untrusted target URLs.",
    publishedAt: "Documented Note · URL Risk Analyzer",
    category: "Cybersecurity",
    readingTime: "4 min read",
    tags: ["Cybersecurity", "SSRF", "RDAP", "FastAPI"],
    sections: [
      {
        heading: "Eliminating Outbound Target Execution",
        paragraphs: [
          "Naive URL scanners fetch user-supplied links from the backend server to inspect page HTML. That pattern immediately introduces Server-Side Request Forgery (SSRF) risks, redirect-chain abuse, and exposure to browser or parser exploits.",
          "URL Risk Analyzer enforces a strict zero-execution boundary: the server never makes outbound HTTP/S requests to submitted target URLs. All lexical, brand-impersonation (Levenshtein distance), and Shannon character entropy checks operate purely on parsed strings.",
        ],
      },
      {
        heading: "Hardening Asynchronous RDAP Lookups",
        paragraphs: [
          "When enriching domain registration age via authoritative RDAP registries, the validator rejects raw IP addresses, loopback hosts (127.0.0.1), link-local cloud metadata endpoints (169.254.169.254), and private subnets (10.0.0.0/8, 192.168.0.0/16).",
          "Combined with sliding-window rate limiting and 38 automated pytest checks, the API remains deterministic and isolated during triage.",
        ],
      },
    ],
    references: [
      { label: "URL Risk Analyzer Repository", url: "https://github.com/simpsonr06/url-risk-analyser" },
    ],
    relatedCaseStudy: "/projects/url-risk-analyzer/",
  },
  {
    slug: "cohort-selection-and-calibration-drift-in-clinical-ml",
    title: "Cohort Selection and Chronological Calibration Drift in Clinical ML",
    summary:
      "Lessons from auditing 5,000 IVF treatment cycles: why random splits hide prevalence shifts and cancelled cycles inflate ROC-AUC.",
    publishedAt: "Documented Note · IVF Insight",
    category: "Machine Learning",
    readingTime: "5 min read",
    tags: ["Machine Learning", "Calibration", "Evaluation", "Data Hygiene"],
    sections: [
      {
        heading: "Full-Cycle vs. Post-Transfer Conditioning",
        paragraphs: [
          "In retrospective clinical datasets, including cycles that never reached embryo transfer creates an artificial discrimination signal. In IVF Insight, Full-Cycle Random Forest ROC-AUC reached 0.903 largely due to 1,250 non-transfer cycles with zero transferred embryos.",
          "Conditioning strictly on the Embryo-Transfer cohort (N=3,750) revealed a more realistic Pre-Transfer discrimination of 0.728 [0.689, 0.765].",
        ],
      },
      {
        heading: "Why Chronological Holdouts Matter",
        paragraphs: [
          "Evaluating across a strict 2024-01-01 chronological cutoff uncovered a baseline prevalence shift from 61.8% in historical training data to 78.7% in holdout cycles, causing systematic underconfidence (CITL = +0.9371, E/O = 0.7971).",
          "Auditing calibration alongside discrimination—and barring post-transfer beta-HCG target leakage—is essential before drawing any exploratory conclusions.",
        ],
      },
    ],
    references: [
      { label: "IVF Insight Repository", url: "https://github.com/simpsonr06/ivf-insight" },
      { label: "Mendeley Data IVF Dataset (CC BY 4.0)", url: "https://doi.org/10.17632/hd8yy6gzc5.1" },
    ],
    relatedCaseStudy: "/projects/ivf-insight/",
  },
];

export function getArticleBySlug(slug: string): WritingArticle | undefined {
  return writingArticles.find((article) => article.slug === slug);
}

