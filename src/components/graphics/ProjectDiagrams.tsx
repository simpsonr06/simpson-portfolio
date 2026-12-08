"use client";

import { motion, useReducedMotion } from "framer-motion";

interface ProjectDiagramProps {
  projectId: string;
}

export function ProjectDiagram({ projectId }: ProjectDiagramProps) {
  const prefersReducedMotion = useReducedMotion();

  if (projectId === "blue-force") {
    return (
      <svg
        viewBox="0 0 360 190"
        className="h-full w-full"
        fill="none"
        role="img"
        aria-label="Blue Force exposure graph topology diagram"
      >
        <path
          d="M52 52 L148 92 L248 48 L308 110 M148 92 L236 146 L308 110"
          stroke="#1E2622"
          strokeWidth="1.4"
        />
        <path
          d="M52 52 L148 92 L236 146"
          stroke="#10B981"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        {[
          { x: 52, y: 52, label: "IDENTITY (35)", color: "#10B981" },
          { x: 148, y: 92, label: "EXPOSURE GRAPH", color: "#10B981" },
          { x: 248, y: 48, label: "CLOUD (7)", color: "#22D3EE" },
          { x: 236, y: 146, label: "INC-2026-0841", color: "#10B981" },
          { x: 308, y: 110, label: "INFERRED", color: "#22D3EE" },
        ].map((n, i) => (
          <g key={i}>
            <circle
              cx={n.x}
              cy={n.y}
              r="5.5"
              fill="#070908"
              stroke={n.color}
              strokeWidth="1.5"
            />
            <text
              x={n.x}
              y={n.y - 11}
              textAnchor="middle"
              fill="#929B94"
              fontSize="8"
              fontFamily="monospace"
            >
              {n.label}
            </text>
          </g>
        ))}
        <text x="16" y="176" fill="#10B981" fontSize="8" fontFamily="monospace">
          SYNTHETIC LUMEN DATA · OBSERVED vs INFERRED
        </text>
      </svg>
    );
  }

  if (projectId === "the-relay") {
    const stages = ["INTENT", "BM25", "GATE <2ms", "STREAM", "CITE"];
    return (
      <svg
        viewBox="0 0 360 190"
        className="h-full w-full"
        fill="none"
        role="img"
        aria-label="The Relay 5-stage agentic RAG pipeline diagram"
      >
        <line x1="34" y1="92" x2="326" y2="92" stroke="#1E2622" strokeWidth="1.5" />
        {!prefersReducedMotion ? (
          <motion.circle
            cy="92"
            r="3.2"
            fill="#22D3EE"
            animate={{ cx: [34, 326] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
          />
        ) : null}
        {stages.map((label, idx) => {
          const x = 36 + idx * 72;
          return (
            <g key={label}>
              <rect
                x={x - 24}
                y="72"
                width="48"
                height="40"
                rx="4"
                fill="#0D110F"
                stroke={idx === 2 ? "#10B981" : "#2D3832"}
                strokeWidth="1.2"
              />
              <text
                x={x}
                y="95"
                textAnchor="middle"
                fill={idx === 2 ? "#10B981" : "#F5F7F5"}
                fontSize="7.5"
                fontFamily="monospace"
              >
                {label}
              </text>
            </g>
          );
        })}
        <text x="16" y="172" fill="#929B94" fontSize="8" fontFamily="monospace">
          5-STAGE AGENTIC RAG · N=804 CANONICAL RECORDS
        </text>
      </svg>
    );
  }

  if (projectId === "ivf-insight") {
    return (
      <svg
        viewBox="0 0 360 190"
        className="h-full w-full"
        fill="none"
        role="img"
        aria-label="IVF Insight cohort split and chronological holdout diagram"
      >
        <rect x="20" y="70" width="90" height="44" rx="4" fill="#0D110F" stroke="#2D3832" />
        <text x="65" y="89" textAnchor="middle" fill="#F5F7F5" fontSize="8" fontFamily="monospace">
          FULL COHORT
        </text>
        <text x="65" y="102" textAnchor="middle" fill="#10B981" fontSize="8" fontFamily="monospace">
          N = 5,000
        </text>

        <path d="M110 92 L154 50 M110 92 L154 134" stroke="#2D3832" strokeWidth="1.2" />

        <rect x="154" y="28" width="96" height="40" rx="4" fill="#070908" stroke="#1E2622" />
        <text x="202" y="45" textAnchor="middle" fill="#929B94" fontSize="7.5" fontFamily="monospace">
          NON-TRANSFER
        </text>
        <text x="202" y="58" textAnchor="middle" fill="#929B94" fontSize="7.5" fontFamily="monospace">
          N = 1,250
        </text>

        <rect x="154" y="114" width="96" height="40" rx="4" fill="#0D110F" stroke="#10B981" />
        <text x="202" y="131" textAnchor="middle" fill="#F5F7F5" fontSize="7.5" fontFamily="monospace">
          TRANSFER
        </text>
        <text x="202" y="144" textAnchor="middle" fill="#10B981" fontSize="7.5" fontFamily="monospace">
          N = 3,750
        </text>

        <path d="M250 134 L276 134" stroke="#10B981" strokeWidth="1.2" />
        <rect x="276" y="114" width="68" height="40" rx="4" fill="#0D110F" stroke="#22D3EE" strokeOpacity="0.6" />
        <text x="310" y="131" textAnchor="middle" fill="#22D3EE" fontSize="7" fontFamily="monospace">
          HOLDOUT
        </text>
        <text x="310" y="144" textAnchor="middle" fill="#F5F7F5" fontSize="7.5" fontFamily="monospace">
          AUC 0.728
        </text>

        <text x="16" y="176" fill="#929B94" fontSize="8" fontFamily="monospace">
          CHRONOLOGICAL SPLIT 2024-01-01 · 45 TESTS
        </text>
      </svg>
    );
  }

  if (projectId === "threat-atlas") {
    return (
      <svg
        viewBox="0 0 360 190"
        className="h-full w-full"
        fill="none"
        role="img"
        aria-label="ThreatAtlas IOC and telemetry correlation diagram"
      >
        <path
          d="M58 124 L132 58 L220 108 L296 52 M132 58 L244 138"
          stroke="#10B981"
          strokeOpacity="0.4"
          strokeWidth="1.3"
        />
        {[
          { x: 58, y: 124, label: "FEED" },
          { x: 132, y: 58, label: "NORMALIZE" },
          { x: 220, y: 108, label: "ENRICH" },
          { x: 296, y: 52, label: "CORRELATE" },
          { x: 244, y: 138, label: "LAB TELEMETRY" },
        ].map((n, i) => (
          <g key={i}>
            <circle cx={n.x} cy={n.y} r="5" fill="#070908" stroke="#10B981" strokeWidth="1.4" />
            <text x={n.x} y={n.y - 10} textAnchor="middle" fill="#929B94" fontSize="7.5" fontFamily="monospace">
              {n.label}
            </text>
          </g>
        ))}
        <text x="16" y="176" fill="#929B94" fontSize="8" fontFamily="monospace">
          IOC MATCH = CONTEXT, NOT PROOF OF COMPROMISE
        </text>
      </svg>
    );
  }

  if (projectId === "url-risk-analyzer") {
    const steps = ["PARSE", "ENTROPY", "RDAP (SSRF-SAFE)", "SCORE"];
    return (
      <svg
        viewBox="0 0 360 190"
        className="h-full w-full"
        fill="none"
        role="img"
        aria-label="URL Risk Analyzer zero-execution pipeline diagram"
      >
        <line x1="28" y1="92" x2="332" y2="92" stroke="#1E2622" strokeWidth="1.5" />
        {steps.map((label, i) => {
          const x = 48 + i * 88;
          return (
            <g key={label}>
              <rect
                x={x - 36}
                y="72"
                width="72"
                height="40"
                rx="4"
                fill="#0D110F"
                stroke={i === 2 ? "#22D3EE" : "#10B981"}
                strokeOpacity="0.65"
              />
              <text x={x} y="95" textAnchor="middle" fill="#F5F7F5" fontSize="7" fontFamily="monospace">
                {label}
              </text>
            </g>
          );
        })}
        <text x="16" y="174" fill="#10B981" fontSize="8" fontFamily="monospace">
          ZERO-EXECUTION · PRIVATE SUBNETS BLOCKED · 38 TESTS
        </text>
      </svg>
    );
  }

  if (projectId === "aeris") {
    return (
      <svg
        viewBox="0 0 360 190"
        className="h-full w-full"
        fill="none"
        role="img"
        aria-label="AERIS modular biomedical research pipeline diagram"
      >
        <rect x="34" y="72" width="76" height="40" rx="4" fill="#0D110F" stroke="#2D3832" />
        <text x="72" y="95" textAnchor="middle" fill="#929B94" fontSize="8" fontFamily="monospace">
          CONFIGS
        </text>
        <line x1="110" y1="92" x2="142" y2="92" stroke="#10B981" strokeWidth="1.3" />
        <rect x="142" y="72" width="76" height="40" rx="4" fill="#0D110F" stroke="#10B981" strokeOpacity="0.6" />
        <text x="180" y="95" textAnchor="middle" fill="#F5F7F5" fontSize="8" fontFamily="monospace">
          PIPELINE
        </text>
        <line x1="218" y1="92" x2="250" y2="92" stroke="#10B981" strokeWidth="1.3" />
        <rect x="250" y="72" width="76" height="40" rx="4" fill="#0D110F" stroke="#22D3EE" strokeOpacity="0.5" />
        <text x="288" y="95" textAnchor="middle" fill="#22D3EE" fontSize="8" fontFamily="monospace">
          PYTEST QA
        </text>
        <text x="16" y="174" fill="#929B94" fontSize="8" fontFamily="monospace">
          BIOMEDICAL AI RESEARCH · PRIVATE REPOSITORY
        </text>
      </svg>
    );
  }

  // DataVault / default
  return (
    <svg
      viewBox="0 0 360 190"
      className="h-full w-full"
      fill="none"
      role="img"
      aria-label="DataVault access-control and storage boundary diagram"
    >
      <rect x="70" y="38" width="220" height="108" rx="6" stroke="#1E2622" strokeDasharray="4 4" />
      <rect x="120" y="64" width="120" height="56" rx="4" fill="#0D110F" stroke="#10B981" strokeOpacity="0.5" />
      <text x="180" y="90" textAnchor="middle" fill="#F5F7F5" fontSize="8" fontFamily="monospace">
        TRUST BOUNDARY
      </text>
      <text x="180" y="104" textAnchor="middle" fill="#929B94" fontSize="7.5" fontFamily="monospace">
        ACCESS GOVERNANCE
      </text>
      <text x="16" y="174" fill="#929B94" fontSize="8" fontFamily="monospace">
        CONCEPT ARCHITECTURE · PENDING IMPLEMENTATION
      </text>
    </svg>
  );
}
