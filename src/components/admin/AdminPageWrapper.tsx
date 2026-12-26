import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { PageContainer } from "@/components/layout/PageContainer";
import { getAdminSession } from "@/lib/auth";
import {
  isBlobConfigured,
  isDatabaseConfigured,
  isRedisConfigured,
} from "@/lib/env";

interface AdminPageWrapperProps {
  title: string;
  description?: string;
  children: ReactNode | (() => Promise<ReactNode>);
}

async function AuthenticatedAdminContent({
  title,
  description,
  children,
}: AdminPageWrapperProps) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const content = typeof children === "function" ? await children() : children;

  return (
    <AdminShell
      title={title}
      description={description}
      adminEmail={session.email}
      envStatus={{
        database: isDatabaseConfigured(),
        blob: isBlobConfigured(),
        redis: isRedisConfigured(),
      }}
    >
      {content}
    </AdminShell>
  );
}

export function AdminPageWrapper(props: AdminPageWrapperProps) {
  return (
    <Suspense
      fallback={
        <PageContainer className="py-12">
          <p className="text-sm text-muted-foreground">
            Loading admin workspace...
          </p>
        </PageContainer>
      }
    >
      <AuthenticatedAdminContent {...props} />
    </Suspense>
  );
}
