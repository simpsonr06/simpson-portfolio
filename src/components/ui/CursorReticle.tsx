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
    label: "",
  });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest("a, button, [role='tab'], input");
      const cursorLabel =
        target?.closest("[data-cursor]")?.getAttribute("data-cursor") ?? "";
      setState({
        visible: true,
        x: e.clientX,
        y: e.clientY,
        interactive: Boolean(interactiveEl),
        label: cursorLabel,
      });
    };

    const onLeave = () => {
      setState((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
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
          state.interactive || state.label
            ? "h-8 w-8 border-accent/75 bg-accent/5"
            : "h-5 w-5 border-cyan/40"
        }`}
      />
      {state.label ? (
        <span className="ml-5 -mt-1 inline-block rounded border border-border bg-surface/95 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-accent">
          {state.label}
        </span>
      ) : null}
    </div>
  );
}
