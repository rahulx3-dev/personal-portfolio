"use client";

import { useState } from "react";

export function StatusBadge({ status }: { status: "draft" | "published" }) {
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium ${
        status === "published"
          ? "border-border bg-accent text-accent-foreground"
          : "border-border bg-background text-muted-foreground"
      }`}
    >
      {status === "published" ? "Published" : "Draft"}
    </span>
  );
}

interface ConfirmDeleteButtonProps {
  onConfirm: () => Promise<void> | void;
  disabled?: boolean;
  label?: string;
}

export function ConfirmDeleteButton({
  onConfirm,
  disabled = false,
  label = "Delete",
}: ConfirmDeleteButtonProps) {
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return (
      <button
        type="button"
        disabled={disabled}
        onClick={() => setConfirming(true)}
        className="rounded border border-border bg-background px-2.5 py-1 text-xs font-medium text-red-600 hover:bg-muted disabled:opacity-50 dark:text-red-400"
      >
        {label}
      </button>
    );
  }

  return (
    <div className="inline-flex items-center gap-1.5">
      <button
        type="button"
        disabled={disabled}
        onClick={async () => {
          await onConfirm();
          setConfirming(false);
        }}
        className="rounded border border-red-600 bg-red-600 px-2.5 py-1 text-xs font-medium text-white hover:opacity-90 disabled:opacity-50"
      >
        Confirm
      </button>
      <button
        type="button"
        disabled={disabled}
        onClick={() => setConfirming(false)}
        className="rounded border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-50"
      >
        Cancel
      </button>
    </div>
  );
}

interface ItemActionBarProps {
  status: "draft" | "published";
  isFirst: boolean;
  isLast: boolean;
  busy: boolean;
  onEdit: () => void;
  onTogglePublish: () => void;
  onMove: (direction: "up" | "down") => void;
  onDelete: () => void;
}

export function ItemActionBar({
  status,
  isFirst,
  isLast,
  busy,
  onEdit,
  onTogglePublish,
  onMove,
  onDelete,
}: ItemActionBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        disabled={busy || isFirst}
        onClick={() => onMove("up")}
        aria-label="Move up"
        className="rounded border border-border bg-background px-2 py-1 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-40"
      >
        Up
      </button>
      <button
        type="button"
        disabled={busy || isLast}
        onClick={() => onMove("down")}
        aria-label="Move down"
        className="rounded border border-border bg-background px-2 py-1 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-40"
      >
        Down
      </button>
      <button
        type="button"
        disabled={busy}
        onClick={onTogglePublish}
        className="rounded border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-50"
      >
        {status === "published" ? "Unpublish" : "Publish"}
      </button>
      <button
        type="button"
        disabled={busy}
        onClick={onEdit}
        className="rounded border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-50"
      >
        Edit
      </button>
      <ConfirmDeleteButton disabled={busy} onConfirm={onDelete} />
    </div>
  );
}
