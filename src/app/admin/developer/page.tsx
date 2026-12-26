import type { Metadata } from "next";
import { AdminPageWrapper } from "@/components/admin/AdminPageWrapper";
import {
  CollectionManager,
  type FieldDefinition,
} from "@/components/admin/CollectionManager";
import {
  devTools,
  learningJourney,
  methodologyItems,
  technicalDomains,
} from "@/db/schema";
import {
  upsertDevToolAction,
  upsertDomainAction,
  upsertLearningAction,
  upsertMethodologyAction,
} from "@/lib/admin-actions";
import { getAdminCollection } from "@/lib/admin-data";

export const metadata: Metadata = {
  title: "Developer Profile | Portfolio CMS",
  robots: { index: false, follow: false },
};

const DOMAIN_FIELDS: FieldDefinition[] = [
  { name: "name", label: "Domain Name", type: "text", required: true },
  {
    name: "category",
    label: "Category",
    type: "select",
    required: true,
    options: [
      { value: "Web development", label: "Web development" },
      {
        value: "Artificial intelligence and machine learning",
        label: "Artificial intelligence and machine learning",
      },
      { value: "Cloud computing", label: "Cloud computing" },
      { value: "Cybersecurity", label: "Cybersecurity" },
      { value: "Automation", label: "Automation" },
      { value: "Software engineering", label: "Software engineering" },
      { value: "Other", label: "Other" },
    ],
  },
  { name: "description", label: "Description", type: "textarea" },
];

const DEV_TOOL_FIELDS: FieldDefinition[] = [
  { name: "name", label: "Tool / Platform Name", type: "text", required: true },
  {
    name: "category",
    label: "Category",
    type: "select",
    required: true,
    options: [
      { value: "IDEs and code editors", label: "IDEs and code editors" },
      { value: "Version control tools", label: "Version control tools" },
      { value: "Design tools", label: "Design tools" },
      { value: "API testing tools", label: "API testing tools" },
      { value: "Deployment platforms", label: "Deployment platforms" },
      { value: "Cloud platforms", label: "Cloud platforms" },
      { value: "Project management tools", label: "Project management tools" },
      { value: "Other", label: "Other" },
    ],
  },
  { name: "description", label: "Description", type: "textarea" },
  { name: "linkUrl", label: "Link (Optional)", type: "text" },
];

const METHODOLOGY_FIELDS: FieldDefinition[] = [
  { name: "title", label: "Practice / Title", type: "text", required: true },
  {
    name: "category",
    label: "Category",
    type: "select",
    required: true,
    options: [
      {
        value: "Planning and requirement analysis",
        label: "Planning and requirement analysis",
      },
      { value: "System architecture", label: "System architecture" },
      { value: "Problem-solving approaches", label: "Problem-solving approaches" },
      {
        value: "Debugging and testing practices",
        label: "Debugging and testing practices",
      },
      {
        value: "Git and collaboration workflows",
        label: "Git and collaboration workflows",
      },
      {
        value: "Deployment and maintenance",
        label: "Deployment and maintenance",
      },
    ],
  },
  { name: "description", label: "Description", type: "textarea" },
];

const LEARNING_FIELDS: FieldDefinition[] = [
  { name: "title", label: "Topic / Milestone", type: "text", required: true },
  {
    name: "stage",
    label: "Stage",
    type: "select",
    required: true,
    options: [
      { value: "currently_learning", label: "Currently learning" },
      { value: "recently_explored", label: "Recently explored" },
      { value: "completed", label: "Completed learning milestones" },
      { value: "future_goal", label: "Future learning goals" },
    ],
  },
  { name: "description", label: "Description", type: "textarea" },
  {
    name: "technologies",
    label: "Related Technologies (comma-separated)",
    type: "comma_list",
  },
  { name: "resourceUrl", label: "Resource URL (Optional)", type: "text" },
];

export default function AdminDeveloperPage() {
  return (
    <AdminPageWrapper
      title="Developer Profile"
      description="Manage technical domains, developer tools & platforms, methodology, and learning journey."
    >
      {async () => {
        const [domains, tools, methodology, learning] = await Promise.all([
          getAdminCollection(technicalDomains),
          getAdminCollection(devTools),
          getAdminCollection(methodologyItems),
          getAdminCollection(learningJourney),
        ]);

        return (
          <div className="space-y-12">
            <section className="space-y-4">
              <h2 className="border-b border-border pb-2 text-base font-semibold text-foreground">
                Technical Domains
              </h2>
              <CollectionManager
                resource="technicalDomains"
                singularLabel="Domain"
                titleField="name"
                subtitleField="category"
                fields={DOMAIN_FIELDS}
                items={domains}
                onSave={upsertDomainAction}
              />
            </section>

            <section className="space-y-4">
              <h2 className="border-b border-border pb-2 text-base font-semibold text-foreground">
                Developer Tools &amp; Platforms
              </h2>
              <CollectionManager
                resource="devTools"
                singularLabel="Developer Tool"
                titleField="name"
                subtitleField="category"
                fields={DEV_TOOL_FIELDS}
                items={tools}
                onSave={upsertDevToolAction}
              />
            </section>

            <section className="space-y-4">
              <h2 className="border-b border-border pb-2 text-base font-semibold text-foreground">
                Development Methodology
              </h2>
              <CollectionManager
                resource="methodologyItems"
                singularLabel="Methodology Item"
                titleField="title"
                subtitleField="category"
                fields={METHODOLOGY_FIELDS}
                items={methodology}
                onSave={upsertMethodologyAction}
              />
            </section>

            <section className="space-y-4">
              <h2 className="border-b border-border pb-2 text-base font-semibold text-foreground">
                Learning Journey
              </h2>
              <CollectionManager
                resource="learningJourney"
                singularLabel="Learning Entry"
                titleField="title"
                subtitleField="stage"
                fields={LEARNING_FIELDS}
                items={learning}
                onSave={upsertLearningAction}
              />
            </section>
          </div>
        );
      }}
    </AdminPageWrapper>
  );
}
