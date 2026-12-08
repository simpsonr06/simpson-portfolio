"use client";

import { FileText, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { useContactModal } from "@/components/ui/ContactModal";
import { profile } from "@/data/profile";
import { assetPath } from "@/lib/utils";
import { MotionSection } from "@/components/ui/MotionSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ContactSection() {
  const { openContactModal } = useContactModal();

  return (
    <MotionSection id="contact" className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-surface p-8 sm:p-12">
          <SectionHeading
            index="06 / Contact"
            title="Collaborate or get in touch"
            description="Open to engineering roles, security research collaborations, and technical discussions."
          />

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Direct Channels
              </p>
              <p className="mt-1 text-sm text-muted">
                Reach out directly by email or phone, or connect via GitHub and
                LinkedIn.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={openContactModal}
                className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-[#04120c] transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact
              </button>

              {profile.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                >
                  {social.platform === "github" ? (
                    <GitHubIcon className="h-4 w-4" />
                  ) : (
                    <LinkedInIcon className="h-4 w-4" />
                  )}
                  {social.label}
                </a>
              ))}

              {profile.resumeUrl ? (
                <a
                  href={assetPath(profile.resumeUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Resume PDF
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
