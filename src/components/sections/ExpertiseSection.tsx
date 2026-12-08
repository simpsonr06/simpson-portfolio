"use client";

import { useState } from "react";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  CapabilityConstellation,
  type ConstellationNode,
} from "@/components/sections/CapabilityConstellation";

const CONSTELLATION_NODES: ConstellationNode[] = [
  {
    id: "cybersecurity",
    label: "Cybersecurity",
    shortLabel: "CYBERSECURITY",
    cluster: "Security",
    x: 110,
    y: 74,
    connectedTo: ["backend", "infrastructure", "research"],
    summary:
      "Defensive engineering, SSRF-hardened URL triage, RDAP domain telemetry, and exposure-graph modeling.",
    capabilities: [
      "Zero-execution phishing heuristics & private-subnet SSRF blocking",
      "Deterministic detection rules & OBSERVED vs INFERRED provenance",
    ],
    tools: ["OWASP", "Burp Suite", "Wireshark", "RDAP", "FastAPI"],
    relatedProjects: [
      { name: "Blue Force", href: "/projects/blue-force/" },
      { name: "URL Risk Analyzer", href: "/projects/url-risk-analyzer/" },
    ],
  },
  {
    id: "ai-ml",
    label: "AI / ML",
    shortLabel: "AI / ML",
    cluster: "AI & Data",
    x: 285,
    y: 62,
    connectedTo: ["data-science", "backend", "research"],
    summary:
      "Grounded retrieval-augmented generation, deterministic evidence gating, and predictive modeling pipelines.",
    capabilities: [
      "5-stage agentic RAG with <2 ms local out-of-domain refusal",
      "Citation bounds checking & Voice AI TTFT serving simulation",
    ],
    tools: ["Groq SDK", "PyMuPDF", "Rank-BM25", "Scikit-learn", "PyTorch"],
    relatedProjects: [
      { name: "The Relay", href: "/projects/the-relay/" },
      { name: "IVF Insight", href: "/projects/ivf-insight/" },
    ],
  },
  {
    id: "software-eng",
    label: "Software Engineering",
    shortLabel: "SOFTWARE ENG",
    cluster: "Systems",
    x: 455,
    y: 96,
    connectedTo: ["backend", "infrastructure"],
    summary:
      "Full-stack TypeScript, Next.js App Router, static-first architecture, and interactive data-driven interfaces.",
    capabilities: [
      "Static-export Next.js architectures & Three.js WebGL integration",
      "Strict TypeScript schemas & WCAG-aligned keyboard accessibility",
    ],
    tools: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Three.js"],
    relatedProjects: [
      { name: "Blue Force", href: "/projects/blue-force/" },
      { name: "All Projects", href: "/projects/" },
    ],
  },
  {
    id: "backend",
    label: "Backend Systems",
    shortLabel: "BACKEND",
    cluster: "Systems",
    x: 280,
    y: 168,
    connectedTo: ["cybersecurity", "ai-ml", "software-eng", "data-science", "infrastructure"],
    summary:
      "Typed REST APIs, async concurrency queues, rate limiting, and resilient relational persistence.",
    capabilities: [
      "AsyncIO concurrency & token-bucket TPM policing",
      "SQLite WAL persistence & automated pytest verification suites",
    ],
    tools: ["FastAPI", "Python", "SQLAlchemy", "PostgreSQL", "SQLite", "Pytest"],
    relatedProjects: [
      { name: "URL Risk Analyzer", href: "/projects/url-risk-analyzer/" },
      { name: "The Relay", href: "/projects/the-relay/" },
    ],
  },
  {
    id: "data-science",
    label: "Data Science",
    shortLabel: "DATA SCIENCE",
    cluster: "AI & Data",
    x: 120,
    y: 235,
    connectedTo: ["ai-ml", "backend", "research"],
    summary:
      "Forensic dataset reconciliation, chronological holdout evaluation, and calibration drift diagnostics.",
    capabilities: [
      "Cohort conditioning & target-leakage governance",
      "CITL calibration drift, VIF collinearity & bootstrap CI audits",
    ],
    tools: ["Pandas", "NumPy", "Statsmodels", "Scikit-learn"],
    relatedProjects: [{ name: "IVF Insight", href: "/projects/ivf-insight/" }],
  },
  {
    id: "research",
    label: "Research & Experimentation",
    shortLabel: "RESEARCH",
    cluster: "AI & Data",
    x: 295,
    y: 266,
    connectedTo: ["cybersecurity", "ai-ml", "data-science"],
    summary:
      "Reproducible empirical experiments distinguishing completed benchmarks from ongoing and proposed tracks.",
    capabilities: [
      "Canonical dataset reconciliation & latency/rate-limit profiling",
      "Transparent limitation reporting & negative-finding discipline",
    ],
    tools: ["Pytest", "Jupyter", "BibTeX", "Git"],
    relatedProjects: [{ name: "Research Archive", href: "/research/" }],
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    shortLabel: "INFRASTRUCTURE",
    cluster: "Systems",
    x: 455,
    y: 235,
    connectedTo: ["cybersecurity", "software-eng", "backend"],
    summary:
      "Containerized services, GitHub Actions CI/CD, and static GitHub Pages deployment automation.",
    capabilities: [
      "Docker & Compose packaging with persistent storage volumes",
      "Automated static export & basePath CI/CD workflows",
    ],
    tools: ["Docker", "GitHub Actions", "Git", "Vercel", "Linux"],
    relatedProjects: [
      { name: "URL Risk Analyzer", href: "/projects/url-risk-analyzer/" },
    ],
  },
];

export function ExpertiseSection() {
  const [selectedId, setSelectedId] = useState<string>("cybersecurity");

  return (
    <MotionSection
      id="expertise"
      className="border-b border-border bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03 / Capability Constellation"
          title="Connected technical domains"
          description="Explore how cybersecurity, applied AI, software architecture, and research reinforce each other across verified builds."
        />

        <CapabilityConstellation
          nodes={CONSTELLATION_NODES}
          activeId={selectedId}
          onSelect={setSelectedId}
        />
      </div>
    </MotionSection>
  );
}
