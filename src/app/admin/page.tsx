import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageWrapper } from "@/components/admin/AdminPageWrapper";
import { StatusBadge } from "@/components/admin/AdminControls";
import { getDashboardOverview } from "@/lib/admin-data";

export const metadata: Metadata = {
  title: "Admin Overview | Portfolio CMS",
  robots: { index: false, follow: false },
};

const QUICK_ACTIONS = [
  { label: "New Project", href: "/admin/projects/new" },
  { label: "Add Skill", href: "/admin/skills" },
  { label: "Add AI Tool", href: "/admin/ai-tools" },
  { label: "Add Experience", href: "/admin/experience" },
  { label: "Upload Media / Resume", href: "/admin/media" },
  { label: "Edit Profile & Contact", href: "/admin/profile" },
];

export default function AdminOverviewPage() {
  return (
    <AdminPageWrapper
      title="Dashboard Overview"
      description="Manage published and draft portfolio content, media assets, and section visibility."
    >
      {async () => {
        const overview = await getDashboardOverview();

        return (
          <div className="space-y-8">
            <section className="space-y-3">
              <h2 className="text-base font-semibold text-foreground">
                Quick Actions
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {QUICK_ACTIONS.map((action) => (
                  <Link
                    key={action.href}
                    href={action.href}
                    className="inline-flex h-9 items-center justify-center rounded-md border border-border bg-surface px-3.5 text-xs font-medium text-foreground hover:bg-muted"
                  >
                    {action.label}
                  </Link>
                ))}
                {overview.configured && (
                  <a
                    href="/api/admin/export"
                    className="inline-flex h-9 items-center justify-center rounded-md bg-accent px-3.5 text-xs font-medium text-accent-foreground hover:opacity-90"
                  >
                    Export JSON Backup
                  </a>
                )}
              </div>
            </section>

            {overview.configured && (
              <>
                <section className="space-y-3">
                  <h2 className="text-base font-semibold text-foreground">
                    Content Inventory
                  </h2>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {overview.counts.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="rounded-md border border-border bg-surface p-4 hover:bg-muted/60"
                      >
                        <p className="text-sm font-medium text-foreground">
                          {item.label}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {item.published} published · {item.draft} draft
                        </p>
                      </Link>
                    ))}
                  </div>
                </section>

                <section className="space-y-3">
                  <h2 className="text-base font-semibold text-foreground">
                    Recently Updated
                  </h2>
                  {overview.recentItems.length === 0 ? (
                    <div className="rounded-md border border-border bg-surface p-5 text-sm text-muted-foreground">
                      No content entries created yet. Use Quick Actions above to
                      add your first item.
                    </div>
                  ) : (
                    <div className="divide-y divide-border rounded-md border border-border bg-surface">
                      {overview.recentItems.map((item, idx) => (
                        <Link
                          key={`${item.type}-${idx}-${item.title}`}
                          href={item.href}
                          className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-muted/50"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-foreground">
                              {item.title}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {item.type} · Updated{" "}
                              {new Date(item.updatedAt).toLocaleDateString()}
                            </p>
                          </div>
                          <StatusBadge
                            status={
                              item.status === "published"
                                ? "published"
                                : "draft"
                            }
                          />
                        </Link>
                      ))}
                    </div>
                  )}
                </section>
              </>
            )}
          </div>
        );
      }}
    </AdminPageWrapper>
  );
}
