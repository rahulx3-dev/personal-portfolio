import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PROJECT_STATUS_LABELS } from "@/lib/projects";
import { getPublicProfile, getPublicProjectBySlug } from "@/lib/public-data";

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const [project, { site }] = await Promise.all([
    getPublicProjectBySlug(slug),
    getPublicProfile(),
  ]);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: site.name.trim()
      ? `${project.title} | ${site.name}`
      : `${project.title} | Projects`,
    description: project.shortDescription,
  };
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getPublicProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const textSections = [
    { title: "Overview", body: project.detailedOverview },
    { title: "Problem Statement", body: project.problemStatement },
    { title: "Objective", body: project.objective },
    { title: "Proposed Solution & Approach", body: project.proposedSolution },
    {
      title: "Architecture & System Overview",
      body: project.architectureOverview,
    },
    { title: "Outcome", body: project.outcome },
  ].filter((section): section is { title: string; body: string } =>
    Boolean(section.body?.trim())
  );

  return (
    <>
      <div className="space-y-6">
        <Link
          href="/projects"
          className="inline-flex text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          Back to Projects
        </Link>

        <header className="max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-medium text-muted-foreground">
              {project.category}
            </span>
            <span className="rounded border border-border bg-surface px-2 py-0.5 font-medium text-foreground">
              {PROJECT_STATUS_LABELS[project.status]}
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {project.title}
          </h1>

          <p className="text-base leading-7 text-muted-foreground">
            {project.shortDescription}
          </p>

          {(project.githubUrl || project.liveUrl) && (
            <div className="flex flex-wrap gap-3 pt-1">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-border bg-background px-4 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  GitHub Repository
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center rounded-md bg-accent px-4 text-sm font-medium text-accent-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  Live Demo
                </a>
              )}
            </div>
          )}
        </header>
      </div>

      {project.image && (
        <div className="overflow-hidden rounded-lg border border-border bg-surface">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={1200}
            height={675}
            className="h-auto w-full object-cover"
          />
        </div>
      )}

      {project.technologies.length > 0 && (
        <section className="space-y-4">
          <SectionHeading title="Technology Stack" />
          <ul className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-border bg-surface px-3 py-1 text-sm font-medium text-foreground"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.languages && project.languages.length > 0 && (
        <section className="space-y-4">
          <SectionHeading title="Programming Languages" />
          <ul className="flex flex-wrap gap-2">
            {project.languages.map((lang) => (
              <li
                key={lang}
                className="rounded-md border border-border bg-surface px-3 py-1 text-sm font-medium text-foreground"
              >
                {lang}
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.aiToolsUsed && project.aiToolsUsed.length > 0 && (
        <section className="space-y-4">
          <SectionHeading title="AI Tools Used" />
          <ul className="flex flex-wrap gap-2">
            {project.aiToolsUsed.map((tool) => (
              <li
                key={tool}
                className="rounded-md border border-border bg-surface px-3 py-1 text-sm font-medium text-foreground"
              >
                {tool}
              </li>
            ))}
          </ul>
        </section>
      )}

      {textSections.map((section) => (
        <section key={section.title} className="max-w-3xl space-y-4">
          <SectionHeading title={section.title} />
          <p className="whitespace-pre-line text-base leading-7 text-muted-foreground">
            {section.body}
          </p>
        </section>
      ))}

      {project.keyFeatures && project.keyFeatures.length > 0 && (
        <section className="max-w-3xl space-y-4">
          <SectionHeading title="Key Features" />
          <ul className="list-disc space-y-2 pl-5 text-base text-muted-foreground">
            {project.keyFeatures.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>
      )}

      {project.challenges && project.challenges.length > 0 && (
        <section className="space-y-5">
          <SectionHeading title="Challenges & Solutions" />
          <div className="space-y-4">
            {project.challenges.map((entry, index) => (
              <div
                key={`${index}-${entry.challenge.slice(0, 24)}`}
                className="space-y-2 rounded-lg border border-border bg-surface p-5"
              >
                <h3 className="text-base font-semibold text-foreground">
                  {entry.challenge}
                </h3>
                <p className="text-sm leading-6 text-muted-foreground">
                  {entry.solution}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {project.screenshots && project.screenshots.length > 0 && (
        <section className="space-y-5">
          <SectionHeading title="Screenshots" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {project.screenshots.map((shot) => (
              <figure
                key={shot.src}
                className="overflow-hidden rounded-lg border border-border bg-surface"
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={1200}
                  height={675}
                  className="h-auto w-full object-cover"
                />
                {shot.caption && (
                  <figcaption className="border-t border-border px-4 py-2 text-xs text-muted-foreground">
                    {shot.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

export default function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  return (
    <PageContainer className="space-y-12 py-12 sm:py-16">
      <Suspense
        fallback={
          <p className="text-sm text-muted-foreground">Loading project...</p>
        }
      >
        <ProjectDetailContent params={params} />
      </Suspense>
    </PageContainer>
  );
}
