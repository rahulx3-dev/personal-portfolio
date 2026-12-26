import type { Metadata } from "next";
import { AdminPageWrapper } from "@/components/admin/AdminPageWrapper";
import { ProfileEditor } from "@/components/admin/ProfileEditor";
import { getAdminProfileData } from "@/lib/admin-data";

export const metadata: Metadata = {
  title: "Profile & Contact | Portfolio CMS",
  robots: { index: false, follow: false },
};

export default function AdminProfilePage() {
  return (
    <AdminPageWrapper
      title="Profile & Contact"
      description="Manage personal introduction, biography, location, photo, resume, public email, and social links."
    >
      {async () => {
        const { profile, media } = await getAdminProfileData();
        return <ProfileEditor initialProfile={profile} mediaOptions={media} />;
      }}
    </AdminPageWrapper>
  );
}
