import type { SkillCategory } from "@/lib/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    summary:
      "Defensive engineering, threat intelligence normalization, SSRF-hardened analysis, and exposure graph modeling.",
    capabilities: [
      "Application & API security hardening",
      "Threat intelligence & deterministic detection rules",
      "Phishing & URL heuristic / RDAP analysis",
      "Exposure path & blast-radius modeling",
    ],
    tools: ["Linux", "Burp Suite", "Nmap", "OWASP", "Wireshark"],
  },
  {
    id: "ai-llm",
    title: "AI & LLM Engineering",
    summary:
      "Grounded retrieval-augmented generation, deterministic evidence gating, citation validation, and latency-aware serving.",
    capabilities: [
      "Multi-stage agentic RAG pipelines",
      "BM25 retrieval & page-aware chunking",
      "TTFT / streaming latency simulation",
      "Automated citation & grounding verification",
    ],
    tools: ["Groq", "LangChain", "PyMuPDF", "Prompt Engineering"],
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    summary:
      "Statistical modeling, chronological validation, calibration drift diagnostics, and leakage-free feature engineering.",
    capabilities: [
      "Chronological holdout & bootstrap evaluation",
      "Calibration & suppression diagnostics",
      "Classification, ranking & tabular modeling",
      "Reproducible dataset hygiene & auditing",
    ],
    tools: ["Python", "Scikit-learn", "Statsmodels", "PyTorch", "Pandas", "NumPy"],
  },
  {
    id: "backend",
    title: "Backend Engineering",
    summary:
      "Typed REST APIs, asynchronous task orchestration, rate limiting, and resilient relational persistence.",
    capabilities: [
      "RESTful API design & schema validation",
      "Async concurrency & token-bucket rate limiting",
      "SQLite WAL & relational data modeling",
      "Automated unit & integration testing",
    ],
    tools: ["FastAPI", "Python", "Node.js", "PostgreSQL", "SQLite", "Pytest"],
  },
  {
    id: "frontend",
    title: "Frontend Engineering",
    summary:
      "Accessible, responsive, data-driven interfaces with strict TypeScript and clean component architecture.",
    capabilities: [
      "Next.js App Router & static export architecture",
      "Interactive graph & telemetry visualizations",
      "Responsive layout systems & accessibility",
      "Design token systems & purposeful motion",
    ],
    tools: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: "devops",
    title: "DevOps & Infrastructure",
    summary:
      "Containerized services, CI/CD pipelines, static deployment automation, and reproducible environments.",
    capabilities: [
      "Docker & multi-service compose setups",
      "GitHub Actions CI/CD & Pages deployment",
      "Dependency pinning & environment isolation",
      "Health/readiness probes & structured logging",
    ],
    tools: ["Docker", "Git", "GitHub Actions", "Vercel", "Bash", "PowerShell"],
  },
];

