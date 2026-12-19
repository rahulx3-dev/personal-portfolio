import { Suspense } from "react";
import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { MobileMenu } from "@/components/navigation/MobileMenu";
import { NavLinks } from "@/components/navigation/NavLinks";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { siteConfig } from "@/data/site";

export function Header() {
  const brandLabel = siteConfig.name.trim() || "Portfolio";

  return (
    <header className="relative border-b border-border bg-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:border focus:border-border focus:bg-accent focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:uppercase focus:tracking-[0.12em] focus:text-accent-foreground"
      >
        Skip to main content
      </a>

      <PageContainer className="flex h-16 items-center justify-between gap-4 border-x border-border">
        <Link
          href="/"
          className="text-xs font-medium uppercase tracking-[0.14em] text-foreground hover:text-display-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          {brandLabel}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex md:items-center"
        >
          <Suspense fallback={<div className="h-8" />}>
            <NavLinks orientation="horizontal" />
          </Suspense>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Suspense fallback={null}>
            <MobileMenu />
          </Suspense>
        </div>
      </PageContainer>
    </header>
  );
}
