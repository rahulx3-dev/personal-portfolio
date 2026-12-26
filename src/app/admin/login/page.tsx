import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { PageContainer } from "@/components/layout/PageContainer";
import { getAdminSession } from "@/lib/auth";
import { isAuthConfigured } from "@/lib/env";

export const metadata: Metadata = {
  title: "Admin Login | Portfolio CMS",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) {
    redirect("/admin");
  }

  return (
    <PageContainer className="py-16">
      <div className="mx-auto max-w-md space-y-6">
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Administrator Sign In
          </h1>
          <p className="text-sm text-muted-foreground">
            Private access for managing portfolio content.
          </p>
        </header>
        <LoginForm authConfigured={isAuthConfigured()} />
      </div>
    </PageContainer>
  );
}
