import Link from "next/link";

interface SectionHeadingProps {
  title: string;
  description?: string;
  action?: {
    label: string;
    href: string;
  };
  className?: string;
}

export function SectionHeading({
  title,
  description,
  action,
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-col gap-2 border-b border-border pb-3 sm:flex-row sm:items-end sm:justify-between ${className}`.trim()}
    >
      <div className="space-y-1">
        <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-foreground">
          {title}
        </h2>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {action && (
        <Link
          href={action.href}
          className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}
