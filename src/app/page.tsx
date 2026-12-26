import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { SkillGroup } from "@/components/sections/SkillGroup";
import { TimelineItem } from "@/components/sections/TimelineItem";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  getPublicAiTools,
  getPublicExperience,
  getPublicNowItems,
  getPublicProfile,
  getPublicProjects,
  getPublicSectionVisibility,
  getPublicSkillGroups,
  getPublicTechnicalKnowledge,
} from "@/lib/public-data";

export default async function HomePage() {
  const [
    profileBundle,
    visibility,
    publishedProjects,
    skillGroups,
    aiTools,
    knowledgeItems,
    experienceItems,
    nowGrouped,
  ] = await Promise.all([
    getPublicProfile(),
    getPublicSectionVisibility(),
    getPublicProjects(),
    getPublicSkillGroups(),
    getPublicAiTools(),
    getPublicTechnicalKnowledge(),
    getPublicExperience(),
    getPublicNowItems(),
  ]);

  const { site } = profileBundle;
  const displayName = site.name.trim() || "Personal Portfolio";

  const featuredProjects = publishedProjects.filter((p) => p.featured);
  const selectedProjects =
    featuredProjects.length > 0
      ? featuredProjects.slice(0, 3)
      : publishedProjects.slice(0, 3);
  const recentExperience = experienceItems.slice(0, 3);

  const nowHighlights = [
    { label: "Building", items: nowGrouped.building ?? [] },
    { label: "Learning", items: nowGrouped.learning ?? [] },
    { label: "Exploring", items: nowGrouped.exploring ?? [] },
  ].filter((section) => section.items.length > 0);

  return (
    <PageContainer className="space-y-16 py-12 sm:py-16">
      {/* 1. Introduction / Hero */}
      <section className="max-w-3xl space-y-5">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {displayName}
          </h1>
          {site.title.trim() && (
            <p className="text-lg font-medium text-muted-foreground">
              {site.title}
            </p>
          )}
        </div>

        {(site.tagline.trim() || site.intro.trim()) && (
          <div className="space-y-3 text-base leading-7 text-muted-foreground">
            {site.tagline.trim() && <p>{site.tagline}</p>}
            {site.intro.trim() && <p>{site.intro}</p>}
          </div>
        )}

        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href="/projects"
            className="inline-flex h-10 items-center justify-center rounded-md bg-accent px-4 text-sm font-medium text-accent-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            View Projects
          </Link>
          <Link
            href="/about"
            className="inline-flex h-10 items-center justify-center rounded-md border border-border bg-background px-4 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-10 items-center justify-center rounded-md border border-border bg-background px-4 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            Contact
          </Link>
          {site.resumePath && (
            <a
              href={site.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center rounded-md border border-border bg-background px-4 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              Resume
            </a>
          )}
        </div>
      </section>

      {/* 2. Selected Projects */}
      {visibility.projects !== false && (
        <section className="space-y-6">
          <SectionHeading
            title="Selected Projects"
            action={{ label: "All projects", href: "/projects" }}
          />
          {selectedProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {selectedProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No projects published yet"
              description="Projects will appear here once published from the portfolio CMS."
              action={{ label: "Go to Projects", href: "/projects" }}
            />
          )}
        </section>
      )}

      {/* 3. Skills & Technical Capabilities */}
      {visibility.skills !== false && (
        <section className="space-y-6">
          <SectionHeading title="Skills & Capabilities" />
          {skillGroups.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map((group) => (
                <SkillGroup key={group.category} group={group} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No skills listed yet"
              description="Skill categories and technologies will appear here once published."
            />
          )}
        </section>
      )}

      {/* 4. AI Tools & Development Workflow (shown when visible and populated) */}
      {visibility.ai_tools !== false && aiTools.length > 0 && (
        <section className="space-y-6">
          <SectionHeading title="AI Tools & Workflow" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {aiTools.map((tool) => (
              <div
                key={tool.id}
                className="rounded-lg border border-border bg-surface p-5 space-y-2"
              >
                <p className="text-xs font-medium text-muted-foreground">
                  {tool.category}
                </p>
                <h3 className="text-base font-semibold text-foreground">
                  {tool.linkUrl ? (
                    <a
                      href={tool.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {tool.name}
                    </a>
                  ) : (
                    tool.name
                  )}
                </h3>
                {tool.description && (
                  <p className="text-sm text-muted-foreground">
                    {tool.description}
                  </p>
                )}
                {tool.useCase && (
                  <p className="text-xs leading-5 text-muted-foreground">
                    {tool.useCase}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. Technical Knowledge (shown when visible and populated) */}
      {visibility.knowledge !== false && knowledgeItems.length > 0 && (
        <section className="space-y-6">
          <SectionHeading title="Technical Knowledge" />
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

      {/* 6. Experience & Journey */}
      {visibility.experience !== false && (
        <section className="space-y-6">
          <SectionHeading
            title="Experience"
            action={{ label: "Full experience", href: "/experience" }}
          />
          {recentExperience.length > 0 ? (
            <div className="space-y-4">
              {recentExperience.map((item) => (
                <TimelineItem key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No experience entries yet"
              description="Education, roles, and achievements will appear here once published."
              action={{ label: "View Experience", href: "/experience" }}
            />
          )}
        </section>
      )}

      {/* 7. Current Focus / Now */}
      {visibility.now !== false && (
        <section className="space-y-6">
          <SectionHeading
            title="Current Focus"
            action={{ label: "View Now page", href: "/now" }}
          />
          {nowHighlights.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {nowHighlights.map((section) => (
                <div
                  key={section.label}
                  className="rounded-lg border border-border bg-surface p-5"
                >
                  <h3 className="text-base font-semibold text-foreground">
                    {section.label}
                  </h3>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="Current focus not set"
              description="Active learning, projects, and goals will appear here once published."
              action={{ label: "View Now", href: "/now" }}
            />
          )}
        </section>
      )}

      {/* 8. Contact Invitation */}
      {visibility.contact !== false && (
        <section className="space-y-4 rounded-lg border border-border bg-surface p-6">
          <h2 className="text-xl font-semibold tracking-tight text-foreground">
            Get in Touch
          </h2>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
            {profileBundle.contactIntro.trim() ||
              "Interested in collaborating, discussing a project, or reaching out about an opportunity? Use the contact page or reach out directly."}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center rounded-md bg-accent px-4 text-sm font-medium text-accent-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              Contact Page
            </Link>
            {site.email.trim() && (
              <a
                href={`mailto:${site.email}`}
                className="inline-flex h-10 items-center justify-center rounded-md border border-border bg-background px-4 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                {site.email}
              </a>
            )}
          </div>
        </section>
      )}
    </PageContainer>
  );
}
