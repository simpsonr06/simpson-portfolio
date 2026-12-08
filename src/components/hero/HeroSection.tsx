"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { SignalCoreLoader } from "@/components/hero/SignalCoreLoader";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useContactModal } from "@/components/ui/ContactModal";
import { profile } from "@/data/profile";

const SIGNAL_DOMAINS = [
  { label: "CYBERSECURITY", href: "/projects/" },
  { label: "AI SYSTEMS", href: "/research/" },
  { label: "SOFTWARE ENGINEERING", href: "#expertise" },
  { label: "RESEARCH", href: "/writing/" },
] as const;

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const { openContactModal } = useContactModal();

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.55,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section
      id="home"
      className="signal-grid-bg relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden border-b border-border bg-background py-16 sm:py-20"
    >
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 h-[460px] w-[460px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.35) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <motion.div
            {...fadeUp(0)}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
              {profile.brand}
            </span>
            <span className="text-border" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
              {profile.designation}
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.08)}
            className="mt-6 text-4xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-[66px] lg:leading-[1.04]"
          >
            {profile.headline[0]}
            <br />
            <span className="text-muted">{profile.headline[1]}</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.subheadline}
          </motion.p>

          <motion.div
            {...fadeUp(0.24)}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <Link
                href="/projects/"
                data-cursor="OPEN"
                className="group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-[#04120c] transition-all hover:opacity-90"
              >
                Explore Projects
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </MagneticButton>

            <button
              type="button"
              onClick={openContactModal}
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface/90 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:bg-elevated"
            >
              <Mail className="h-4 w-4 text-muted" aria-hidden="true" />
              Contact
            </button>

            <div className="flex items-center gap-2 sm:ml-2">
              {profile.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} profile`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface/90 text-muted transition-colors hover:border-accent/50 hover:text-foreground"
                >
                  {social.platform === "github" ? (
                    <GitHubIcon className="h-4 w-4" />
                  ) : (
                    <LinkedInIcon className="h-4 w-4" />
                  )}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            {...fadeUp(0.32)}
            className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/80 pt-5"
          >
            {SIGNAL_DOMAINS.map((domain, idx) => (
              <Link
                key={domain.label}
                href={domain.href}
                className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-muted transition-colors hover:text-foreground"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    idx % 2 === 0 ? "bg-accent" : "bg-cyan"
                  }`}
                  aria-hidden="true"
                />
                {domain.label}
              </Link>
            ))}
          </motion.div>
        </div>

        <div className="relative h-[320px] sm:h-[380px] lg:col-span-5 lg:h-[480px]">
          <SignalCoreLoader />
        </div>
      </div>
    </section>
  );
}
