import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CursorReticle } from "@/components/ui/CursorReticle";
import { ContactModalProvider } from "@/components/ui/ContactModal";
import { UniverseBackdrop } from "@/components/ui/UniverseBackdrop";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://simpsonr06.github.io/simpson-portfolio";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Simpson R. — Multidisciplinary Engineer",
    template: "%s | Simpson R.",
  },
  description:
    "Personal engineering portfolio of Simpson R. — Cybersecurity, Artificial Intelligence, Machine Learning, Backend, and Full-Stack Software Engineering.",
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "./",
    title: "Simpson R. — Multidisciplinary Engineer",
    description:
      "Engineering across disciplines. Building beyond boundaries. Portfolio covering cybersecurity, AI/ML, and software engineering.",
    siteName: "Simpson R. Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Simpson R. — Multidisciplinary Engineer",
    description:
      "Cybersecurity, Artificial Intelligence, Machine Learning, and Software Engineering portfolio.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ContactModalProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-[#04120c]"
          >
            Skip to content
          </a>
          <Navbar />
          <UniverseBackdrop />
          <CursorReticle />
          <main id="main-content" className="relative z-10 flex-1">
            {children}
          </main>
          <Footer />
        </ContactModalProvider>
      </body>
    </html>
  );
}
