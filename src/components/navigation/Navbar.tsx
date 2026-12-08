"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "framer-motion";
import { FileText, Menu, X } from "lucide-react";
import { useContactModal } from "@/components/ui/ContactModal";
import { profile } from "@/data/profile";
import { assetPath, cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/projects/", label: "Projects" },
  { href: "/writing/", label: "Writing" },
  { href: "/research/", label: "Research" },
  { href: "/shelf/", label: "Shelf" },
  { href: "/about/", label: "About" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openContactModal } = useContactModal();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "";
    return pathname?.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-xl border border-border/80 bg-surface/80 shadow-lg backdrop-blur-md">
        <motion.div
          className="h-[2px] w-full origin-left bg-accent/80 motion-reduce:hidden"
          style={{ scaleX }}
          aria-hidden="true"
        />
        <nav
          aria-label="Primary navigation"
          className="flex h-14 items-center justify-between px-4 sm:px-5"
        >
          <Link
            href="/"
            className="font-mono text-sm font-semibold tracking-[0.16em] text-foreground transition-colors hover:text-accent"
          >
            {profile.brand}
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-md px-3 py-1.5 text-sm transition-colors",
                      active
                        ? "bg-elevated text-foreground"
                        : "text-muted hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {profile.resumeUrl ? (
            <div className="hidden items-center gap-3 md:flex">
              <a
                href={assetPath(profile.resumeUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border bg-background/80 px-3.5 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Resume
              </a>
            </div>
          ) : (
            <div className="hidden items-center gap-3 md:flex">
              <button
                type="button"
                onClick={openContactModal}
                className="inline-flex items-center gap-2 rounded-md border border-border bg-background/80 px-3.5 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                Connect
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background/80 text-foreground transition-colors hover:border-accent/50 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </nav>

        {mobileOpen ? (
          <div
            id="mobile-nav-menu"
            className="border-t border-border bg-surface/95 px-4 py-4 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const active = isRouteActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "block rounded-md px-3 py-2 text-sm transition-colors",
                        active
                          ? "bg-elevated text-accent"
                          : "text-muted hover:bg-elevated/60 hover:text-foreground"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 border-t border-border pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openContactModal();
                }}
                className="inline-flex w-full items-center justify-center rounded-md border border-border bg-elevated px-4 py-2 font-mono text-xs text-foreground transition-colors hover:border-accent/50 hover:text-accent"
              >
                Connect
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
