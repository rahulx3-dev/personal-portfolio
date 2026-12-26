import type { Metadata } from "next";
import { AdminPageWrapper } from "@/components/admin/AdminPageWrapper";
import { SectionsEditor } from "@/components/admin/SectionsEditor";
import { getAdminSectionSettings } from "@/lib/admin-data";

export const metadata: Metadata = {
  title: "Sections & Visibility | Portfolio CMS",
  robots: { index: false, follow: false },
};

export default function AdminSectionsPage() {
  return (
    <AdminPageWrapper
      title="Sections & Visibility"
      description="Control which portfolio sections are visible publicly and their display order."
    >
      {async () => {
        const sections = await getAdminSectionSettings();
        return <SectionsEditor initialSections={sections} />;
      }}
    </AdminPageWrapper>
  );
}
