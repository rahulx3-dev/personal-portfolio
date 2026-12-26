"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ConfirmDeleteButton } from "@/components/admin/AdminControls";
import { FormField } from "@/components/ui/FormField";

interface MediaRow {
  id: string;
  url: string;
  filename: string;
  mimeType: string;
  sizeBytes: number;
  altText: string;
  kind: string;
}

const INPUT_CLASS =
  "w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

export function MediaManager({ initialAssets }: { initialAssets: MediaRow[] }) {
  const router = useRouter();
  const [kind, setKind] = useState("project");
  const [altText, setAltText] = useState("");
  const [replaceId, setReplaceId] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleUpload = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!file) {
      setFeedback({ type: "error", message: "Please select a file." });
      return;
    }

    setBusy(true);
    setFeedback(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("kind", kind);
      formData.append("altText", altText);
      if (replaceId) {
        formData.append("replaceAssetId", replaceId);
      }

      const res = await fetch("/api/admin/media", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setFeedback({
          type: "error",
          message: data.error || "Upload failed.",
        });
        return;
      }

      setFile(null);
      setAltText("");
      setReplaceId("");
      setFeedback({
        type: "success",
        message: replaceId ? "Asset replaced." : "Asset uploaded.",
      });
      router.refresh();
    } catch {
      setFeedback({ type: "error", message: "Network error during upload." });
    } finally {
      setBusy(false);
    }
  };

  const handleUpdateAlt = async (id: string, nextAlt: string) => {
    setBusy(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/media/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ altText: nextAlt }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setFeedback({
          type: "error",
          message: data.error || "Failed to update alt text.",
        });
        return;
      }
      setFeedback({ type: "success", message: "Alt text updated." });
      router.refresh();
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id: string) => {
    setBusy(true);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/media/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setFeedback({
          type: "error",
          message: data.error || "Delete failed.",
        });
        return;
      }
      setFeedback({ type: "success", message: "Asset deleted." });
      router.refresh();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleUpload}
        className="space-y-4 rounded-md border border-border bg-surface p-5"
      >
        <h2 className="text-sm font-semibold text-foreground">
          Upload or Replace Media
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField id="media-kind" label="Asset Type">
            <select
              id="media-kind"
              value={kind}
              onChange={(e) => setKind(e.target.value)}
              className={`${INPUT_CLASS} h-10`}
            >
              <option value="project">Project Screenshot (JPEG/PNG/WebP, max 5MB)</option>
              <option value="profile">Profile Photo (JPEG/PNG/WebP, max 5MB)</option>
              <option value="resume">Resume PDF (PDF, max 10MB)</option>
              <option value="icon">Icon / Logo (JPEG/PNG/WebP, max 5MB)</option>
              <option value="other">Other Image (JPEG/PNG/WebP, max 5MB)</option>
            </select>
          </FormField>

          <FormField id="media-replace" label="Replace Existing (Optional)">
            <select
              id="media-replace"
              value={replaceId}
              onChange={(e) => setReplaceId(e.target.value)}
              className={`${INPUT_CLASS} h-10`}
            >
              <option value="">Upload as new asset</option>
              {initialAssets.map((a) => (
                <option key={a.id} value={a.id}>
                  Replace: {a.filename} ({a.kind})
                </option>
              ))}
            </select>
          </FormField>

          <FormField id="media-file" label="File" required>
            <input
              id="media-file"
              type="file"
              accept={
                kind === "resume"
                  ? "application/pdf,.pdf"
                  : "image/jpeg,image/png,image/webp"
              }
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="block w-full text-sm text-foreground file:mr-3 file:rounded-md file:border file:border-border file:bg-background file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-foreground"
            />
          </FormField>

          <FormField id="media-alt" label="Alternative Text (for images)">
            <input
              id="media-alt"
              type="text"
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              placeholder="Describe the image for screen readers"
              className={`${INPUT_CLASS} h-10`}
            />
          </FormField>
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

        <button
          type="submit"
          disabled={busy}
          className="inline-flex h-10 items-center justify-center rounded-md bg-accent px-5 text-sm font-medium text-accent-foreground hover:opacity-90 disabled:opacity-50"
        >
          {busy ? "Uploading..." : replaceId ? "Replace Asset" : "Upload Asset"}
        </button>
      </form>

      {initialAssets.length === 0 ? (
        <div className="rounded-md border border-border bg-surface p-6 text-sm text-muted-foreground">
          No media assets uploaded yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {initialAssets.map((asset) => (
            <MediaAssetCard
              key={asset.id}
              asset={asset}
              busy={busy}
              onUpdateAlt={handleUpdateAlt}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function MediaAssetCard({
  asset,
  busy,
  onUpdateAlt,
  onDelete,
}: {
  asset: MediaRow;
  busy: boolean;
  onUpdateAlt: (id: string, alt: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [alt, setAlt] = useState(asset.altText);

  return (
    <div className="flex flex-col justify-between gap-4 rounded-md border border-border bg-surface p-4">
      <div className="space-y-3">
        {asset.mimeType.startsWith("image/") ? (
          <div className="aspect-[16/10] overflow-hidden border border-border bg-background">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset.url}
              alt={asset.altText || asset.filename}
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div className="flex items-center justify-between border border-border bg-background p-3">
            <span className="truncate text-xs font-medium text-foreground">
              PDF Document
            </span>
            <a
              href={asset.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs underline underline-offset-4"
            >
              Open PDF
            </a>
          </div>
        )}

        <div className="space-y-1 text-xs">
          <p className="truncate font-medium text-foreground">
            {asset.filename}
          </p>
          <p className="text-muted-foreground">
            {asset.kind} · {(asset.sizeBytes / 1024).toFixed(1)} KB
          </p>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            aria-label={`Alt text for ${asset.filename}`}
            value={alt}
            onChange={(e) => setAlt(e.target.value)}
            placeholder="Alt text"
            className="h-8 flex-1 rounded border border-border bg-background px-2 text-xs text-foreground"
          />
          <button
            type="button"
            disabled={busy}
            onClick={() => onUpdateAlt(asset.id, alt)}
            className="rounded border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-50"
          >
            Save Alt
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border pt-3">
        <a
          href={asset.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          View URL
        </a>
        <ConfirmDeleteButton
          disabled={busy}
          onConfirm={() => onDelete(asset.id)}
        />
      </div>
    </div>
  );
}
