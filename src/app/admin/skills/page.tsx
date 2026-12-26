import type { Metadata } from "next";
import { AdminPageWrapper } from "@/components/admin/AdminPageWrapper";
import {
  CollectionManager,
  type FieldDefinition,
} from "@/components/admin/CollectionManager";
import { skills } from "@/db/schema";
import { upsertSkillAction } from "@/lib/admin-actions";
import { getAdminCollection } from "@/lib/admin-data";

export const metadata: Metadata = {
  title: "Technical Skills | Portfolio CMS",
  robots: { index: false, follow: false },
};

const SKILL_FIELDS: FieldDefinition[] = [
  { name: "name", label: "Skill Name", type: "text", required: true },
  {
    name: "category",
    label: "Category",
    type: "select",
    required: true,
    options: [
      { value: "Programming languages", label: "Programming languages" },
      { value: "Frontend technologies", label: "Frontend technologies" },
      { value: "Backend technologies", label: "Backend technologies" },
      { value: "Databases", label: "Databases" },
      { value: "Cloud platforms", label: "Cloud platforms" },
      { value: "DevOps tools", label: "DevOps tools" },
      { value: "Frameworks and libraries", label: "Frameworks and libraries" },
      { value: "Developer tools", label: "Developer tools" },
      { value: "Testing technologies", label: "Testing technologies" },
      { value: "Other technical skills", label: "Other technical skills" },
    ],
  },
  {
    name: "description",
    label: "Description (Optional)",
    type: "textarea",
  },
  {
    name: "experienceNote",
    label: "Experience Note (Optional)",
    type: "text",
  },
  {
    name: "iconUrl",
    label: "Logo / Icon URL (Optional)",
    type: "text",
  },
];

export default function AdminSkillsPage() {
  return (
    <AdminPageWrapper
      title="Technical Skills"
      description="Manage programming languages, frameworks, databases, cloud, DevOps, and testing skills."
    >
      {async () => {
        const rows = await getAdminCollection(skills);
        return (
          <CollectionManager
            resource="skills"
            singularLabel="Skill"
            titleField="name"
            subtitleField="category"
            fields={SKILL_FIELDS}
            items={rows}
            onSave={upsertSkillAction}
          />
        );
      }}
    </AdminPageWrapper>
  );
}
