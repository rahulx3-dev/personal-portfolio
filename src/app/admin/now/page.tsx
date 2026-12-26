import type { Metadata } from "next";
import { AdminPageWrapper } from "@/components/admin/AdminPageWrapper";
import {
  CollectionManager,
  type FieldDefinition,
} from "@/components/admin/CollectionManager";
import { nowItems } from "@/db/schema";
import { upsertNowItemAction } from "@/lib/admin-actions";
import { getAdminCollection } from "@/lib/admin-data";

export const metadata: Metadata = {
  title: "Current Focus (Now) | Portfolio CMS",
  robots: { index: false, follow: false },
};

const NOW_FIELDS: FieldDefinition[] = [
  {
    name: "groupKey",
    label: "Section",
    type: "select",
    required: true,
    options: [
      { value: "learning", label: "Currently learning" },
      { value: "building", label: "What I am building" },
      { value: "exploring", label: "Technologies exploring" },
      { value: "goals", label: "Current goals" },
      { value: "interests", label: "Areas of interest" },
    ],
  },
  {
    name: "content",
    label: "Entry",
    type: "textarea",
    required: true,
  },
];

export default function AdminNowPage() {
  return (
    <AdminPageWrapper
      title="Current Focus (Now)"
      description="Manage what you are currently learning, building, exploring, and aiming for."
    >
      {async () => {
        const rows = await getAdminCollection(nowItems);
        return (
          <CollectionManager
            resource="nowItems"
            singularLabel="Now Entry"
            titleField="content"
            subtitleField="groupKey"
            fields={NOW_FIELDS}
            items={rows}
            onSave={upsertNowItemAction}
          />
        );
      }}
    </AdminPageWrapper>
  );
}
