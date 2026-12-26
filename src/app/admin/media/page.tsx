import type { Metadata } from "next";
import { AdminPageWrapper } from "@/components/admin/AdminPageWrapper";
import { MediaManager } from "@/components/admin/MediaManager";
import { mediaAssets } from "@/db/schema";
import { getAdminCollection } from "@/lib/admin-data";

export const metadata: Metadata = {
  title: "Media & Resume | Portfolio CMS",
  robots: { index: false, follow: false },
};

export default function AdminMediaPage() {
  return (
    <AdminPageWrapper
      title="Media & Resume"
      description="Upload, preview, replace, and manage images and your resume PDF."
    >
      {async () => {
        const assets = await getAdminCollection(mediaAssets);
        return <MediaManager initialAssets={assets} />;
      }}
    </AdminPageWrapper>
  );
}
