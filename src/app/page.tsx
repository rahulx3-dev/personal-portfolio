import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { SkillGroup } from "@/components/sections/SkillGroup";
import { TimelineItem } from "@/components/sections/TimelineItem";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experienceItems } from "@/data/experience";
import { nowContent } from "@/data/now";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { skillGroups } from "@/data/skills";

export default function HomePage() {
  const displayName = siteConfig.name.trim() || "Personal Portfolio";
  const featuredProjects = projects.filter((p) => p.featured);
  const selectedProjects =
    featuredProjects.length > 0
      ? featuredProjects.slice(0, 3)
      : projects.slice(0, 3);
  const recentExperience = experienceItems.slice(0, 3);

  const nowHighlights = [
    { label: "Active Projects", items: nowContent.activeProjects },
    { label: "Learning", items: nowContent.learning },
    { label: "Exploring", items: nowContent.exploringTechnologies },
  ].filter((section) => section.items.length > 0);

  return (
    <PageContainer className="space-y-16 py-12 sm:py-16">
      {/* 1. Introduction / Hero */}
      <section className="max-w-3xl space-y-5">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {displayName}
          </h1>
          {siteConfig.title.trim() && (
            <p className="text-lg font-medium text-muted-foreground">
              {siteConfig.title}
            </p>
          )}
        </div>

        {(siteConfig.tagline.trim() || siteConfig.intro.trim()) && (
          <div className="space-y-3 text-base leading-7 text-muted-foreground">
            {siteConfig.tagline.trim() && <p>{siteConfig.tagline}</p>}
            {siteConfig.intro.trim() && <p>{siteConfig.intro}</p>}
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
          {siteConfig.resumePath && (
            <a
              href={siteConfig.resumePath}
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
            description="Projects will appear here once added to the portfolio data."
            action={{ label: "Go to Projects", href: "/projects" }}
          />
        )}
      </section>

      {/* 3. Skills & Technical Capabilities */}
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
            description="Skill categories and technologies will appear here once configured."
          />
        )}
      </section>

      {/* 4. Experience & Journey */}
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
            description="Education, roles, and achievements will appear here once added."
            action={{ label: "View Experience", href: "/experience" }}
          />
        )}
      </section>

      {/* 5. Current Focus / Now */}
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
            description="Active learning, projects, and goals will appear here once added."
            action={{ label: "View Now", href: "/now" }}
          />
        )}
      </section>

      {/* 6. Contact Invitation */}
      <section className="space-y-4 rounded-lg border border-border bg-surface p-6">
        <h2 className="text-xl font-semibold tracking-tight text-foreground">
          Get in Touch
        </h2>
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
          Interested in collaborating, discussing a project, or reaching out
          about an opportunity? Use the contact page or reach out directly.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href="/contact"
            className="inline-flex h-10 items-center justify-center rounded-md bg-accent px-4 text-sm font-medium text-accent-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            Contact Page
          </Link>
          {siteConfig.email.trim() && (
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex h-10 items-center justify-center rounded-md border border-border bg-background px-4 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              {siteConfig.email}
            </a>
          )}
        </div>
      </section>
    </PageContainer>
  );
}
