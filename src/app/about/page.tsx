import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  getPublicProfile,
  getPublicTechnicalKnowledge,
} from "@/lib/public-data";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getPublicProfile();
  return {
    title: site.name.trim()
      ? `About | ${site.name}`
      : "About | Personal Portfolio",
    description:
      "Background, interests, education, and problem-solving approach.",
  };
}

export default async function AboutPage() {
  const [profile, knowledgeItems] = await Promise.all([
    getPublicProfile(),
    getPublicTechnicalKnowledge(),
  ]);

  const introText = profile.extendedBio.trim() || profile.site.intro.trim();
  const hasAnyContent = Boolean(
    introText ||
      profile.professionalInterests.length > 0 ||
      knowledgeItems.length > 0
  );

  return (
    <PageContainer className="space-y-12 py-12 sm:py-16">
      <header className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            About
          </h1>
          <p className="text-base text-muted-foreground">
            Background, technical interests, and how I approach building and
            problem-solving.
          </p>
        </div>

        {profile.profilePhoto && (
          <div className="h-28 w-28 shrink-0 overflow-hidden rounded-lg border border-border bg-surface">
            <Image
              src={profile.profilePhoto.src}
              alt={profile.profilePhoto.alt}
              width={224}
              height={224}
              className="h-full w-full object-cover"
            />
          </div>
        )}
      </header>

      {!hasAnyContent ? (
        <EmptyState
          title="About information not added yet"
          description="Personal introduction, education, and interests will appear here once published."
          action={{ label: "Back to Home", href: "/" }}
        />
      ) : (
        <div className="space-y-12">
          {introText && (
            <section className="max-w-3xl space-y-4">
              <SectionHeading title="Biography" />
              <p className="whitespace-pre-line text-base leading-7 text-muted-foreground">
                {introText}
              </p>
            </section>
          )}

          {profile.professionalInterests.length > 0 && (
            <section className="max-w-3xl space-y-4">
              <SectionHeading title="Professional Interests" />
              <ul className="list-disc space-y-1.5 pl-5 text-base text-muted-foreground">
                {profile.professionalInterests.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}

          {knowledgeItems.length > 0 && (
            <section className="space-y-6">
              <SectionHeading title="Technical Knowledge & Capabilities" />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {knowledgeItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-lg border border-border bg-surface p-5 space-y-1.5"
                  >
                    <p className="text-xs font-medium text-muted-foreground">
                      {item.category}
                    </p>
                    <h3 className="text-base font-semibold text-foreground">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="text-sm leading-6 text-muted-foreground">
                        {item.description}
                      </p>
                    )}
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
          className="inline-flex h-10 items-center justify-center rounded-md border border-border bg-background px-4 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          View Projects
        </Link>
        <Link
          href="/contact"
          className="inline-flex h-10 items-center justify-center rounded-md bg-accent px-4 text-sm font-medium text-accent-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          Get in Touch
        </Link>
      </nav>
    </PageContainer>
  );
}
