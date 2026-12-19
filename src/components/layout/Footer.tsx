import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { siteConfig } from "@/data/site";

export function Footer() {
  const brandLabel = siteConfig.name.trim() || "Portfolio";
  const currentYear = 2026;

  return (
    <footer className="border-t border-border bg-surface-burgundy">
      <PageContainer className="flex flex-col gap-6 border-x border-border py-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-foreground">
            Thank you for visiting
          </p>
          <p className="text-xs text-muted-foreground">
            &copy; {currentYear} {brandLabel}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:items-end">
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {siteConfig.resumePath && (
                <li>
                  <a
                    href={siteConfig.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                  >
                    Resume
                  </a>
                </li>
              )}
            </ul>
          </nav>

          {siteConfig.socialLinks.length > 0 && (
            <ul
              aria-label="Social links"
              className="flex flex-wrap gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.12em] text-muted-foreground"
            >
              {siteConfig.socialLinks.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target={social.platform === "email" ? undefined : "_blank"}
                    rel={
                      social.platform === "email"
                        ? undefined
                        : "noopener noreferrer"
                    }
                    className="hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </PageContainer>
    </footer>
  );
}
