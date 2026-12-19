import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";

export default function NotFound() {
  return (
    <PageContainer className="border-x border-border py-20">
      <div className="max-w-lg space-y-4">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
          404
        </p>
        <h1 className="font-display text-4xl uppercase tracking-tight text-display-cream">
          Page not found
        </h1>
        <p className="text-sm leading-6 text-muted-foreground sm:text-base">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-accent px-6 text-[11px] font-medium uppercase tracking-[0.12em] text-accent-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            Back to Home
          </Link>
          <Link
            href="/projects"
            className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-background px-6 text-[11px] font-medium uppercase tracking-[0.12em] text-foreground hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            View Projects
          </Link>
        </div>
      </div>
    </PageContainer>
  );
}
