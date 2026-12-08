"use client";

import { motion, useReducedMotion } from "framer-motion";

interface DomainVisualProps {
  variant:
    | "cybersecurity"
    | "ai-llm"
    | "machine-learning"
    | "backend"
    | "frontend"
    | "devops"
    | "research";
}

export function DomainVisual({ variant }: DomainVisualProps) {
  const prefersReducedMotion = useReducedMotion();

  if (variant === "cybersecurity") {
    return (
      <svg
        viewBox="0 0 220 56"
        className="h-12 w-full"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M20 28 L72 14 L126 38 L178 18 L204 28"
          stroke="#242B26"
          strokeWidth="1.25"
        />
        <path
          d="M72 14 L178 18 M20 28 L126 38"
          stroke="#10B981"
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        {[
          { cx: 20, cy: 28 },
          { cx: 72, cy: 14 },
          { cx: 126, cy: 38 },
          { cx: 178, cy: 18 },
          { cx: 204, cy: 28 },
        ].map((node, i) => (
          <motion.circle
            key={i}
            cx={node.cx}
            cy={node.cy}
            r={i === 2 ? 4.5 : 3.2}
            fill={i === 2 ? "#10B981" : "#171D19"}
            stroke="#10B981"
            strokeWidth="1.2"
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: [0.6, 1, 0.6] }
            }
            transition={{
              duration: 2.6,
              repeat: Infinity,
              delay: i * 0.35,
            }}
          />
        ))}
      </svg>
    );
  }

  if (variant === "ai-llm" || variant === "machine-learning") {
    return (
      <svg
        viewBox="0 0 220 56"
        className="h-12 w-full"
        fill="none"
        aria-hidden="true"
      >
        {/* Neural layers */}
        {[14, 28, 42].map((y1, i) =>
          [18, 38].map((y2, j) => (
            <line
              key={`a-${i}-${j}`}
              x1="36"
              y1={y1}
              x2="110"
              y2={y2}
              stroke="#242B26"
              strokeWidth="1"
            />
          ))
        )}
        {[18, 38].map((y1, i) =>
          [14, 28, 42].map((y2, j) => (
            <line
              key={`b-${i}-${j}`}
              x1="110"
              y1={y1}
              x2="184"
              y2={y2}
              stroke="#10B981"
              strokeOpacity="0.28"
              strokeWidth="1"
            />
          ))
        )}
        {[14, 28, 42].map((y, i) => (
          <circle
            key={`l1-${i}`}
            cx="36"
            cy={y}
            r="3"
            fill="#171D19"
            stroke="#929B94"
            strokeWidth="1"
          />
        ))}
        {[18, 38].map((y, i) => (
          <motion.circle
            key={`l2-${i}`}
            cx="110"
            cy={y}
            r="3.8"
            fill="#10B981"
            animate={
              prefersReducedMotion ? undefined : { scale: [1, 1.2, 1] }
            }
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.5 }}
          />
        ))}
        {[14, 28, 42].map((y, i) => (
          <circle
            key={`l3-${i}`}
            cx="184"
            cy={y}
            r="3"
            fill="#171D19"
            stroke="#10B981"
            strokeWidth="1.2"
          />
        ))}
      </svg>
    );
  }

  if (variant === "backend") {
    return (
      <svg
        viewBox="0 0 220 56"
        className="h-12 w-full"
        fill="none"
        aria-hidden="true"
      >
        <rect x="14" y="18" width="44" height="20" rx="4" stroke="#242B26" fill="#090B0A" />
        <rect x="88" y="18" width="44" height="20" rx="4" stroke="#10B981" strokeOpacity="0.55" fill="#090B0A" />
        <rect x="162" y="18" width="44" height="20" rx="4" stroke="#242B26" fill="#090B0A" />
        <line x1="58" y1="28" x2="88" y2="28" stroke="#10B981" strokeWidth="1.2" />
        <line x1="132" y1="28" x2="162" y2="28" stroke="#10B981" strokeWidth="1.2" />
        {!prefersReducedMotion ? (
          <motion.circle
            cy="28"
            r="2.5"
            fill="#10B981"
            animate={{ cx: [60, 86, 134, 160] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
          />
        ) : null}
      </svg>
    );
  }

  if (variant === "devops" || variant === "frontend") {
    return (
      <svg
        viewBox="0 0 220 56"
        className="h-12 w-full"
        fill="none"
        aria-hidden="true"
      >
        <line x1="20" y1="28" x2="200" y2="28" stroke="#242B26" strokeWidth="1.5" />
        {[28, 82, 136, 190].map((cx, i) => (
          <g key={i}>
            <circle
              cx={cx}
              cy="28"
              r="7"
              fill="#090B0A"
              stroke={i < 3 ? "#10B981" : "#323C35"}
              strokeWidth="1.3"
            />
            <circle
              cx={cx}
              cy="28"
              r="2.5"
              fill={i < 3 ? "#10B981" : "#929B94"}
            />
          </g>
        ))}
      </svg>
    );
  }

  // Research topic graph
  return (
    <svg
      viewBox="0 0 360 72"
      className="h-16 w-full"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M24 44 L96 18 L180 48 L264 20 L336 42 M96 18 L264 20 M24 44 L180 48"
        stroke="#242B26"
        strokeWidth="1.2"
      />
      <path
        d="M96 18 L180 48 L264 20"
        stroke="#10B981"
        strokeOpacity="0.4"
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />
      {[
        { cx: 24, cy: 44, active: false },
        { cx: 96, cy: 18, active: true },
        { cx: 180, cy: 48, active: true },
        { cx: 264, cy: 20, active: true },
        { cx: 336, cy: 42, active: false },
      ].map((pt, i) => (
        <circle
          key={i}
          cx={pt.cx}
          cy={pt.cy}
          r={pt.active ? 4.5 : 3.5}
          fill={pt.active ? "#10B981" : "#171D19"}
          stroke="#10B981"
          strokeWidth="1.2"
        />
      ))}
    </svg>
  );
}

