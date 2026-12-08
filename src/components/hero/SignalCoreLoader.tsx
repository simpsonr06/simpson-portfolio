"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { SignalCoreFallback } from "@/components/hero/SignalCoreFallback";

const SignalCoreCanvas = dynamic(
  () =>
    import("@/components/hero/SignalCoreCanvas").then(
      (mod) => mod.SignalCoreCanvas
    ),
  {
    ssr: false,
    loading: () => <SignalCoreFallback />,
  }
);

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function hasWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function SignalCoreLoader() {
  const prefersReducedMotion = useReducedMotion();
  const [enableWebGL, setEnableWebGL] = useState(false);

  useEffect(() => {
    const check = () => {
      const isDesktop = window.innerWidth >= 768;
      setEnableWebGL(isDesktop && !prefersReducedMotion && hasWebGLSupport());
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [prefersReducedMotion]);

  if (!enableWebGL) {
    return <SignalCoreFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<SignalCoreFallback />}>
      <SignalCoreCanvas />
    </WebGLErrorBoundary>
  );
}
