import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { SkillGroup } from "@/components/sections/SkillGroup";
import { TimelineItem } from "@/components/sections/TimelineItem";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutContent } from "@/data/about";
import { experienceItems } from "@/data/experience";
import { nowContent } from "@/data/now";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { skillGroups } from "@/data/skills";

export default function HomePage() {
  const roleLabel = siteConfig.title.trim() || "DEVELOPER & CREATOR";
  const featuredProjects = projects.filter((p) => p.featured);
  const selectedProjects =
    featuredProjects.length > 0
      ? featuredProjects.slice(0, 3)
      : projects.slice(0, 3);
  const recentExperience = experienceItems.slice(0, 2);

  const nowHighlights = [
    { label: "Active Projects", items: nowContent.activeProjects },
    { label: "Learning", items: nowContent.learning },
    { label: "Exploring", items: nowContent.exploringTechnologies },
  ].filter((section) => section.items.length > 0);

  const hasExperienceOrNow =
    recentExperience.length > 0 || nowHighlights.length > 0;

  return (
    <PageContainer className="border-x border-border px-0 sm:px-0 lg:px-0">
      {/* 1. Hero Compartment */}
      <section className="px-4 pb-12 pt-6 sm:px-8 sm:pb-16 sm:pt-8">
        <div className="flex items-center justify-between gap-4 border-b border-border pb-4 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
          <span>{roleLabel}</span>
          <span>Personal Portfolio</span>
        </div>

        <div className="py-8 text-center sm:py-12">
          <h1 className="font-display text-[clamp(3rem,12.5vw,8.75rem)] font-normal uppercase leading-[0.9] tracking-[-0.03em] text-display-cream">
            Portfolio
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-8 border-t border-border pt-8 md:grid-cols-2 md:items-end">
          <div className="space-y-5">
            {siteConfig.tagline.trim() && (
              <p className="max-w-md text-sm font-medium uppercase leading-6 tracking-[0.08em] text-foreground">
                {siteConfig.tagline}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-accent px-6 text-[11px] font-medium uppercase tracking-[0.12em] text-accent-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                View Projects
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-background px-6 text-[11px] font-medium uppercase tracking-[0.12em] text-foreground hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                Contact
              </Link>
              {siteConfig.resumePath && (
                <a
                  href={siteConfig.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-background px-6 text-[11px] font-medium uppercase tracking-[0.12em] text-foreground hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  Resume
                </a>
              )}
            </div>

            {siteConfig.name.trim() && (
              <p className="font-script text-3xl text-display-cream">
                {siteConfig.name}
              </p>
            )}
          </div>

          <div className="space-y-4 md:justify-self-end md:text-right">
            {siteConfig.intro.trim() && (
              <p className="max-w-md text-sm leading-6 text-muted-foreground">
                {siteConfig.intro}
              </p>
            )}
            {siteConfig.location?.trim() && (
              <div className="inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                <span>{siteConfig.location}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  className="h-5 w-5 text-foreground"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" />
                </svg>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. Selected Projects */}
      <section className="border-t border-border px-4 py-12 sm:px-8">
        <SectionHeading
          title="Selected Projects"
          action={{ label: "View All Projects →", href: "/projects" }}
          className="mb-6"
        />
        {selectedProjects.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {selectedProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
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

      {/* 3. Approach & Skills Split */}
      <section className="grid grid-cols-1 border-t border-border lg:grid-cols-2 lg:divide-x lg:divide-border">
        <div className="space-y-6 px-4 py-12 sm:px-8">
          <SectionHeading
            title="How I Work"
            action={{ label: "About", href: "/about" }}
          />
          {aboutContent.problemSolvingApproach.trim() ? (
            <div className="space-y-4 border border-border bg-surface p-6">
              <p className="whitespace-pre-line text-sm leading-7 text-muted-foreground">
                {aboutContent.problemSolvingApproach}
              </p>
            </div>
          ) : (
            <EmptyState
              title="Approach not added yet"
              description="Problem-solving principles and workflow details will appear here once added."
              action={{ label: "View About", href: "/about" }}
            />
          )}
        </div>

        <div className="space-y-6 border-t border-border px-4 py-12 sm:px-8 lg:border-t-0">
          <SectionHeading title="Tools & Skills" />
          {skillGroups.length > 0 ? (
            <div className="space-y-4">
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
        </div>
      </section>

      {/* 4. Experience & Current Focus */}
      <section className="border-t border-border px-4 py-12 sm:px-8">
        <SectionHeading
          title="Experience & Current Focus"
          action={{ label: "View Experience", href: "/experience" }}
          className="mb-6"
        />
        {hasExperienceOrNow ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {recentExperience.map((item) => (
              <TimelineItem key={item.id} item={item} />
            ))}
            {nowHighlights.slice(0, 1).map((section) => (
              <div
                key={section.label}
                className="border border-border bg-surface p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-foreground">
                    Now — {section.label}
                  </h3>
                  <Link
                    href="/now"
                    className="text-[11px] font-medium uppercase tracking-[0.1em] text-muted-foreground hover:text-foreground"
                  >
                    More
                  </Link>
                </div>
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
            title="No experience or current focus entries yet"
            description="Experience milestones and current learning focus will appear here once added."
            action={{ label: "View Now", href: "/now" }}
          />
        )}
      </section>

      {/* 5. Contact Invitation Band */}
      <section className="grid grid-cols-1 gap-8 border-t border-border bg-surface px-4 py-12 sm:px-8 md:grid-cols-3 md:items-center">
        <div>
          <h2 className="font-display text-2xl uppercase tracking-tight text-foreground sm:text-3xl">
            Let&apos;s Create Something
          </h2>
          <p className="font-script text-3xl text-display-cream">Meaningful</p>
        </div>

        <div className="space-y-4">
          <p className="text-sm leading-6 text-muted-foreground">
            Interested in collaborating, discussing a project, or reaching out
            about an opportunity?
          </p>
          <Link
            href="/contact"
            className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-accent px-6 text-[11px] font-medium uppercase tracking-[0.12em] text-accent-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            Send Me a Message
          </Link>
        </div>

        <div className="space-y-2 text-xs text-muted-foreground">
          {siteConfig.email.trim() && (
            <p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="underline underline-offset-4 hover:text-foreground"
              >
                {siteConfig.email}
              </a>
            </p>
          )}
          {siteConfig.socialLinks.map((social) => (
            <p key={social.href}>
              <a
                href={social.href}
                target={social.platform === "email" ? undefined : "_blank"}
                rel={
                  social.platform === "email"
                    ? undefined
                    : "noopener noreferrer"
                }
                className="uppercase tracking-[0.1em] hover:text-foreground"
              >
                {social.label}
              </a>
            </p>
          ))}
          {siteConfig.location?.trim() && (
            <p className="uppercase tracking-[0.1em]">
              {siteConfig.location}
            </p>
          )}
        </div>
      </section>
    </PageContainer>
  );
}
