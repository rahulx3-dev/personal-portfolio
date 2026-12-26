import type { Metadata } from "next";
import { AdminPageWrapper } from "@/components/admin/AdminPageWrapper";
import { ProjectsListManager } from "@/components/admin/ProjectsListManager";
import { projects } from "@/db/schema";
import { getAdminCollection } from "@/lib/admin-data";

export const metadata: Metadata = {
  title: "Projects | Portfolio CMS",
  robots: { index: false, follow: false },
};

export default function AdminProjectsPage() {
  return (
    <AdminPageWrapper
      title="Projects & Case Studies"
      description="Create, edit, reorder, publish, and unpublish portfolio projects."
    >
      {async () => {
        const rows = await getAdminCollection(projects);
        return <ProjectsListManager projects={rows} />;
      }}
    </AdminPageWrapper>
  );
}
