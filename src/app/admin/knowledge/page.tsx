import type { Metadata } from "next";
import { AdminPageWrapper } from "@/components/admin/AdminPageWrapper";
import {
  CollectionManager,
  type FieldDefinition,
} from "@/components/admin/CollectionManager";
import { technicalKnowledge } from "@/db/schema";
import { upsertKnowledgeAction } from "@/lib/admin-actions";
import { getAdminCollection } from "@/lib/admin-data";

export const metadata: Metadata = {
  title: "Technical Knowledge | Portfolio CMS",
  robots: { index: false, follow: false },
};

const KNOWLEDGE_FIELDS: FieldDefinition[] = [
  { name: "title", label: "Concept / Capability", type: "text", required: true },
  {
    name: "category",
    label: "Category",
    type: "select",
    required: true,
    options: [
      {
        value: "API development and integration",
        label: "API development and integration",
      },
      {
        value: "Authentication and authorization",
        label: "Authentication and authorization",
      },
      { value: "Database design", label: "Database design" },
      { value: "System architecture", label: "System architecture" },
      { value: "Git and version control", label: "Git and version control" },
      { value: "Deployment", label: "Deployment" },
      { value: "Debugging and testing", label: "Debugging and testing" },
      { value: "Responsive development", label: "Responsive development" },
      { value: "Security fundamentals", label: "Security fundamentals" },
      { value: "Automation", label: "Automation" },
      { value: "Other", label: "Other" },
    ],
  },
  { name: "description", label: "Description", type: "textarea" },
  {
    name: "relatedProjectIds",
    label: "Related Project Slugs (comma-separated, optional)",
    type: "comma_list",
  },
];

export default function AdminKnowledgePage() {
  return (
    <AdminPageWrapper
      title="Technical Knowledge & Capabilities"
      description="Manage engineering concepts and practical capabilities."
    >
      {async () => {
        const rows = await getAdminCollection(technicalKnowledge);
        return (
          <CollectionManager
            resource="technicalKnowledge"
            singularLabel="Knowledge Entry"
            titleField="title"
            subtitleField="category"
            fields={KNOWLEDGE_FIELDS}
            items={rows}
            onSave={upsertKnowledgeAction}
          />
        );
      }}
    </AdminPageWrapper>
  );
}
