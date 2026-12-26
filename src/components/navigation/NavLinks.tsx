"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site";

interface NavLinksProps {
  orientation?: "horizontal" | "vertical";
  resumePath?: string | null;
  onNavigate?: () => void;
}

export function NavLinks({
  orientation = "horizontal",
  resumePath,
  onNavigate,
}: NavLinksProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const containerClass =
    orientation === "horizontal"
      ? "flex items-center gap-1"
      : "flex flex-col gap-1";

  return (
    <ul className={containerClass}>
      {siteConfig.navItems.map((item) => {
        const active = isActive(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`block rounded-md px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground ${
                active
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
      {(resumePath ?? siteConfig.resumePath) && (
        <li>
          <a
            href={resumePath ?? siteConfig.resumePath ?? "#"}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onNavigate}
            className="block rounded-md border border-border px-3 py-2 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            Resume
          </a>
        </li>
      )}
    </ul>
  );
}
