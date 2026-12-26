"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const ADMIN_NAV = [
  { label: "Overview", href: "/admin" },
  { label: "Profile & Contact", href: "/admin/profile" },
  { label: "Skills", href: "/admin/skills" },
  { label: "AI Tools", href: "/admin/ai-tools" },
  { label: "Technical Knowledge", href: "/admin/knowledge" },
  { label: "Developer Profile", href: "/admin/developer" },
  { label: "Projects", href: "/admin/projects" },
  { label: "Experience & Education", href: "/admin/experience" },
  { label: "Current Focus (Now)", href: "/admin/now" },
  { label: "Media & Resume", href: "/admin/media" },
  { label: "Sections & Visibility", href: "/admin/sections" },
];

interface AdminShellProps {
  title: string;
  description?: string;
  adminEmail: string;
  envStatus: {
    database: boolean;
    blob: boolean;
    redis: boolean;
  };
  children: React.ReactNode;
}

export function AdminShell({
  title,
  description,
  adminEmail,
  envStatus,
  children,
}: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } finally {
      router.push("/admin/login");
      router.refresh();
    }
  };

  const missingServices = [
    !envStatus.database && "DATABASE_URL (Neon PostgreSQL)",
    !envStatus.blob && "BLOB_READ_WRITE_TOKEN (Vercel Blob)",
    !envStatus.redis && "UPSTASH_REDIS_* (Upstash Rate Limiting)",
  ].filter(Boolean) as string[];

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col md:flex-row">
      <aside className="border-b border-border bg-surface md:w-64 md:shrink-0 md:border-b-0 md:border-r">
        <div className="flex items-center justify-between border-b border-border px-4 py-4">
          <div>
            <p className="text-sm font-semibold text-foreground">
              Portfolio CMS
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {adminEmail}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            aria-expanded={mobileNavOpen}
            className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground md:hidden"
          >
            {mobileNavOpen ? "Close" : "Sections"}
          </button>
        </div>

        <nav
          aria-label="Admin sections"
          className={`${mobileNavOpen ? "block" : "hidden"} space-y-1 p-3 md:block`}
        >
          {ADMIN_NAV.map((item) => {
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileNavOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`block rounded-md px-3 py-2 text-sm font-medium ${
                  active
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <div className="mt-4 space-y-2 border-t border-border pt-4">
            <Link
              href="/"
              className="block rounded-md border border-border bg-background px-3 py-2 text-center text-xs font-medium text-foreground hover:bg-muted"
            >
              View Public Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              disabled={loggingOut}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-foreground hover:bg-muted disabled:opacity-50"
            >
              {loggingOut ? "Signing out..." : "Sign Out"}
            </button>
          </div>
        </nav>
      </aside>

      <div className="flex-1 space-y-6 p-4 sm:p-8">
        <header className="space-y-1 border-b border-border pb-4">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            {title}
          </h1>
          {description && (
            <p className="text-sm text-muted-foreground">{description}</p>
          )}
        </header>

        {missingServices.length > 0 && (
          <div
            role="status"
            className="rounded-md border border-border bg-surface p-4 text-sm"
          >
            <p className="font-medium text-foreground">
              External services not fully configured
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Missing environment variables: {missingServices.join(", ")}. Add
              them in <code>.env.local</code> (and Vercel) to enable live
              persistence, uploads, and rate limiting.
            </p>
          </div>
        )}

        {children}
      </div>
    </div>
  );
}
