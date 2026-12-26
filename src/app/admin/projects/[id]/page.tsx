import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminPageWrapper } from "@/components/admin/AdminPageWrapper";
import { ProjectEditor } from "@/components/admin/ProjectEditor";
import { mediaAssets } from "@/db/schema";
import { getAdminCollection, getAdminProjectById } from "@/lib/admin-data";

export const metadata: Metadata = {
  title: "Edit Project | Portfolio CMS",
  robots: { index: false, follow: false },
};

export default function AdminProjectEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <AdminPageWrapper
      title="Project Editor"
      description="Edit project details, stack, architecture, challenges, screenshots, and publication status."
    >
      {async () => {
        const { id } = await params;
        const isNew = id === "new";
        const [project, media] = await Promise.all([
          isNew ? Promise.resolve(null) : getAdminProjectById(id),
          getAdminCollection(mediaAssets),
        ]);

        if (!isNew && !project) {
          notFound();
        }

        return (
          <ProjectEditor
            projectId={isNew ? null : id}
            initialProject={project}
            mediaOptions={media}
          />
        );
      }}
    </AdminPageWrapper>
  );
}
