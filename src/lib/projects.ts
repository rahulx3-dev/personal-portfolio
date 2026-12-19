import { projects } from "@/data/projects";
import type { Project, ProjectStatus } from "@/types/portfolio";

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  completed: "Completed",
  "in-progress": "In Progress",
  planned: "Planned",
  archived: "Archived",
};

export function getAllProjects(): Project[] {
  return projects;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getRelatedProjects(project: Project): Project[] {
  if (!project.relatedSlugs || project.relatedSlugs.length === 0) {
    return [];
  }

  return project.relatedSlugs
    .filter((slug) => slug !== project.slug)
    .map((slug) => getProjectBySlug(slug))
    .filter((item): item is Project => item !== undefined);
}

export function getProjectCategories(items: Project[]): string[] {
  const unique = new Set(
    items.map((item) => item.category.trim()).filter(Boolean)
  );
  return Array.from(unique).sort((a, b) => a.localeCompare(b));
}

export function getProjectTechnologies(items: Project[]): string[] {
  const unique = new Set(
    items.flatMap((item) => item.technologies.map((t) => t.trim())).filter(Boolean)
  );
  return Array.from(unique).sort((a, b) => a.localeCompare(b));
}

export function filterProjects(
  items: Project[],
  category: string,
  technology: string
): Project[] {
  return items.filter((item) => {
    const matchesCategory =
      !category || item.category.toLowerCase() === category.toLowerCase();
    const matchesTechnology =
      !technology ||
      item.technologies.some(
        (tech) => tech.toLowerCase() === technology.toLowerCase()
      );
    return matchesCategory && matchesTechnology;
  });
}
