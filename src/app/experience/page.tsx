import type { Metadata } from "next";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { TimelineItem } from "@/components/sections/TimelineItem";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPublicExperience, getPublicProfile } from "@/lib/public-data";
import type { ExperienceCategory } from "@/types/portfolio";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getPublicProfile();
  return {
    title: site.name.trim()
      ? `Experience | ${site.name}`
      : "Experience | Personal Portfolio",
    description:
      "Education, work experience, internships, hackathons, certifications, and achievements.",
  };
}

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

export default async function ExperiencePage() {
  const [experienceItems, { site }] = await Promise.all([
    getPublicExperience(),
    getPublicProfile(),
  ]);

  const groupedSections = EXPERIENCE_SECTIONS.map((section) => ({
    ...section,
    items: experienceItems.filter((item) => item.category === section.category),
  })).filter((section) => section.items.length > 0);

  return (
    <PageContainer className="space-y-12 py-12 sm:py-16">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Experience &amp; Achievements
          </h1>
          <p className="text-base text-muted-foreground">
            Education, roles, hackathons, certifications, and professional
            milestones.
          </p>
        </div>

        {site.resumePath && (
          <a
            href={site.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-md border border-border bg-background px-4 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            View Resume
          </a>
        )}
      </header>

      {groupedSections.length === 0 ? (
        <EmptyState
          title="No experience entries added yet"
          description="Education, internships, work experience, and achievements will appear here once published."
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
