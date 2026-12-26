"use client";

import { useState, type FormEvent } from "react";
import { saveSectionSettingsAction } from "@/lib/admin-actions";

interface SectionItem {
  sectionKey: string;
  label: string;
  isVisible: boolean;
  displayOrder: number;
}

export function SectionsEditor({
  initialSections,
}: {
  initialSections: SectionItem[];
}) {
  const [sections, setSections] = useState<SectionItem[]>(initialSections);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const move = (index: number, direction: "up" | "down") => {
    const target = direction === "up" ? index - 1 : index + 1;
    if (target < 0 || target >= sections.length) return;
    const next = [...sections];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    setSections(next.map((s, idx) => ({ ...s, displayOrder: idx + 1 })));
  };

  const toggleVisible = (index: number) => {
    setSections((prev) =>
      prev.map((s, idx) =>
        idx === index ? { ...s, isVisible: !s.isVisible } : s
      )
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);
    try {
      await saveSectionSettingsAction(sections);
      setFeedback("Section visibility and order saved.");
    } catch (err) {
      setFeedback(
        err instanceof Error ? err.message : "Failed to save section settings."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="divide-y divide-border rounded-md border border-border bg-surface">
        {sections.map((section, index) => (
          <div
            key={section.sectionKey}
            className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <label className="flex items-center gap-3 text-sm font-medium text-foreground">
              <input
                type="checkbox"
                checked={section.isVisible}
                onChange={() => toggleVisible(index)}
                className="h-4 w-4"
              />
              <span>{section.label}</span>
              <span className="font-mono text-xs text-muted-foreground">
                ({section.sectionKey})
              </span>
            </label>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={index === 0}
                onClick={() => move(index, "up")}
                className="rounded border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-40"
              >
                Up
              </button>
              <button
                type="button"
                disabled={index === sections.length - 1}
                onClick={() => move(index, "down")}
                className="rounded border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-40"
              >
                Down
              </button>
            </div>
          </div>
        ))}
      </div>

      {feedback && (
        <p role="status" className="text-sm text-foreground">
          {feedback}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="inline-flex h-10 items-center justify-center rounded-md bg-accent px-5 text-sm font-medium text-accent-foreground hover:opacity-90 disabled:opacity-50"
      >
        {saving ? "Saving..." : "Save Section Settings"}
      </button>
    </form>
  );
}
