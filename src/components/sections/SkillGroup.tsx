import type { SkillGroup as SkillGroupType } from "@/types/portfolio";

interface SkillGroupProps {
  group: SkillGroupType;
}

export function SkillGroup({ group }: SkillGroupProps) {
  return (
    <div className="rounded-lg border border-border bg-surface p-5">
      <h3 className="text-base font-semibold text-foreground">
        {group.category}
      </h3>
      {group.items.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {group.items.map((item) => (
            <li
              key={item}
              className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
