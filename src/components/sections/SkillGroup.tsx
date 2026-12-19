import type { SkillGroup as SkillGroupType } from "@/types/portfolio";

interface SkillGroupProps {
  group: SkillGroupType;
}

export function SkillGroup({ group }: SkillGroupProps) {
  return (
    <div className="border border-border bg-surface p-5">
      <h3 className="text-xs font-medium uppercase tracking-[0.12em] text-foreground">
        {group.category}
      </h3>
      {group.items.length > 0 && (
        <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {group.items.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 border border-border bg-background px-3 py-2 text-xs font-medium uppercase tracking-[0.08em] text-foreground"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-5 w-5 shrink-0 items-center justify-center border border-border bg-surface font-mono text-[10px] text-muted-foreground"
              >
                {item.slice(0, 2).toUpperCase()}
              </span>
              <span className="truncate">{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
