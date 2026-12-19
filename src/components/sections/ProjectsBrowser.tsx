"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { EmptyState } from "@/components/ui/EmptyState";
import {
  filterProjects,
  getProjectCategories,
  getProjectTechnologies,
} from "@/lib/projects";
import type { Project } from "@/types/portfolio";

interface ProjectsBrowserProps {
  projects: Project[];
}

export function ProjectsBrowser({ projects }: ProjectsBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedTechnology, setSelectedTechnology] = useState("");

  const categories = useMemo(() => getProjectCategories(projects), [projects]);
  const technologies = useMemo(
    () => getProjectTechnologies(projects),
    [projects]
  );

  const filteredProjects = useMemo(
    () => filterProjects(projects, selectedCategory, selectedTechnology),
    [projects, selectedCategory, selectedTechnology]
  );

  const hasActiveFilter = Boolean(selectedCategory || selectedTechnology);

  const resetFilters = () => {
    setSelectedCategory("");
    setSelectedTechnology("");
  };

  if (projects.length === 0) {
    return (
      <EmptyState
        title="No projects added yet"
        description="Projects will appear here once real project entries are added to the portfolio data."
        action={{ label: "Back to Home", href: "/" }}
      />
    );
  }

  return (
    <div className="space-y-8">
      <div
        role="region"
        aria-label="Project filters"
        className="flex flex-col gap-4 border border-border bg-surface p-4 sm:flex-row sm:items-end"
      >
        <div className="flex-1 space-y-1.5">
          <label
            htmlFor="project-category-filter"
            className="block text-[11px] font-medium uppercase tracking-[0.12em] text-foreground"
          >
            Category
          </label>
          <select
            id="project-category-filter"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="h-10 w-full border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1 space-y-1.5">
          <label
            htmlFor="project-tech-filter"
            className="block text-[11px] font-medium uppercase tracking-[0.12em] text-foreground"
          >
            Technology
          </label>
          <select
            id="project-tech-filter"
            value={selectedTechnology}
            onChange={(e) => setSelectedTechnology(e.target.value)}
            className="h-10 w-full border border-border bg-background px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            <option value="">All technologies</option>
            {technologies.map((tech) => (
              <option key={tech} value={tech}>
                {tech}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilter && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-full border border-border bg-background px-5 text-[11px] font-medium uppercase tracking-[0.12em] text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            Reset filters
          </button>
        )}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="space-y-4">
          <EmptyState
            title="No matching projects"
            description="No projects match the selected category and technology filters."
          />
          <div>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex h-9 items-center justify-center rounded-full border border-border bg-background px-4 text-[11px] font-medium uppercase tracking-[0.12em] text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              Reset filters
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
