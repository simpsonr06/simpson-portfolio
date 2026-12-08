"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { HeroAtmosphere } from "@/components/hero/HeroAtmosphere";
import { profile } from "@/data/profile";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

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
      className="relative overflow-hidden border-b border-border bg-background py-24 sm:py-32 lg:py-36"
    >
      <HeroAtmosphere />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <motion.div
            {...fadeUp(0)}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
              {profile.name}
            </span>
            <span className="text-border" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              {profile.designation}
            </span>
            {profile.availability.enabled ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-accent"
                  aria-hidden="true"
                />
                {profile.availability.label}
              </span>
            ) : null}
          </motion.div>

          <motion.h1
            {...fadeUp(0.08)}
            className="mt-7 text-4xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-[68px] lg:leading-[1.06]"
          >
            {profile.headline[0]}
            <br />
            <span className="text-muted">{profile.headline[1]}</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="mt-7 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {profile.subheadline}
          </motion.p>

          <motion.div
            {...fadeUp(0.24)}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-[#04120c] transition-all hover:opacity-90"
            >
              Explore Projects
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface/90 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:bg-elevated"
            >
              <Mail className="h-4 w-4 text-muted" aria-hidden="true" />
              Contact
            </a>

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
        </div>
      </div>
    </section>
  );
}
