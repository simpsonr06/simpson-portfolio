"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ConstellationNode {
  id: string;
  label: string;
  shortLabel: string;
  cluster: "Security" | "AI & Data" | "Systems";
  x: number;
  y: number;
  connectedTo: string[];
  summary: string;
  capabilities: string[];
  tools: string[];
  relatedProjects: Array<{ name: string; href: string }>;
}

interface CapabilityConstellationProps {
  nodes: ConstellationNode[];
  activeId: string;
  onSelect: (id: string) => void;
}

export function CapabilityConstellation({
  nodes,
  activeId,
  onSelect,
}: CapabilityConstellationProps) {
  const prefersReducedMotion = useReducedMotion();
  const active = nodes.find((n) => n.id === activeId) ?? nodes[0];

  const edges: Array<{ from: ConstellationNode; to: ConstellationNode; highlighted: boolean }> = [];
  const seen = new Set<string>();

  for (const node of nodes) {
    for (const targetId of node.connectedTo) {
      const key = [node.id, targetId].sort().join("--");
      if (seen.has(key)) continue;
      seen.add(key);
      const target = nodes.find((n) => n.id === targetId);
      if (!target) continue;
      const highlighted =
        node.id === activeId || target.id === activeId;
      edges.push({ from: node, to: target, highlighted });
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Interactive Constellation SVG + Accessible Node List */}
      <div className="rounded-xl border border-border bg-surface/80 p-4 sm:p-6 lg:col-span-7">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            Interactive Node Constellation
          </span>
          <span className="font-mono text-[10px] text-accent">
            Click or Tab nodes to inspect
          </span>
        </div>

        <svg
          viewBox="0 0 560 320"
          className="h-auto w-full"
          role="group"
          aria-label="Capability constellation graph"
        >
          {/* Edges */}
          {edges.map((edge) => (
            <line
              key={`${edge.from.id}-${edge.to.id}`}
              x1={edge.from.x}
              y1={edge.from.y}
              x2={edge.to.x}
              y2={edge.to.y}
              stroke={edge.highlighted ? "#10B981" : "#1E2622"}
              strokeOpacity={edge.highlighted ? 0.85 : 0.9}
              strokeWidth={edge.highlighted ? 1.8 : 1.1}
            />
          ))}

          {/* Interactive Nodes */}
          {nodes.map((node) => {
            const isSelected = node.id === activeId;
            const isLinked = active?.connectedTo.includes(node.id);
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`Select ${node.label} capability`}
                aria-pressed={isSelected}
                onClick={() => onSelect(node.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect(node.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                {isSelected && !prefersReducedMotion ? (
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r={22}
                    fill="none"
                    stroke="#10B981"
                    strokeOpacity={0.35}
                    strokeWidth={1.2}
                    initial={{ scale: 0.85, opacity: 0.3 }}
                    animate={{ scale: 1.1, opacity: 0.7 }}
                    transition={{
                      duration: 1.4,
                      repeat: Infinity,
                      repeatType: "reverse",
                    }}
                  />
                ) : null}

                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isSelected ? 12 : isLinked ? 9 : 7.5}
                  fill={isSelected ? "#10B981" : "#070908"}
                  stroke={
                    isSelected
                      ? "#10B981"
                      : isLinked
                        ? "#22D3EE"
                        : "#2D3832"
                  }
                  strokeWidth={isSelected ? 2 : 1.4}
                />
                <text
                  x={node.x}
                  y={node.y + 24}
                  textAnchor="middle"
                  fill={isSelected ? "#F5F7F5" : isLinked ? "#22D3EE" : "#929B94"}
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {node.shortLabel}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Accessible HTML Node Selector */}
        <div className="mt-4 flex flex-wrap gap-2 border-t border-border/80 pt-4">
          {nodes.map((node) => {
            const isSelected = node.id === activeId;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => onSelect(node.id)}
                aria-pressed={isSelected}
                className={cn(
                  "rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors",
                  isSelected
                    ? "border-accent bg-accent/15 text-accent"
                    : "border-border bg-background text-muted hover:border-[#2d3832] hover:text-foreground"
                )}
              >
                {node.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Capability Details Panel */}
      {active ? (
        <div className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6 sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                {active.cluster}
              </span>
              <span className="font-mono text-[11px] text-cyan">
                {active.connectedTo.length} connected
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

          <div className="mt-6 space-y-4 border-t border-border pt-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                Tools &amp; Stack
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

            {active.relatedProjects.length > 0 ? (
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  Verified Projects
                </p>
                <div className="mt-2 flex flex-wrap gap-3">
                  {active.relatedProjects.map((proj) => (
                    <Link
                      key={proj.href}
                      href={proj.href}
                      className="inline-flex items-center gap-1 font-mono text-xs text-accent transition-opacity hover:opacity-80"
                    >
                      {proj.name}
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
