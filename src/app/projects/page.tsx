import type { Metadata } from "next";
import { PageContainer } from "@/components/layout/PageContainer";
import { ProjectsBrowser } from "@/components/sections/ProjectsBrowser";
import { getAllProjects } from "@/lib/projects";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: siteConfig.name.trim()
    ? `Projects | ${siteConfig.name}`
    : "Projects | Personal Portfolio",
  description:
    "Explore projects, technologies used, architecture, and implementation details.",
};

export default function ProjectsPage() {
  const allProjects = getAllProjects();

  return (
    <PageContainer className="space-y-10 border-x border-border py-12 sm:py-16">
      <header className="max-w-2xl space-y-3 border-b border-border pb-6">
        <h1 className="font-display text-4xl uppercase tracking-tight text-display-cream sm:text-5xl">
          Projects
        </h1>
        <p className="text-sm leading-6 text-muted-foreground sm:text-base">
          A directory of projects, technical problems solved, and systems built.
        </p>
      </header>

      <ProjectsBrowser projects={allProjects} />
    </PageContainer>
  );
}
