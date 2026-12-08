"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { useContactModal } from "@/components/ui/ContactModal";
import { profile } from "@/data/profile";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects/", label: "Projects" },
  { href: "/writing/", label: "Writing" },
  { href: "/research/", label: "Research" },
  { href: "/shelf/", label: "Shelf" },
  { href: "/about/", label: "About" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const { openContactModal } = useContactModal();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface/70">
      {/* Subtle procedural signal horizon graphic */}
      <svg
        viewBox="0 0 1200 180"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 w-full opacity-25"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 120 Q300 40 600 100 T1200 70"
          stroke="#10B981"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <path
          d="M0 140 Q360 70 720 125 T1200 95"
          stroke="#22D3EE"
          strokeOpacity="0.25"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
      </svg>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-12 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
              {profile.brand} · SIGNAL
            </p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
              LET&apos;S BUILD SOMETHING MEANINGFUL.
            </h2>
          </div>

          <button
            type="button"
            onClick={openContactModal}
            className="self-start rounded-md bg-accent px-5 py-2.5 font-mono text-xs font-medium text-[#04120c] transition-opacity hover:opacity-90 md:self-end"
          >
            Get in Touch
          </button>
        </div>

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <p className="text-xs text-muted">
            {profile.designation} · Cybersecurity, AI &amp; Software Engineering
          </p>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={openContactModal}
                  className="transition-colors hover:text-foreground"
                >
                  Contact
                </button>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-muted">
            © {year} {profile.name}. Built with Next.js, TypeScript &amp; Three.js.
          </p>

          <div className="flex items-center gap-4">
            {profile.socialLinks.map((item) => (
              <a
                key={item.platform}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-accent"
              >
                {item.platform === "github" ? (
                  <GitHubIcon className="h-3.5 w-3.5" />
                ) : (
                  <LinkedInIcon className="h-3.5 w-3.5" />
                )}
                <span>{item.label}</span>
              </a>
            ))}

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-muted transition-colors hover:border-accent/50 hover:text-foreground"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
