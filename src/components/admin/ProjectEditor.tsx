"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormField } from "@/components/ui/FormField";
import type { ProjectChallengeRecord } from "@/db/schema";
import { upsertProjectAction } from "@/lib/admin-actions";
import { splitCommaList, splitLineList } from "@/lib/cms-validation";

interface MediaOption {
  id: string;
  filename: string;
  kind: string;
}

interface ProjectEditorProps {
  projectId: string | null;
  initialProject: {
    slug: string;
    title: string;
    shortDescription: string;
    detailedOverview: string;
    problemStatement: string;
    solution: string;
    technologies: string[];
    languages: string[];
    aiToolsUsed: string[];
    features: string[];
    architectureDetails: string;
    challenges: ProjectChallengeRecord[];
    category: string;
    featured: boolean;
    displayOrder: number;
    status: "draft" | "published";
    githubUrl: string;
    liveUrl: string;
    coverMediaId: string | null;
    galleryMediaIds: string[];
  } | null;
  mediaOptions: MediaOption[];
}

const INPUT_CLASS =
  "w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

export function ProjectEditor({
  projectId,
  initialProject,
  mediaOptions,
}: ProjectEditorProps) {
  const router = useRouter();
  const [title, setTitle] = useState(initialProject?.title ?? "");
  const [slug, setSlug] = useState(initialProject?.slug ?? "");
  const [category, setCategory] = useState(
    initialProject?.category ?? "Web Application"
  );
  const [status, setStatus] = useState<"draft" | "published">(
    initialProject?.status ?? "draft"
  );
  const [featured, setFeatured] = useState(initialProject?.featured ?? false);
  const [shortDescription, setShortDescription] = useState(
    initialProject?.shortDescription ?? ""
  );
  const [detailedOverview, setDetailedOverview] = useState(
    initialProject?.detailedOverview ?? ""
  );
  const [problemStatement, setProblemStatement] = useState(
    initialProject?.problemStatement ?? ""
  );
  const [solution, setSolution] = useState(initialProject?.solution ?? "");
  const [technologiesText, setTechnologiesText] = useState(
    (initialProject?.technologies ?? []).join(", ")
  );
  const [languagesText, setLanguagesText] = useState(
    (initialProject?.languages ?? []).join(", ")
  );
  const [aiToolsText, setAiToolsText] = useState(
    (initialProject?.aiToolsUsed ?? []).join(", ")
  );
  const [featuresText, setFeaturesText] = useState(
    (initialProject?.features ?? []).join("\n")
  );
  const [architectureDetails, setArchitectureDetails] = useState(
    initialProject?.architectureDetails ?? ""
  );
  const [challenges, setChallenges] = useState<ProjectChallengeRecord[]>(
    initialProject?.challenges ?? []
  );
  const [githubUrl, setGithubUrl] = useState(initialProject?.githubUrl ?? "");
  const [liveUrl, setLiveUrl] = useState(initialProject?.liveUrl ?? "");
  const [coverMediaId, setCoverMediaId] = useState(
    initialProject?.coverMediaId ?? ""
  );
  const [galleryMediaIds, setGalleryMediaIds] = useState<string[]>(
    initialProject?.galleryMediaIds ?? []
  );

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const imageOptions = mediaOptions.filter((m) => m.kind !== "resume");

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!projectId && !initialProject) {
      setSlug(
        val
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "")
      );
    }
  };

  const toggleGalleryId = (id: string) => {
    setGalleryMediaIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      await upsertProjectAction(projectId, {
        slug,
        title,
        shortDescription,
        detailedOverview,
        problemStatement,
        solution,
        technologies: splitCommaList(technologiesText),
        languages: splitCommaList(languagesText),
        aiToolsUsed: splitCommaList(aiToolsText),
        features: splitLineList(featuresText),
        architectureDetails,
        challenges: challenges.filter(
          (c) => c.challenge.trim() && c.solution.trim()
        ),
        category,
        featured,
        displayOrder: initialProject?.displayOrder ?? 0,
        status,
        githubUrl,
        liveUrl,
        coverMediaId: coverMediaId || null,
        galleryMediaIds,
      });
      setFeedback({ type: "success", message: "Project saved." });
      router.push("/admin/projects");
      router.refresh();
    } catch (err) {
      setFeedback({
        type: "error",
        message:
          err instanceof Error ? err.message : "Failed to save project.",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-4 rounded-md border border-border bg-surface p-5 sm:grid-cols-2">
        <FormField id="proj-title" label="Project Name" required>
          <input
            id="proj-title"
            type="text"
            required
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            className={`${INPUT_CLASS} h-10`}
          />
        </FormField>

        <FormField id="proj-slug" label="URL Slug" required>
          <input
            id="proj-slug"
            type="text"
            required
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="my-project-slug"
            className={`${INPUT_CLASS} h-10 font-mono`}
          />
        </FormField>

        <FormField id="proj-category" label="Category" required>
          <input
            id="proj-category"
            type="text"
            required
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`${INPUT_CLASS} h-10`}
          />
        </FormField>

        <FormField id="proj-status" label="Publication Status">
          <select
            id="proj-status"
            value={status}
            onChange={(e) =>
              setStatus(e.target.value === "published" ? "published" : "draft")
            }
            className={`${INPUT_CLASS} h-10`}
          >
            <option value="draft">Draft (Private)</option>
            <option value="published">Published (Public)</option>
          </select>
        </FormField>

        <div className="sm:col-span-2">
          <label className="inline-flex items-center gap-2 text-sm text-foreground">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="h-4 w-4"
            />
            <span>Feature this project on the homepage</span>
          </label>
        </div>

        <div className="sm:col-span-2">
          <FormField id="proj-short" label="Short Description" required>
            <textarea
              id="proj-short"
              rows={2}
              required
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              className={INPUT_CLASS}
            />
          </FormField>
        </div>

        <div className="sm:col-span-2">
          <FormField id="proj-overview" label="Detailed Overview (Optional)">
            <textarea
              id="proj-overview"
              rows={4}
              value={detailedOverview}
              onChange={(e) => setDetailedOverview(e.target.value)}
              className={INPUT_CLASS}
            />
          </FormField>
        </div>

        <FormField id="proj-problem" label="Problem Statement (Optional)">
          <textarea
            id="proj-problem"
            rows={3}
            value={problemStatement}
            onChange={(e) => setProblemStatement(e.target.value)}
            className={INPUT_CLASS}
          />
        </FormField>

        <FormField id="proj-solution" label="Solution (Optional)">
          <textarea
            id="proj-solution"
            rows={3}
            value={solution}
            onChange={(e) => setSolution(e.target.value)}
            className={INPUT_CLASS}
          />
        </FormField>

        <FormField
          id="proj-tech"
          label="Technologies Used (comma-separated)"
        >
          <input
            id="proj-tech"
            type="text"
            value={technologiesText}
            onChange={(e) => setTechnologiesText(e.target.value)}
            placeholder="Next.js, PostgreSQL, Tailwind CSS"
            className={`${INPUT_CLASS} h-10`}
          />
        </FormField>

        <FormField
          id="proj-lang"
          label="Programming Languages (comma-separated)"
        >
          <input
            id="proj-lang"
            type="text"
            value={languagesText}
            onChange={(e) => setLanguagesText(e.target.value)}
            placeholder="TypeScript, Python"
            className={`${INPUT_CLASS} h-10`}
          />
        </FormField>

        <div className="sm:col-span-2">
          <FormField
            id="proj-ai"
            label="AI Tools Used (comma-separated, optional)"
          >
            <input
              id="proj-ai"
              type="text"
              value={aiToolsText}
              onChange={(e) => setAiToolsText(e.target.value)}
              className={`${INPUT_CLASS} h-10`}
            />
          </FormField>
        </div>

        <div className="sm:col-span-2">
          <FormField id="proj-features" label="Features (one per line)">
            <textarea
              id="proj-features"
              rows={4}
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              className={INPUT_CLASS}
            />
          </FormField>
        </div>

        <div className="sm:col-span-2">
          <FormField
            id="proj-arch"
            label="Architecture & Implementation Details"
          >
            <textarea
              id="proj-arch"
              rows={4}
              value={architectureDetails}
              onChange={(e) => setArchitectureDetails(e.target.value)}
              className={INPUT_CLASS}
            />
          </FormField>
        </div>

        <FormField id="proj-github" label="GitHub Repository URL">
          <input
            id="proj-github"
            type="text"
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
            className={`${INPUT_CLASS} h-10`}
          />
        </FormField>

        <FormField id="proj-live" label="Live Demo URL">
          <input
            id="proj-live"
            type="text"
            value={liveUrl}
            onChange={(e) => setLiveUrl(e.target.value)}
            className={`${INPUT_CLASS} h-10`}
          />
        </FormField>

        <FormField id="proj-cover" label="Cover Image">
          <select
            id="proj-cover"
            value={coverMediaId}
            onChange={(e) => setCoverMediaId(e.target.value)}
            className={`${INPUT_CLASS} h-10`}
          >
            <option value="">None</option>
            {imageOptions.map((m) => (
              <option key={m.id} value={m.id}>
                {m.filename}
              </option>
            ))}
          </select>
        </FormField>

        <div className="sm:col-span-2 space-y-2">
          <p className="text-xs font-medium text-foreground">
            Gallery Screenshots
          </p>
          {imageOptions.length === 0 ? (
            <p className="text-xs text-muted-foreground">
              Upload images in Media &amp; Resume first to attach screenshots.
            </p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {imageOptions.map((m) => (
                <label
                  key={m.id}
                  className="inline-flex items-center gap-2 rounded border border-border bg-background px-3 py-1.5 text-xs text-foreground"
                >
                  <input
                    type="checkbox"
                    checked={galleryMediaIds.includes(m.id)}
                    onChange={() => toggleGalleryId(m.id)}
                  />
                  <span>{m.filename}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="space-y-3 rounded-md border border-border bg-surface p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-foreground">
            Challenges &amp; Solutions
          </h2>
          <button
            type="button"
            onClick={() =>
              setChallenges((prev) => [
                ...prev,
                { challenge: "", solution: "" },
              ])
            }
            className="rounded border border-border bg-background px-3 py-1 text-xs font-medium text-foreground hover:bg-muted"
          >
            Add Challenge
          </button>
        </div>

        {challenges.map((entry, idx) => (
          <div
            key={idx}
            className="space-y-2 border border-border bg-background p-3"
          >
            <input
              type="text"
              placeholder="Challenge"
              value={entry.challenge}
              onChange={(e) =>
                setChallenges((prev) =>
                  prev.map((c, i) =>
                    i === idx ? { ...c, challenge: e.target.value } : c
                  )
                )
              }
              className={`${INPUT_CLASS} h-9`}
            />
            <textarea
              rows={2}
              placeholder="How it was solved"
              value={entry.solution}
              onChange={(e) =>
                setChallenges((prev) =>
                  prev.map((c, i) =>
                    i === idx ? { ...c, solution: e.target.value } : c
                  )
                )
              }
              className={INPUT_CLASS}
            />
            <button
              type="button"
              onClick={() =>
                setChallenges((prev) => prev.filter((_, i) => i !== idx))
              }
              className="text-xs text-red-600 hover:underline dark:text-red-400"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {feedback && (
        <p
          role="status"
          className={`text-sm ${
            feedback.type === "error"
              ? "text-red-600 dark:text-red-400"
              : "text-foreground"
          }`}
        >
          {feedback.message}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex h-10 items-center justify-center rounded-md bg-accent px-5 text-sm font-medium text-accent-foreground hover:opacity-90 disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Project"}
        </button>
        <Link
          href="/admin/projects"
          className="inline-flex h-10 items-center justify-center rounded-md border border-border bg-background px-5 text-sm font-medium text-foreground hover:bg-muted"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
