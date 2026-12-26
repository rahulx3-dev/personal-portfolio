import { Suspense } from "react";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { MobileMenu } from "@/components/navigation/MobileMenu";
import { NavLinks } from "@/components/navigation/NavLinks";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { getPublicProfile } from "@/lib/public-data";

export async function Header() {
  const { site } = await getPublicProfile();
  const brandLabel = site.name.trim() || "Portfolio";

  return (
    <header className="relative border-b border-border bg-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-foreground"
      >
        Skip to main content
      </a>

      <PageContainer className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="text-base font-semibold tracking-tight text-foreground hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          {brandLabel}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex md:items-center"
        >
          <Suspense fallback={<div className="h-9" />}>
            <NavLinks orientation="horizontal" resumePath={site.resumePath} />
          </Suspense>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Suspense fallback={null}>
            <MobileMenu resumePath={site.resumePath} />
          </Suspense>
        </div>
      </PageContainer>
    </header>
  );
}
