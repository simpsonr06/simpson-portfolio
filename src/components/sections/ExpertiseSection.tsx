"use client";

import { useState } from "react";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

interface CapabilityNode {
  id: string;
  label: string;
  cluster: "Security" | "AI & ML" | "Engineering";
  summary: string;
  connectedTo: string[];
  tools: string[];
  capabilities: string[];
}

const CAPABILITY_NODES: CapabilityNode[] = [
  {
    id: "appsec",
    label: "Application Security",
    cluster: "Security",
    summary: "SSRF defense, input sanitization, DOM XSS mitigation, and API rate limiting.",
    connectedTo: ["netsec", "threat-intel", "backend"],
    tools: ["OWASP", "Burp Suite", "FastAPI", "Pytest"],
    capabilities: [
      "Zero-execution URL validation & private-subnet blocking",
      "Sliding-window API rate limiting & schema enforcement",
    ],
  },
  {
    id: "netsec",
    label: "Network Security",
    cluster: "Security",
    summary: "Protocol telemetry inspection, exposure-path modeling, and defensive traffic analysis.",
    connectedTo: ["appsec", "threat-intel", "devops"],
    tools: ["Wireshark", "Nmap", "Linux"],
    capabilities: [
      "Identity-to-cloud blast-radius graph traversal",
      "Packet & endpoint telemetry inspection",
    ],
  },
  {
    id: "threat-intel",
    label: "Threat Intelligence",
    cluster: "Security",
    summary: "IOC normalization, RDAP domain telemetry, and deterministic detection rules.",
    connectedTo: ["appsec", "netsec", "ai-llm"],
    tools: ["RDAP", "SQLite WAL", "Python"],
    capabilities: [
      "OBSERVED vs INFERRED provenance separation",
      "Explainable rule scoring without black-box claims",
    ],
  },
  {
    id: "ai-llm",
    label: "AI / LLM Engineering",
    cluster: "AI & ML",
    summary: "Grounded RAG pipelines, deterministic evidence gating, and latency-aware serving.",
    connectedTo: ["ml", "backend", "threat-intel"],
    tools: ["Groq SDK", "PyMuPDF", "Rank-BM25", "LangChain"],
    capabilities: [
      "Sub-2 ms Stage 3 local evidence refusal",
      "Page-bounded citation validation & TTFT simulation",
    ],
  },
  {
    id: "ml",
    label: "Machine Learning",
    cluster: "AI & ML",
    summary: "Chronological holdout evaluation, calibration drift diagnostics, and statistical auditing.",
    connectedTo: ["ai-llm", "backend"],
    tools: ["Scikit-learn", "Statsmodels", "PyTorch", "Pandas"],
    capabilities: [
      "Cohort conditioning & target-leakage prevention",
      "CITL calibration drift & bootstrap CI evaluation",
    ],
  },
  {
    id: "backend",
    label: "Backend Engineering",
    cluster: "Engineering",
    summary: "Typed REST APIs, async concurrency queues, and relational persistence.",
    connectedTo: ["appsec", "ai-llm", "ml", "frontend", "devops"],
    tools: ["FastAPI", "Python", "SQLAlchemy", "PostgreSQL", "SQLite"],
    capabilities: [
      "AsyncIO concurrency & token-bucket TPM policing",
      "Automated pytest integration & contract suites",
    ],
  },
  {
    id: "frontend",
    label: "Frontend Engineering",
    cluster: "Engineering",
    summary: "Static-first Next.js App Router, strict TypeScript, WebGL, and accessible UI systems.",
    connectedTo: ["backend", "devops"],
    tools: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Three.js", "GSAP"],
    capabilities: [
      "Interactive topology graphs & custom SVG diagrams",
      "Reduced-motion & WCAG-aligned keyboard navigation",
    ],
  },
  {
    id: "devops",
    label: "DevOps / Infrastructure",
    cluster: "Engineering",
    summary: "Containerized services, GitHub Actions CI/CD, and static Pages deployments.",
    connectedTo: ["netsec", "backend", "frontend"],
    tools: ["Docker", "GitHub Actions", "Git", "Vercel"],
    capabilities: [
      "Reproducible Docker Compose & health/readiness probes",
      "Automated static export & basePath workflows",
    ],
  },
];

export function ExpertiseSection() {
  const [selectedId, setSelectedId] = useState<string>("appsec");
  const active =
    CAPABILITY_NODES.find((n) => n.id === selectedId) ?? CAPABILITY_NODES[0];

  return (
    <MotionSection
      id="expertise"
      className="border-b border-border bg-background py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03 / Capability Map"
          title="Connected technical domains"
          description="Select a domain to inspect its connected engineering disciplines, verified capabilities, and core tooling."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Interactive Domain Selector Grid */}
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {CAPABILITY_NODES.map((node) => {
              const isSelected = node.id === active?.id;
              const isConnected = active?.connectedTo.includes(node.id);
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  aria-pressed={isSelected}
                  className={cn(
                    "flex flex-col justify-between rounded-lg border p-4 text-left transition-all",
                    isSelected
                      ? "border-accent bg-elevated"
                      : isConnected
                        ? "border-cyan/40 bg-surface hover:border-cyan/70"
                        : "border-border bg-surface/60 hover:border-[#2d3832]"
                  )}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                      {node.cluster}
                    </span>
                    {isSelected ? (
                      <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                    ) : isConnected ? (
                      <span className="font-mono text-[10px] text-cyan">
                        linked
                      </span>
                    ) : null}
                  </div>
                  <span className="mt-2 text-sm font-semibold text-foreground">
                    {node.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Domain Instrumentation Panel */}
          {active ? (
            <div className="flex flex-col justify-between rounded-lg border border-border bg-surface p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                    {active.cluster} Domain
                  </span>
                  <span className="font-mono text-[11px] text-cyan">
                    {active.connectedTo.length} connected nodes
                  </span>
                </div>

                <h3 className="mt-3 text-2xl font-semibold text-foreground">
                  {active.label}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {active.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-border/80 pt-5">
                  {active.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2 text-xs leading-relaxed text-foreground/90"
                    >
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-border pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  Core Tooling
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {active.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </MotionSection>
  );
}
