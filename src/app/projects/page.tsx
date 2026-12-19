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
    <PageContainer className="space-y-10 py-12 sm:py-16">
      <header className="max-w-2xl space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Projects
        </h1>
        <p className="text-base text-muted-foreground">
          A directory of projects, technical problems solved, and systems built.
        </p>
      </header>

      <ProjectsBrowser projects={allProjects} />
    </PageContainer>
  );
}
