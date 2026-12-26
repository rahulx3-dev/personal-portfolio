"use server";

import { asc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getDb } from "@/db";
import {
  aiTools,
  devTools,
  experienceItems,
  learningJourney,
  methodologyItems,
  nowItems,
  projects,
  sectionSettings,
  siteProfile,
  skills,
  technicalDomains,
  technicalKnowledge,
} from "@/db/schema";
import { guardAdminAction } from "@/lib/admin-guard";
import { revalidatePortfolioContent } from "@/lib/cache";
import {
  aiToolSchema,
  devToolSchema,
  experienceSchema,
  learningJourneySchema,
  methodologySchema,
  nowItemSchema,
  projectSchema,
  sectionSettingSchema,
  siteProfileSchema,
  skillSchema,
  technicalDomainSchema,
  technicalKnowledgeSchema,
} from "@/lib/cms-validation";

export type ResourceKey =
  | "skills"
  | "aiTools"
  | "technicalKnowledge"
  | "technicalDomains"
  | "devTools"
  | "methodologyItems"
  | "learningJourney"
  | "projects"
  | "experienceItems"
  | "nowItems";

const TABLE_MAP = {
  skills,
  aiTools,
  technicalKnowledge,
  technicalDomains,
  devTools,
  methodologyItems,
  learningJourney,
  projects,
  experienceItems,
  nowItems,
} as const;

function revalidateAll(extra: string[] = []) {
  revalidatePortfolioContent([
    "/admin",
    "/admin/profile",
    "/admin/skills",
    "/admin/ai-tools",
    "/admin/knowledge",
    "/admin/developer",
    "/admin/projects",
    "/admin/experience",
    "/admin/now",
    "/admin/sections",
    ...extra,
  ]);
}

export async function saveProfileAction(input: unknown) {
  await guardAdminAction();
  const parsed = siteProfileSchema.parse(input);
  const db = getDb();

  await db
    .insert(siteProfile)
    .values({
      id: 1,
      ...parsed,
      profileMediaId: parsed.profileMediaId ?? null,
      resumeMediaId: parsed.resumeMediaId ?? null,
      updatedAt: new Date(),
    })
    .onConflictDoUpdate({
      target: siteProfile.id,
      set: {
        ...parsed,
        profileMediaId: parsed.profileMediaId ?? null,
        resumeMediaId: parsed.resumeMediaId ?? null,
        updatedAt: new Date(),
      },
    });

  revalidateAll();
  return { ok: true };
}

export async function saveSectionSettingsAction(input: unknown) {
  await guardAdminAction();
  const parsedList = sectionSettingSchema.array().parse(input);
  const db = getDb();

  for (const item of parsedList) {
    await db
      .insert(sectionSettings)
      .values({
        ...item,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: sectionSettings.sectionKey,
        set: {
          label: item.label,
          isVisible: item.isVisible,
          displayOrder: item.displayOrder,
          updatedAt: new Date(),
        },
      });
  }

  revalidateAll();
  return { ok: true };
}

export async function upsertSkillAction(id: string | null, input: unknown) {
  await guardAdminAction();
  const parsed = skillSchema.parse(input);
  const db = getDb();

  if (id) {
    await db
      .update(skills)
      .set({ ...parsed, updatedAt: new Date() })
      .where(eq(skills.id, id));
  } else {
    await db.insert(skills).values(parsed);
  }
  revalidateAll();
  return { ok: true };
}

export async function upsertAiToolAction(id: string | null, input: unknown) {
  await guardAdminAction();
  const parsed = aiToolSchema.parse(input);
  const db = getDb();

  if (id) {
    await db
      .update(aiTools)
      .set({ ...parsed, updatedAt: new Date() })
      .where(eq(aiTools.id, id));
  } else {
    await db.insert(aiTools).values(parsed);
  }
  revalidateAll();
  return { ok: true };
}

export async function upsertKnowledgeAction(id: string | null, input: unknown) {
  await guardAdminAction();
  const parsed = technicalKnowledgeSchema.parse(input);
  const db = getDb();

  if (id) {
    await db
      .update(technicalKnowledge)
      .set({ ...parsed, updatedAt: new Date() })
      .where(eq(technicalKnowledge.id, id));
  } else {
    await db.insert(technicalKnowledge).values(parsed);
  }
  revalidateAll();
  return { ok: true };
}

export async function upsertDomainAction(id: string | null, input: unknown) {
  await guardAdminAction();
  const parsed = technicalDomainSchema.parse(input);
  const db = getDb();

  if (id) {
    await db
      .update(technicalDomains)
      .set({ ...parsed, updatedAt: new Date() })
      .where(eq(technicalDomains.id, id));
  } else {
    await db.insert(technicalDomains).values(parsed);
  }
  revalidateAll();
  return { ok: true };
}

