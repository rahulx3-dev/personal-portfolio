import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutContent } from "@/data/about";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: siteConfig.name.trim()
    ? `About | ${siteConfig.name}`
    : "About | Personal Portfolio",
  description:
    "Background, interests, education, and problem-solving approach.",
};

export default function AboutPage() {
  const hasTextSections = Boolean(
    aboutContent.introduction.trim() ||
      aboutContent.educationSummary?.trim() ||
      aboutContent.problemSolvingApproach.trim()
  );

  const listSections = [
    {
      title: "Professional Interests",
      items: aboutContent.professionalInterests,
    },
    {
      title: "Technical Interests",
      items: aboutContent.technicalInterests,
    },
    {
      title: "Areas to Explore Next",
      items: aboutContent.exploringNext,
    },
  ].filter((section) => section.items.length > 0);

  const hasAnyContent = hasTextSections || listSections.length > 0;

  return (
    <PageContainer className="space-y-12 border-x border-border py-12 sm:py-16">
      <header className="max-w-2xl space-y-3 border-b border-border pb-6">
        <h1 className="font-display text-4xl uppercase tracking-tight text-display-cream sm:text-5xl">
          About
        </h1>
        <p className="text-sm leading-6 text-muted-foreground sm:text-base">
          Background, technical interests, and how I approach building and
          problem-solving.
        </p>
      </header>

      {!hasAnyContent ? (
        <EmptyState
          title="About information not added yet"
          description="Personal introduction, education, and interests will appear here once added."
          action={{ label: "Back to Home", href: "/" }}
        />
      ) : (
        <div className="space-y-12">
          {aboutContent.introduction.trim() && (
            <section className="max-w-3xl space-y-4">
              <SectionHeading title="Introduction" />
              <p className="whitespace-pre-line text-base leading-7 text-muted-foreground">
                {aboutContent.introduction}
              </p>
            </section>
          )}

          {aboutContent.educationSummary?.trim() && (
            <section className="max-w-3xl space-y-4">
              <SectionHeading
                title="Education"
                action={{ label: "View Experience", href: "/experience" }}
              />
              <p className="whitespace-pre-line text-base leading-7 text-muted-foreground">
                {aboutContent.educationSummary}
              </p>
            </section>
          )}

          {aboutContent.problemSolvingApproach.trim() && (
            <section className="max-w-3xl space-y-4">
              <SectionHeading title="Approach to Learning & Problem-Solving" />
              <p className="whitespace-pre-line text-base leading-7 text-muted-foreground">
                {aboutContent.problemSolvingApproach}
              </p>
            </section>
          )}

          {listSections.length > 0 && (
            <section className="space-y-6">
              <SectionHeading title="Interests & Exploration" />
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {listSections.map((section) => (
                  <div
                    key={section.title}
                    className="border border-border bg-surface p-5"
                  >
                    <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-foreground">
                      {section.title}
                    </h3>
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
                      {section.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      <nav
        aria-label="About page links"
        className="flex flex-wrap gap-3 border-t border-border pt-6"
      >
        <Link
          href="/projects"
          className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-background px-6 text-[11px] font-medium uppercase tracking-[0.12em] text-foreground hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          View Projects
        </Link>
        <Link
          href="/contact"
          className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-accent px-6 text-[11px] font-medium uppercase tracking-[0.12em] text-accent-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          Get in Touch
        </Link>
      </nav>
    </PageContainer>
  );
}
