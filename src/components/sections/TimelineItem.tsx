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
    <article className="rounded-lg border border-border bg-surface p-5">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <h3 className="text-base font-semibold text-foreground">
            {item.title}
          </h3>
          <p className="text-sm text-muted-foreground">
            {item.organization}
            {item.location ? ` — ${item.location}` : ""}
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          {showCategory && (
            <span className="rounded border border-border bg-background px-2 py-0.5 font-medium text-foreground">
              {CATEGORY_LABELS[item.category]}
            </span>
          )}
          <span>{item.period}</span>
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
            className="text-sm font-medium text-foreground underline underline-offset-4 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            View credential or reference
          </a>
        </div>
      )}
    </article>
  );
}
