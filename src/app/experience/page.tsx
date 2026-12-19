import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { TimelineItem } from "@/components/sections/TimelineItem";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experienceItems } from "@/data/experience";
import { siteConfig } from "@/data/site";
import type { ExperienceCategory } from "@/types/portfolio";

export const metadata: Metadata = {
  title: siteConfig.name.trim()
    ? `Experience | ${siteConfig.name}`
    : "Experience | Personal Portfolio",
  description:
    "Education, work experience, internships, hackathons, certifications, and achievements.",
};

const EXPERIENCE_SECTIONS: {
  category: ExperienceCategory;
  title: string;
}[] = [
  { category: "work", title: "Work Experience" },
  { category: "internship", title: "Internships" },
  { category: "education", title: "Education" },
  { category: "hackathon", title: "Hackathons & Competitions" },
  { category: "certification", title: "Certifications" },
  { category: "achievement", title: "Achievements" },
  { category: "activity", title: "Other Activities" },
];

export default function ExperiencePage() {
  const groupedSections = EXPERIENCE_SECTIONS.map((section) => ({
    ...section,
    items: experienceItems.filter((item) => item.category === section.category),
  })).filter((section) => section.items.length > 0);

  return (
    <PageContainer className="space-y-12 border-x border-border py-12 sm:py-16">
      <header className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl space-y-3">
          <h1 className="font-display text-4xl uppercase tracking-tight text-display-cream sm:text-5xl">
            Experience
          </h1>
          <p className="text-sm leading-6 text-muted-foreground sm:text-base">
            Education, roles, hackathons, certifications, and professional
            milestones.
          </p>
        </div>

        {siteConfig.resumePath && (
          <a
            href={siteConfig.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-full border border-border bg-background px-6 text-[11px] font-medium uppercase tracking-[0.12em] text-foreground hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            View Resume
          </a>
        )}
      </header>

      {groupedSections.length === 0 ? (
        <EmptyState
          title="No experience entries added yet"
          description="Education, internships, work experience, and achievements will appear here once added."
          action={{ label: "Back to Home", href: "/" }}
        />
      ) : (
        <div className="space-y-12">
          {groupedSections.map((section) => (
            <section key={section.category} className="space-y-5">
              <SectionHeading title={section.title} />
              <div className="space-y-4">
                {section.items.map((item) => (
                  <TimelineItem
                    key={item.id}
                    item={item}
                    showCategory={false}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      <nav
        aria-label="Experience page links"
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
