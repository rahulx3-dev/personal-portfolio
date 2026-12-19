import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { nowContent } from "@/data/now";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: siteConfig.name.trim()
    ? `Now | ${siteConfig.name}`
    : "Now | Personal Portfolio",
  description:
    "Current learning, technologies being explored, active projects, and goals.",
};

export default function NowPage() {
  const sections = [
    { title: "Projects Under Development", items: nowContent.activeProjects },
    { title: "Current Learning", items: nowContent.learning },
    {
      title: "Technologies Exploring",
      items: nowContent.exploringTechnologies,
    },
    { title: "Areas of Interest", items: nowContent.interests },
    { title: "Current Goals", items: nowContent.goals },
  ].filter((section) => section.items.length > 0);

  return (
    <PageContainer className="space-y-12 py-12 sm:py-16">
      <header className="max-w-2xl space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Now
        </h1>
        <p className="text-base text-muted-foreground">
          A snapshot of what I am currently learning, building, and focusing on.
        </p>
        {nowContent.lastUpdated?.trim() && (
          <p className="text-xs font-mono text-muted-foreground">
            Last updated: {nowContent.lastUpdated}
          </p>
        )}
      </header>

      {sections.length === 0 ? (
        <EmptyState
          title="Current focus not added yet"
          description="Learning activities, active projects, and current goals will appear here once updated."
          action={{ label: "Back to Home", href: "/" }}
        />
      ) : (
        <div className="space-y-8">
          {sections.map((section) => (
            <section key={section.title} className="space-y-4">
              <SectionHeading title={section.title} />
              <ul className="list-disc space-y-2 pl-5 text-base text-muted-foreground">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      <nav
        aria-label="Now page links"
        className="flex flex-wrap gap-3 border-t border-border pt-6"
      >
        <Link
          href="/projects"
          className="inline-flex h-10 items-center justify-center rounded-md border border-border bg-background px-4 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          View Projects
        </Link>
        <Link
          href="/contact"
          className="inline-flex h-10 items-center justify-center rounded-md bg-accent px-4 text-sm font-medium text-accent-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          Contact
        </Link>
      </nav>
    </PageContainer>
  );
}
