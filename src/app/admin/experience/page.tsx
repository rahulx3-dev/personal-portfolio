import type { Metadata } from "next";
import { AdminPageWrapper } from "@/components/admin/AdminPageWrapper";
import {
  CollectionManager,
  type FieldDefinition,
} from "@/components/admin/CollectionManager";
import { experienceItems } from "@/db/schema";
import { upsertExperienceAction } from "@/lib/admin-actions";
import { getAdminCollection } from "@/lib/admin-data";

export const metadata: Metadata = {
  title: "Experience & Education | Portfolio CMS",
  robots: { index: false, follow: false },
};

const EXPERIENCE_FIELDS: FieldDefinition[] = [
  {
    name: "category",
    label: "Category",
    type: "select",
    required: true,
    options: [
      { value: "education", label: "Education" },
      { value: "internship", label: "Internship" },
      { value: "employment", label: "Employment" },
      { value: "technical_experience", label: "Technical Experience" },
      { value: "hackathon", label: "Hackathon" },
      { value: "achievement", label: "Achievement" },
      { value: "certification", label: "Certification" },
      { value: "award", label: "Award" },
      { value: "open_source", label: "Open-source contribution" },
    ],
  },
  { name: "title", label: "Title / Role / Degree", type: "text", required: true },
  {
    name: "organization",
    label: "Organization / Institution",
    type: "text",
    required: true,
  },
  {
    name: "period",
    label: "Dates / Period",
    type: "text",
    required: true,
    placeholder: "e.g. 2023 - Present",
  },
  { name: "location", label: "Location (Optional)", type: "text" },
  { name: "description", label: "Description (Optional)", type: "textarea" },
  {
    name: "highlights",
    label: "Highlights (one per line, optional)",
    type: "line_list",
  },
  {
    name: "supportingUrl",
    label: "Supporting Link / Credential URL (Optional)",
    type: "text",
  },
];

export default function AdminExperiencePage() {
  return (
    <AdminPageWrapper
      title="Experience & Education"
      description="Manage education, internships, employment, hackathons, certifications, awards, and open-source contributions."
    >
      {async () => {
        const rows = await getAdminCollection(experienceItems);
        return (
          <CollectionManager
            resource="experienceItems"
            singularLabel="Experience Entry"
            titleField="title"
            subtitleField="organization"
            fields={EXPERIENCE_FIELDS}
            items={rows}
            onSave={upsertExperienceAction}
          />
        );
      }}
    </AdminPageWrapper>
  );
}
