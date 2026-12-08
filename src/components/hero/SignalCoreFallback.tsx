"use client";

export function SignalCoreFallback() {
  return (
    <div
      className="pointer-events-none relative flex h-full w-full items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute h-[420px] w-[420px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at center, rgba(16, 185, 129, 0.36) 0%, rgba(34, 211, 238, 0.12) 45%, transparent 72%)",
        }}
      />
      <svg
        viewBox="0 0 420 420"
        className="h-[300px] w-[300px] sm:h-[380px] sm:w-[380px]"
        fill="none"
      >
        <circle
          cx="210"
          cy="210"
          r="160"
          stroke="#1E2622"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="168"
          ry="74"
          transform="rotate(-24 210 210)"
          stroke="#10B981"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="154"
          ry="68"
          transform="rotate(32 210 210)"
          stroke="#22D3EE"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        <polygon
          points="210,120 288,165 288,255 210,300 132,255 132,165"
          stroke="#10B981"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          fill="#10B981"
          fillOpacity="0.04"
        />
        <circle cx="210" cy="210" r="22" fill="#0D110F" stroke="#10B981" strokeWidth="1.5" />
        <circle cx="210" cy="210" r="6" fill="#10B981" />

        {/* 4 Domain Nodes */}
        {[
          { cx: 210, cy: 50, color: "#10B981" },
          { cx: 368, cy: 210, color: "#22D3EE" },
          { cx: 210, cy: 370, color: "#10B981" },
          { cx: 52, cy: 210, color: "#22D3EE" },
        ].map((node, i) => (
          <g key={i}>
            <line
              x1="210"
              y1="210"
              x2={node.cx}
              y2={node.cy}
              stroke={node.color}
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <circle cx={node.cx} cy={node.cy} r="5" fill="#070908" stroke={node.color} strokeWidth="1.5" />
          </g>
        ))}
      </svg>
    </div>
  );
}
