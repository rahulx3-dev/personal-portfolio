import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { getPublicProfile } from "@/lib/public-data";

export async function Footer() {
  const { site } = await getPublicProfile();
  const brandLabel = site.name.trim() || "Portfolio";
  const currentYear = 2026;

  return (
    <footer className="border-t border-border bg-background py-8">
      <PageContainer className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-foreground">{brandLabel}</p>
          <p className="text-xs text-muted-foreground">
            &copy; {currentYear} {brandLabel}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:items-end">
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
              {site.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {site.resumePath && (
                <li>
                  <a
                    href={site.resumePath}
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

          {site.socialLinks.length > 0 && (
            <ul
              aria-label="Social links"
              className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground"
            >
              {site.socialLinks.map((social) => (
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
