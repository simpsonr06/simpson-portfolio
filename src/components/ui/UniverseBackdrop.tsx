export function UniverseBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle architectural grid */}
      <div className="signal-grid-bg absolute inset-0 opacity-35" />

      {/* Depth-separated atmospheric lighting */}
      <div
        className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full opacity-15 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.35) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 right-1/5 h-[420px] w-[420px] rounded-full opacity-10 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(34, 211, 238, 0.3) 0%, transparent 72%)",
        }}
      />

      {/* Restrained static star/node field */}
      <svg
        viewBox="0 0 1440 900"
        className="h-full w-full opacity-25"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        {[
          { x: 140, y: 160, r: 1.2, c: "#10B981" },
          { x: 320, y: 420, r: 1, c: "#929B94" },
          { x: 540, y: 210, r: 1.3, c: "#22D3EE" },
          { x: 780, y: 640, r: 1, c: "#929B94" },
          { x: 980, y: 140, r: 1.2, c: "#10B981" },
          { x: 1180, y: 480, r: 1.4, c: "#22D3EE" },
          { x: 1320, y: 260, r: 1, c: "#929B94" },
          { x: 240, y: 740, r: 1.2, c: "#10B981" },
          { x: 640, y: 820, r: 1, c: "#929B94" },
          { x: 1080, y: 760, r: 1.2, c: "#10B981" },
        ].map((star, idx) => (
          <circle
            key={idx}
            cx={star.x}
            cy={star.y}
            r={star.r}
            fill={star.c}
          />
        ))}
      </svg>
    </div>
  );
}
