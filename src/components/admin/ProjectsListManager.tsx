"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ConfirmDeleteButton,
  StatusBadge,
} from "@/components/admin/AdminControls";
import {
  deleteCollectionItemAction,
  reorderCollectionItemAction,
  togglePublishAction,
} from "@/lib/admin-actions";

interface ProjectListItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  featured: boolean;
  status: "draft" | "published";
}

export function ProjectsListManager({
  projects,
}: {
  projects: ProjectListItem[];
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  const runAction = async (fn: () => Promise<unknown>) => {
    setBusy(true);
    try {
      await fn();
      router.refresh();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          {projects.length} {projects.length === 1 ? "project" : "projects"}
        </p>
        <Link
          href="/admin/projects/new"
          className="inline-flex h-9 items-center justify-center rounded-md bg-accent px-4 text-xs font-medium text-accent-foreground hover:opacity-90"
        >
          New Project
        </Link>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-md border border-border bg-surface p-6 text-sm text-muted-foreground">
          No projects created yet. Click &ldquo;New Project&rdquo; to add your
          first project.
        </div>
      ) : (
        <div className="divide-y divide-border rounded-md border border-border bg-surface">
          {projects.map((project, idx) => (
            <div
              key={project.id}
              className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/admin/projects/${project.id}`}
                    className="text-sm font-medium text-foreground hover:underline"
                  >
                    {project.title}
                  </Link>
                  <StatusBadge status={project.status} />
                  {project.featured && (
                    <span className="rounded border border-border bg-background px-2 py-0.5 text-xs text-foreground">
                      Featured
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  {project.category} · /{project.slug}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={busy || idx === 0}
                  onClick={() =>
                    runAction(() =>
                      reorderCollectionItemAction("projects", project.id, "up")
                    )
                  }
                  className="rounded border border-border bg-background px-2 py-1 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-40"
                >
                  Up
                </button>
                <button
                  type="button"
                  disabled={busy || idx === projects.length - 1}
                  onClick={() =>
                    runAction(() =>
                      reorderCollectionItemAction(
                        "projects",
                        project.id,
                        "down"
                      )
                    )
                  }
                  className="rounded border border-border bg-background px-2 py-1 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-40"
                >
                  Down
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() =>
                    runAction(() =>
                      togglePublishAction(
                        "projects",
                        project.id,
                        project.status === "published" ? "draft" : "published"
                      )
                    )
                  }
                  className="rounded border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-50"
                >
                  {project.status === "published" ? "Unpublish" : "Publish"}
                </button>
                <Link
                  href={`/admin/projects/${project.id}`}
                  className="rounded border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted"
                >
                  Edit
                </Link>
                <ConfirmDeleteButton
                  disabled={busy}
                  onConfirm={() =>
                    runAction(() =>
                      deleteCollectionItemAction("projects", project.id)
                    )
                  }
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
