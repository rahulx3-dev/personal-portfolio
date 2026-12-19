import Link from "next/link";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: {
    label: string;
    href: string;
  };
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="border border-border bg-surface p-6">
      <h3 className="text-sm font-medium uppercase tracking-[0.08em] text-foreground">
        {title}
      </h3>
      <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
        {description}
      </p>
      {action && (
        <div className="mt-4">
          <Link
            href={action.href}
            className="inline-flex h-9 items-center justify-center rounded-full border border-border bg-background px-4 text-[11px] font-medium uppercase tracking-[0.12em] text-foreground hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            {action.label}
          </Link>
        </div>
      )}
    </div>
  );
}