export async function upsertDevToolAction(id: string | null, input: unknown) {
  await guardAdminAction();
  const parsed = devToolSchema.parse(input);
  const db = getDb();

  if (id) {
    await db
      .update(devTools)
      .set({ ...parsed, updatedAt: new Date() })
      .where(eq(devTools.id, id));
  } else {
    await db.insert(devTools).values(parsed);
  }
  revalidateAll();
  return { ok: true };
}

export async function upsertMethodologyAction(
  id: string | null,
  input: unknown
) {
  await guardAdminAction();
  const parsed = methodologySchema.parse(input);
  const db = getDb();

  if (id) {
    await db
      .update(methodologyItems)
      .set({ ...parsed, updatedAt: new Date() })
      .where(eq(methodologyItems.id, id));
  } else {
    await db.insert(methodologyItems).values(parsed);
  }
  revalidateAll();
  return { ok: true };
}

export async function upsertLearningAction(id: string | null, input: unknown) {
  await guardAdminAction();
  const parsed = learningJourneySchema.parse(input);
  const db = getDb();

  if (id) {
    await db
      .update(learningJourney)
      .set({ ...parsed, updatedAt: new Date() })
      .where(eq(learningJourney.id, id));
  } else {
    await db.insert(learningJourney).values(parsed);
  }
  revalidateAll();
  return { ok: true };
}

export async function upsertProjectAction(id: string | null, input: unknown) {
  await guardAdminAction();
  const parsed = projectSchema.parse(input);
  const db = getDb();

  if (id) {
    await db
      .update(projects)
      .set({
        ...parsed,
        coverMediaId: parsed.coverMediaId ?? null,
        updatedAt: new Date(),
      })
      .where(eq(projects.id, id));
    revalidatePath(`/admin/projects/${id}`);
  } else {
    await db.insert(projects).values({
      ...parsed,
      coverMediaId: parsed.coverMediaId ?? null,
    });
  }
  revalidateAll([`/projects/${parsed.slug}`]);
  return { ok: true };
}

export async function upsertExperienceAction(
  id: string | null,
  input: unknown
) {
  await guardAdminAction();
  const parsed = experienceSchema.parse(input);
  const db = getDb();

  if (id) {
    await db
      .update(experienceItems)
      .set({
        ...parsed,
        attachmentMediaId: parsed.attachmentMediaId ?? null,
        updatedAt: new Date(),
      })
      .where(eq(experienceItems.id, id));
  } else {
    await db.insert(experienceItems).values({
      ...parsed,
      attachmentMediaId: parsed.attachmentMediaId ?? null,
    });
  }
  revalidateAll();
  return { ok: true };
}

export async function upsertNowItemAction(id: string | null, input: unknown) {
  await guardAdminAction();
  const parsed = nowItemSchema.parse(input);
  const db = getDb();

  if (id) {
    await db
      .update(nowItems)
      .set({ ...parsed, updatedAt: new Date() })
      .where(eq(nowItems.id, id));
  } else {
    await db.insert(nowItems).values(parsed);
  }
  revalidateAll();
  return { ok: true };
}

export async function deleteCollectionItemAction(
  resource: ResourceKey,
  id: string
) {
  await guardAdminAction();
  const db = getDb();
  const table = TABLE_MAP[resource];
  await db.delete(table).where(eq(table.id, id));
  revalidateAll();
  return { ok: true };
}

export async function togglePublishAction(
  resource: ResourceKey,
  id: string,
  nextStatus: "draft" | "published"
) {
  await guardAdminAction();
  const db = getDb();
  const table = TABLE_MAP[resource];
  await db
    .update(table)
    .set({ status: nextStatus, updatedAt: new Date() })
    .where(eq(table.id, id));
  revalidateAll();
  return { ok: true };
}

export async function reorderCollectionItemAction(
  resource: ResourceKey,
  id: string,
  direction: "up" | "down"
) {
  await guardAdminAction();
  const db = getDb();
  const table = TABLE_MAP[resource];
  const rows = await db
    .select({ id: table.id, displayOrder: table.displayOrder })
    .from(table)
    .orderBy(asc(table.displayOrder), asc(table.createdAt));

  const index = rows.findIndex((r) => r.id === id);
  if (index === -1) return { ok: false };

  const targetIndex = direction === "up" ? index - 1 : index + 1;
  if (targetIndex < 0 || targetIndex >= rows.length) {
    return { ok: true };
  }

  const reordered = [...rows];
  const [moved] = reordered.splice(index, 1);
  reordered.splice(targetIndex, 0, moved);

  for (let i = 0; i < reordered.length; i += 1) {
    await db
      .update(table)
      .set({ displayOrder: i, updatedAt: new Date() })
      .where(eq(table.id, reordered[i].id));
  }

  revalidateAll();
  return { ok: true };
}
