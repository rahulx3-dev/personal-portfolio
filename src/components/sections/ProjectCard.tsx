import Link from "next/link";
import type { Project, ProjectStatus } from "@/types/portfolio";

const STATUS_LABELS: Record<ProjectStatus, string> = {
  completed: "Completed",
  "in-progress": "In Progress",
  planned: "Planned",
  archived: "Archived",
};

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-lg border border-border bg-surface p-5">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            {project.category}
          </span>
          <span className="rounded border border-border bg-background px-2 py-0.5 text-xs font-medium text-foreground">
            {STATUS_LABELS[project.status]}
          </span>
        </div>

        <div className="space-y-1.5">
          <h3 className="text-lg font-semibold text-foreground">
            <Link
              href={`/projects/${project.slug}`}
              className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              {project.title}
            </Link>
          </h3>
          <p className="text-sm leading-6 text-muted-foreground">
            {project.shortDescription}
          </p>
        </div>

        {project.technologies.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded border border-border bg-background px-2 py-0.5 text-xs text-muted-foreground"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-border pt-3 text-sm font-medium">
        <Link
          href={`/projects/${project.slug}`}
          className="text-foreground underline underline-offset-4 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          Details
        </Link>
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            GitHub
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            Live Demo
          </a>
        )}
      </div>
    </article>
  );
}
