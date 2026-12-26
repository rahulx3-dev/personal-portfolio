import type { Metadata } from "next";
import { AdminPageWrapper } from "@/components/admin/AdminPageWrapper";
import {
  CollectionManager,
  type FieldDefinition,
} from "@/components/admin/CollectionManager";
import { aiTools } from "@/db/schema";
import { upsertAiToolAction } from "@/lib/admin-actions";
import { getAdminCollection } from "@/lib/admin-data";

export const metadata: Metadata = {
  title: "AI Tools & Workflow | Portfolio CMS",
  robots: { index: false, follow: false },
};

const AI_TOOL_FIELDS: FieldDefinition[] = [
  { name: "name", label: "Tool or Model Name", type: "text", required: true },
  {
    name: "category",
    label: "Category",
    type: "select",
    required: true,
    options: [
      { value: "AI coding assistants", label: "AI coding assistants" },
      { value: "AI research tools", label: "AI research tools" },
      { value: "AI design tools", label: "AI design tools" },
      { value: "AI automation tools", label: "AI automation tools" },
      { value: "AI APIs and models", label: "AI APIs and models" },
      { value: "Other AI tools", label: "Other AI-powered development tools" },
    ],
  },
  {
    name: "description",
    label: "Description (Optional)",
    type: "textarea",
  },
  {
    name: "useCase",
    label: "How I Use This Tool",
    type: "textarea",
    placeholder: "Explain your actual workflow or use case...",
  },
  { name: "logoUrl", label: "Logo URL (Optional)", type: "text" },
  { name: "linkUrl", label: "Reference Link (Optional)", type: "text" },
];

export default function AdminAiToolsPage() {
  return (
    <AdminPageWrapper
      title="AI Tools & Workflow"
      description="Manage AI coding assistants, research tools, design tools, automation, and APIs/models."
    >
      {async () => {
        const rows = await getAdminCollection(aiTools);
        return (
          <CollectionManager
            resource="aiTools"
            singularLabel="AI Tool"
            titleField="name"
            subtitleField="category"
            fields={AI_TOOL_FIELDS}
            items={rows}
            onSave={upsertAiToolAction}
          />
        );
      }}
    </AdminPageWrapper>
  );
}
