"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function CursorReticle() {
  const prefersReducedMotion = useReducedMotion();
  const [state, setState] = useState({
    visible: false,
    x: -100,
    y: -100,
    interactive: false,
  });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const onMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      setState({
        visible: true,
        x: e.clientX,
        y: e.clientY,
        interactive: Boolean(target?.closest("a, button, [role='tab'], input")),
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || !state.visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 hidden md:block"
      style={{
        transform: `translate3d(${state.x}px, ${state.y}px, 0)`,
      }}
    >
      <div
        className={`-translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-150 ${
          state.interactive
            ? "h-8 w-8 border-accent/70 bg-accent/5"
            : "h-5 w-5 border-cyan/40"
        }`}
      />
    </div>
  );
}
