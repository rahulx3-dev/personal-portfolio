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
    <PageContainer className="space-y-12 border-x border-border py-12 sm:py-16">
      <header className="max-w-2xl space-y-3 border-b border-border pb-6">
        <h1 className="font-display text-4xl uppercase tracking-tight text-display-cream sm:text-5xl">
          Now
        </h1>
        <p className="text-sm leading-6 text-muted-foreground sm:text-base">
          A snapshot of what I am currently learning, building, and focusing on.
        </p>
        {nowContent.lastUpdated?.trim() && (
          <p className="font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground">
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
          className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-background px-6 text-[11px] font-medium uppercase tracking-[0.12em] text-foreground hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          View Projects
        </Link>
        <Link
          href="/contact"
          className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-accent px-6 text-[11px] font-medium uppercase tracking-[0.12em] text-accent-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          Contact
        </Link>
      </nav>
    </PageContainer>
  );
}
