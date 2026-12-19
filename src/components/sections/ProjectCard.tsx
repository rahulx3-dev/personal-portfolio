import Image from "next/image";
import Link from "next/link";
import { PROJECT_STATUS_LABELS } from "@/lib/projects";
import type { Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const indexLabel =
    index !== undefined ? String(index + 1).padStart(2, "0") : null;

  return (
    <article className="flex flex-col justify-between border border-border bg-background p-5">
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-baseline gap-3">
            {indexLabel && (
              <span className="font-mono text-base text-muted-foreground">
                {indexLabel}
              </span>
            )}
            <div className="space-y-0.5">
              <h3 className="text-sm font-medium uppercase tracking-[0.08em] text-foreground">
                <Link
                  href={`/projects/${project.slug}`}
                  className="hover:text-display-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  {project.title}
                </Link>
              </h3>
              <p className="text-xs text-muted-foreground">{project.category}</p>
            </div>
          </div>

          <span className="shrink-0 border border-border bg-surface px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em] text-muted-foreground">
            {PROJECT_STATUS_LABELS[project.status]}
          </span>
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="block aspect-[16/10] w-full overflow-hidden border border-border bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          {project.image ? (
            <Image
              src={project.image.src}
              alt={project.image.alt}
              width={800}
              height={500}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between p-4">
              <span className="text-[10px] font-mono uppercase tracking-[0.12em] text-muted-foreground">
                {project.category}
              </span>
              <p className="line-clamp-3 text-sm leading-6 text-muted-foreground">
                {project.shortDescription}
              </p>
            </div>
          )}
        </Link>

        {project.image && (
          <p className="text-sm leading-6 text-muted-foreground">
            {project.shortDescription}
          </p>
        )}

        {project.technologies.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="border border-border bg-surface px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.1em] text-muted-foreground"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-border pt-3 text-[11px] font-medium uppercase tracking-[0.12em]">
        <Link
          href={`/projects/${project.slug}`}
          className="text-foreground underline underline-offset-4 hover:text-display-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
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
