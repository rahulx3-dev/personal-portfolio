"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ItemActionBar,
  StatusBadge,
} from "@/components/admin/AdminControls";
import { FormField } from "@/components/ui/FormField";
import {
  deleteCollectionItemAction,
  reorderCollectionItemAction,
  togglePublishAction,
  type ResourceKey,
} from "@/lib/admin-actions";
import { splitCommaList, splitLineList } from "@/lib/cms-validation";

export interface FieldDefinition {
  name: string;
  label: string;
  type: "text" | "textarea" | "select" | "comma_list" | "line_list";
  required?: boolean;
  placeholder?: string;
  options?: { value: string; label: string }[];
}

export interface ManagedRecord {
  id: string;
  status: "draft" | "published";
  displayOrder: number;
  [key: string]: unknown;
}

interface CollectionManagerProps {
  resource: ResourceKey;
  singularLabel: string;
  titleField: string;
  subtitleField?: string;
  fields: FieldDefinition[];
  items: ManagedRecord[];
  onSave: (
    id: string | null,
    payload: Record<string, unknown>
  ) => Promise<{ ok: boolean }>;
}

const INPUT_CLASS =
  "w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

function buildInitialForm(
  fields: FieldDefinition[],
  record?: ManagedRecord | null
): Record<string, string> {
  const state: Record<string, string> = {
    status: record?.status ?? "draft",
  };
  for (const field of fields) {
    const raw = record?.[field.name];
    if (Array.isArray(raw)) {
      state[field.name] =
        field.type === "line_list" ? raw.join("\n") : raw.join(", ");
    } else if (typeof raw === "string") {
      state[field.name] = raw;
    } else {
      state[field.name] =
        field.type === "select" && field.options?.[0]
          ? field.options[0].value
          : "";
    }
  }
  return state;
}

export function CollectionManager({
  resource,
  singularLabel,
  titleField,
  subtitleField,
  fields,
  items,
  onSave,
}: CollectionManagerProps) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formState, setFormState] = useState<Record<string, string>>(() =>
    buildInitialForm(fields)
  );
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const openCreate = () => {
    setEditingId(null);
    setFormState(buildInitialForm(fields));
    setShowForm(true);
    setFeedback(null);
  };

  const openEdit = (item: ManagedRecord) => {
    setEditingId(item.id);
    setFormState(buildInitialForm(fields, item));
    setShowForm(true);
    setFeedback(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    setFeedback(null);

    try {
      const payload: Record<string, unknown> = {
        status: formState.status === "published" ? "published" : "draft",
        displayOrder:
          editingId !== null
            ? (items.find((i) => i.id === editingId)?.displayOrder ?? 0)
            : items.length,
      };

      for (const field of fields) {
        const val = formState[field.name] ?? "";
        if (field.type === "comma_list") {
          payload[field.name] = splitCommaList(val);
        } else if (field.type === "line_list") {
          payload[field.name] = splitLineList(val);
        } else {
          payload[field.name] = val;
        }
      }

      await onSave(editingId, payload);
      setShowForm(false);
      setEditingId(null);
      setFeedback({
        type: "success",
        message: `${singularLabel} saved.`,
      });
      router.refresh();
    } catch (err) {
      setFeedback({
        type: "error",
        message:
          err instanceof Error
            ? err.message
            : `Failed to save ${singularLabel.toLowerCase()}.`,
      });
    } finally {
      setBusy(false);
    }
  };

  const runRowAction = async (fn: () => Promise<unknown>) => {
    setBusy(true);
    setFeedback(null);
    try {
      await fn();
      router.refresh();
    } catch (err) {
      setFeedback({
        type: "error",
        message: err instanceof Error ? err.message : "Action failed.",
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">
          {items.length} {items.length === 1 ? "entry" : "entries"}
        </p>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex h-9 items-center justify-center rounded-md bg-accent px-4 text-xs font-medium text-accent-foreground hover:opacity-90"
        >
          Add {singularLabel}
        </button>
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

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-md border border-border bg-surface p-5"
        >
          <h2 className="text-sm font-semibold text-foreground">
            {editingId ? `Edit ${singularLabel}` : `New ${singularLabel}`}
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {fields.map((field) => {
              const isWide =
                field.type === "textarea" ||
                field.type === "line_list" ||
                field.type === "comma_list";
              return (
                <div
                  key={field.name}
                  className={isWide ? "sm:col-span-2" : undefined}
                >
                  <FormField
                    id={`field-${resource}-${field.name}`}
                    label={field.label}
                    required={field.required}
                  >
                    {field.type === "textarea" || field.type === "line_list" ? (
                      <textarea
                        id={`field-${resource}-${field.name}`}
                        rows={3}
                        required={field.required}
                        placeholder={field.placeholder}
                        value={formState[field.name] ?? ""}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            [field.name]: e.target.value,
                          }))
                        }
                        className={INPUT_CLASS}
                      />
                    ) : field.type === "select" ? (
                      <select
                        id={`field-${resource}-${field.name}`}
                        required={field.required}
                        value={formState[field.name] ?? ""}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            [field.name]: e.target.value,
                          }))
                        }
                        className={`${INPUT_CLASS} h-10`}
                      >
                        {field.options?.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        id={`field-${resource}-${field.name}`}
                        type="text"
                        required={field.required}
                        placeholder={field.placeholder}
                        value={formState[field.name] ?? ""}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            [field.name]: e.target.value,
                          }))
                        }
                        className={`${INPUT_CLASS} h-10`}
                      />
                    )}
                  </FormField>
                </div>
              );
            })}

            <FormField id={`field-${resource}-status`} label="Status">
              <select
                id={`field-${resource}-status`}
                value={formState.status ?? "draft"}
                onChange={(e) =>
                  setFormState((prev) => ({
                    ...prev,
                    status: e.target.value,
                  }))
                }
                className={`${INPUT_CLASS} h-10`}
              >
                <option value="draft">Draft (Private)</option>
                <option value="published">Published (Public)</option>
              </select>
            </FormField>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="submit"
              disabled={busy}
              className="inline-flex h-9 items-center justify-center rounded-md bg-accent px-4 text-xs font-medium text-accent-foreground hover:opacity-90 disabled:opacity-50"
            >
              {busy ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
              }}
              className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-background px-4 text-xs font-medium text-foreground hover:bg-muted"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {items.length === 0 ? (
        <div className="rounded-md border border-border bg-surface p-6 text-sm text-muted-foreground">
          No {singularLabel.toLowerCase()} entries added yet.
        </div>
      ) : (
        <div className="divide-y divide-border rounded-md border border-border bg-surface">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-medium text-foreground">
                    {String(item[titleField] ?? "")}
                  </p>
                  <StatusBadge status={item.status} />
                </div>
                {subtitleField && Boolean(item[subtitleField]) && (
                  <p className="text-xs text-muted-foreground">
                    {String(item[subtitleField])}
                  </p>
                )}
              </div>

              <ItemActionBar
                status={item.status}
                isFirst={idx === 0}
                isLast={idx === items.length - 1}
                busy={busy}
                onEdit={() => openEdit(item)}
                onTogglePublish={() =>
                  runRowAction(() =>
                    togglePublishAction(
                      resource,
                      item.id,
                      item.status === "published" ? "draft" : "published"
                    )
                  )
                }
                onMove={(direction) =>
                  runRowAction(() =>
                    reorderCollectionItemAction(resource, item.id, direction)
                  )
                }
                onDelete={() =>
                  runRowAction(() =>
                    deleteCollectionItemAction(resource, item.id)
                  )
                }
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
