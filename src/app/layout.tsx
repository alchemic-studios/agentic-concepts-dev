import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { THEME_FOUC_SCRIPT } from "@concepts-run/kit";
import { ConceptsFooter, ProgressProvider } from "@concepts-run/kit/ui";
import { AgenticHeader } from "@/components/AgenticHeader";
import { COURSES } from "@/data/curriculum";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: "Agentic Concepts — Interactive Guide to AI Agents",
    template: "%s · Agentic Concepts",
  },
  description:
    "Build systems intuition for AI agents visually in the browser — from tool-use loops and context engineering to sandboxes, evals, and multi-agent orchestration.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-concepts-site="agentic"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: THEME_FOUC_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col">
        <ProgressProvider
          storageKey="agentic-concepts-progress-v1"
          courses={COURSES}
        >
          <AgenticHeader />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <ConceptsFooter
            site="agentic"
            middleColumnTitle="Five-Course Path"
            middleColumnContent={
              <ul className="space-y-2 text-sm">
                {COURSES.map((course) => (
                  <li key={course.id}>
                    <a
                      href={`#${course.slug}`}
                      className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--brand-accent)]"
                    >
                      <span className="font-mono text-xs text-[var(--ink-muted)]">
                        0{course.number}
                      </span>{" "}
                      {course.shortTitle}
                    </a>
                  </li>
                ))}
              </ul>
            }
          />
        </ProgressProvider>
      </body>
    </html>
  );
}
