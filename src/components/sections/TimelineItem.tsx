import type { ExperienceCategory, ExperienceItem } from "@/types/portfolio";

const CATEGORY_LABELS: Record<ExperienceCategory, string> = {
  education: "Education",
  work: "Work",
  internship: "Internship",
  hackathon: "Hackathon",
  certification: "Certification",
  achievement: "Achievement",
  activity: "Activity",
};

interface TimelineItemProps {
  item: ExperienceItem;
  showCategory?: boolean;
}

export function TimelineItem({ item, showCategory = true }: TimelineItemProps) {
  return (
    <article className="border border-border bg-surface p-5">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <h3 className="text-sm font-medium uppercase tracking-[0.08em] text-foreground">
            {item.title}
          </h3>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {item.organization}
            {item.location ? ` — ${item.location}` : ""}
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          {showCategory && (
            <span className="border border-border bg-background px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em] text-foreground">
              {CATEGORY_LABELS[item.category]}
            </span>
          )}
          <span className="font-mono">{item.period}</span>
        </div>
      </div>

      {item.description && (
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          {item.description}
        </p>
      )}

      {item.highlights && item.highlights.length > 0 && (
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {item.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      )}

      {item.url && (
        <div className="mt-3">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium uppercase tracking-[0.1em] text-foreground underline underline-offset-4 hover:text-display-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            View credential or reference
          </a>
        </div>
      )}
    </article>
  );
}
