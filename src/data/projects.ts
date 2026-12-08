import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    id: "blue-force",
    name: "Blue Force",
    summary: "Unified Security Intelligence Platform",
    description:
      "Modular prototype for security posture monitoring, identity and cloud exposure graph traversal, deterministic threat detection rules, and correlated incident timelines operating on synthetic telemetry.",
    domain: "Cybersecurity",
    status: "Prototype",
    stack: ["TypeScript", "React Flow", "Python", "FastAPI", "SQLAlchemy"],
    image: "/projects/blue-force.png",
    imageAlt: "Blue Force security overview dashboard showing posture metrics and telemetry stream",
    githubUrl: "https://github.com/simpsonr06/BlueForce",
    caseStudyUrl: "/projects/blue-force/",
    highlights: [
      "Interactive exposure graph modeling identities, credentials, channels, and cloud resources",
      "Deterministic rule engine separating observed telemetry from inferred provenance",
      "Read-only simulation architecture with human-approval-gated response recommendations",
    ],
    featured: true,
  },
  {
    id: "aeris",
    name: "AERIS",
    summary: "Biomedical AI Engineering Platform",
    description:
      "Research-grade biomedical AI engineering platform developed in a private research repository with modular configuration, structured verification tests, and reproducible evaluation workflows.",
    domain: "Biomedical AI",
    status: "In development",
    stack: ["Python", "Pytest", "Research Pipelines"],
    highlights: [
      "Private research repository — source code and internal specifications are not publicly exposed",
      "Structured configuration management and unit/integration test scaffolding",
    ],
    visibilityNote: "Private research repository",
    featured: true,
  },
  {
    id: "threat-atlas",
    name: "ThreatAtlas",
    summary: "Unified Cyber Threat Intelligence & Detection Platform",
    description:
      "Security-engineering platform for collecting, normalizing, enriching, and correlating public threat intelligence feeds against authorized lab telemetry.",
    domain: "Threat Intelligence",
    status: "Prototype",
    stack: ["Python", "FastAPI", "SQLite", "Pytest"],
    githubUrl: "https://github.com/simpsonr06/ThreatAtlas",
    highlights: [
      "Lightweight FastAPI service with liveness and readiness health probes",
      "SQLite persistence and automated test suite for local verification",
      "Designed around strict evidence discipline: IOC matches treated as context, not proof",
    ],
    featured: true,
  },
  {
    id: "data-vault",
    name: "DataVault",
    summary: "Secure Data Governance & Storage Architecture",
    description:
      "Early-stage architectural concept exploring encrypted storage boundaries, access-control auditing, and verifiable data lifecycle management.",
    domain: "Data & Security Systems",
    status: "Concept",
    stack: ["Architecture", "Access Control", "Cryptography"],
    highlights: [
      "Explicit placeholder — repository and implementation artifacts are pending publication",
    ],
    visibilityNote: "Concept placeholder",
    featured: true,
  },
  {
    id: "ivf-insight",
    name: "IVF Insight",
    summary: "Clinical Data Analysis & Predictive Modelling",
    description:
      "Reproducible retrospective investigation of 5,000 IVF treatment cycles evaluating cohort selection effects, multivariable suppression, and chronological holdout calibration drift.",
    domain: "Clinical ML & Data Science",
    status: "Tested",
    stack: ["Python", "Scikit-learn", "Statsmodels", "FastAPI", "React", "TypeScript"],
    githubUrl: "https://github.com/simpsonr06/ivf-insight",
    caseStudyUrl: "/projects/ivf-insight/",
    highlights: [
      "45 automated tests passing across data reconciliation, API, and modeling pipelines",
      "Strict chronological holdout evaluation (2024-01-01 cutoff) with bootstrap confidence intervals",
      "Target-leakage governance and full academic monograph documentation",
    ],
    featured: true,
  },
  {
    id: "print-it",
    name: "PRINT IT",
    summary: "Full-Stack E-Commerce & Order Management Platform",
    description:
      "Production-deployed custom print storefront and administrative operations platform featuring catalogue browsing, cart and checkout flows, and an order management dashboard.",
    domain: "Full-Stack Engineering",
    status: "Deployed",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    image: "/projects/print-it.png",
    imageAlt: "PRINT IT storefront hero and custom print catalogue interface",
    liveUrl: "https://print-it-henna.vercel.app",
    highlights: [
      "Deployed live on Vercel with responsive storefront and admin workflows",
      "Verified across desktop and mobile viewports with end-to-end UI inspection",
    ],
    visibilityNote: "Private repository · Live deployment public",
    featured: true,
  },
];

