import { asc, desc, eq } from "drizzle-orm";
import type { PgTable } from "drizzle-orm/pg-core";
import { getDb } from "@/db";
import {
  aiTools,
  devTools,
  experienceItems,
  learningJourney,
  mediaAssets,
  methodologyItems,
  nowItems,
  projects,
  sectionSettings,
  siteProfile,
  skills,
  technicalDomains,
  technicalKnowledge,
} from "@/db/schema";
import { isDatabaseConfigured } from "@/lib/env";

export const DEFAULT_SECTIONS = [
  { sectionKey: "projects", label: "Selected Projects", isVisible: true, displayOrder: 1 },
  { sectionKey: "skills", label: "Technical Skills", isVisible: true, displayOrder: 2 },
  { sectionKey: "ai_tools", label: "AI Tools & Workflow", isVisible: true, displayOrder: 3 },
  { sectionKey: "knowledge", label: "Technical Knowledge", isVisible: true, displayOrder: 4 },
  { sectionKey: "domains", label: "Technical Domains", isVisible: true, displayOrder: 5 },
  { sectionKey: "dev_tools", label: "Developer Tools & Platforms", isVisible: true, displayOrder: 6 },
  { sectionKey: "methodology", label: "Development Methodology", isVisible: true, displayOrder: 7 },
  { sectionKey: "learning_journey", label: "Learning Journey", isVisible: true, displayOrder: 8 },
  { sectionKey: "experience", label: "Experience & Education", isVisible: true, displayOrder: 9 },
  { sectionKey: "now", label: "Current Focus (Now)", isVisible: true, displayOrder: 10 },
  { sectionKey: "contact", label: "Contact", isVisible: true, displayOrder: 11 },
];

export interface DashboardSummary {
  configured: boolean;
  counts: {
    label: string;
    href: string;
    published: number;
    draft: number;
  }[];
  recentItems: {
    type: string;
    title: string;
    status: string;
    updatedAt: string;
    href: string;
  }[];
}

function countByStatus(rows: { status: "draft" | "published" }[]) {
  let published = 0;
  let draft = 0;
  for (const row of rows) {
    if (row.status === "published") published += 1;
    else draft += 1;
  }
  return { published, draft };
}

export async function getDashboardOverview(): Promise<DashboardSummary> {
  if (!isDatabaseConfigured()) {
    return {
      configured: false,
      counts: [],
      recentItems: [],
    };
  }

  const db = getDb();
  const [
    projectRows,
    skillRows,
    aiRows,
    knowledgeRows,
    domainRows,
    devToolRows,
    methodRows,
    learningRows,
    expRows,
    nowRows,
  ] = await Promise.all([
    db.select().from(projects).orderBy(desc(projects.updatedAt)),
    db.select().from(skills).orderBy(desc(skills.updatedAt)),
    db.select().from(aiTools).orderBy(desc(aiTools.updatedAt)),
    db.select().from(technicalKnowledge).orderBy(desc(technicalKnowledge.updatedAt)),
    db.select().from(technicalDomains).orderBy(desc(technicalDomains.updatedAt)),
    db.select().from(devTools).orderBy(desc(devTools.updatedAt)),
    db.select().from(methodologyItems).orderBy(desc(methodologyItems.updatedAt)),
    db.select().from(learningJourney).orderBy(desc(learningJourney.updatedAt)),
    db.select().from(experienceItems).orderBy(desc(experienceItems.updatedAt)),
    db.select().from(nowItems).orderBy(desc(nowItems.updatedAt)),
  ]);

  const counts = [
    { label: "Projects", href: "/admin/projects", ...countByStatus(projectRows) },
    { label: "Skills", href: "/admin/skills", ...countByStatus(skillRows) },
    { label: "AI Tools", href: "/admin/ai-tools", ...countByStatus(aiRows) },
    { label: "Technical Knowledge", href: "/admin/knowledge", ...countByStatus(knowledgeRows) },
    { label: "Technical Domains", href: "/admin/developer", ...countByStatus(domainRows) },
    { label: "Dev Tools", href: "/admin/developer", ...countByStatus(devToolRows) },
    { label: "Methodology", href: "/admin/developer", ...countByStatus(methodRows) },
    { label: "Learning Journey", href: "/admin/developer", ...countByStatus(learningRows) },
    { label: "Experience & Education", href: "/admin/experience", ...countByStatus(expRows) },
    { label: "Current Focus (Now)", href: "/admin/now", ...countByStatus(nowRows) },
  ];

  const recentItems = [
    ...projectRows.slice(0, 3).map((r) => ({
      type: "Project",
      title: r.title,
      status: r.status,
      updatedAt: r.updatedAt.toISOString(),
      href: `/admin/projects/${r.id}`,
    })),
    ...skillRows.slice(0, 2).map((r) => ({
      type: "Skill",
      title: r.name,
      status: r.status,
      updatedAt: r.updatedAt.toISOString(),
      href: "/admin/skills",
    })),
    ...expRows.slice(0, 2).map((r) => ({
      type: "Experience",
      title: r.title,
      status: r.status,
      updatedAt: r.updatedAt.toISOString(),
      href: "/admin/experience",
    })),
    ...aiRows.slice(0, 2).map((r) => ({
      type: "AI Tool",
      title: r.name,
      status: r.status,
      updatedAt: r.updatedAt.toISOString(),
      href: "/admin/ai-tools",
    })),
  ]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 8);

  return {
    configured: true,
    counts,
    recentItems,
  };
}

export async function getAdminProfileData() {
  if (!isDatabaseConfigured()) {
    return { profile: null, media: [] };
  }
  const db = getDb();
  const [profileRows, mediaRows] = await Promise.all([
    db.select().from(siteProfile).where(eq(siteProfile.id, 1)),
    db.select().from(mediaAssets).orderBy(desc(mediaAssets.createdAt)),
  ]);
  return {
    profile: profileRows[0] ?? null,
    media: mediaRows,
  };
}

export async function getAdminSectionSettings() {
  if (!isDatabaseConfigured()) {
    return DEFAULT_SECTIONS;
  }
  const db = getDb();
  const rows = await db
    .select()
    .from(sectionSettings)
    .orderBy(asc(sectionSettings.displayOrder));
  return rows.length > 0 ? rows : DEFAULT_SECTIONS;
}

export async function getAdminCollection(table: typeof skills): Promise<(typeof skills.$inferSelect)[]>;
export async function getAdminCollection(table: typeof aiTools): Promise<(typeof aiTools.$inferSelect)[]>;
export async function getAdminCollection(table: typeof technicalKnowledge): Promise<(typeof technicalKnowledge.$inferSelect)[]>;
export async function getAdminCollection(table: typeof technicalDomains): Promise<(typeof technicalDomains.$inferSelect)[]>;
export async function getAdminCollection(table: typeof devTools): Promise<(typeof devTools.$inferSelect)[]>;
export async function getAdminCollection(table: typeof methodologyItems): Promise<(typeof methodologyItems.$inferSelect)[]>;
export async function getAdminCollection(table: typeof learningJourney): Promise<(typeof learningJourney.$inferSelect)[]>;
export async function getAdminCollection(table: typeof projects): Promise<(typeof projects.$inferSelect)[]>;
export async function getAdminCollection(table: typeof experienceItems): Promise<(typeof experienceItems.$inferSelect)[]>;
export async function getAdminCollection(table: typeof nowItems): Promise<(typeof nowItems.$inferSelect)[]>;
export async function getAdminCollection(table: typeof mediaAssets): Promise<(typeof mediaAssets.$inferSelect)[]>;
export async function getAdminCollection(table: PgTable) {
  if (!isDatabaseConfigured()) {
    return [];
  }
  const db = getDb();
  if (table === mediaAssets) {
    return db.select().from(mediaAssets).orderBy(desc(mediaAssets.createdAt));
  }
  if (table === skills) {
    return db.select().from(skills).orderBy(asc(skills.displayOrder), desc(skills.createdAt));
  }
  if (table === aiTools) {
    return db.select().from(aiTools).orderBy(asc(aiTools.displayOrder), desc(aiTools.createdAt));
  }
  if (table === technicalKnowledge) {
    return db.select().from(technicalKnowledge).orderBy(asc(technicalKnowledge.displayOrder), desc(technicalKnowledge.createdAt));
  }
  if (table === technicalDomains) {
    return db.select().from(technicalDomains).orderBy(asc(technicalDomains.displayOrder), desc(technicalDomains.createdAt));
  }
  if (table === devTools) {
    return db.select().from(devTools).orderBy(asc(devTools.displayOrder), desc(devTools.createdAt));
  }
  if (table === methodologyItems) {
    return db.select().from(methodologyItems).orderBy(asc(methodologyItems.displayOrder), desc(methodologyItems.createdAt));
  }
  if (table === learningJourney) {
    return db.select().from(learningJourney).orderBy(asc(learningJourney.displayOrder), desc(learningJourney.createdAt));
  }
  if (table === projects) {
    return db.select().from(projects).orderBy(asc(projects.displayOrder), desc(projects.createdAt));
  }
  if (table === experienceItems) {
    return db.select().from(experienceItems).orderBy(asc(experienceItems.displayOrder), desc(experienceItems.createdAt));
  }
  return db.select().from(nowItems).orderBy(asc(nowItems.displayOrder), desc(nowItems.createdAt));
}

export async function getAdminProjectById(id: string) {
  if (!isDatabaseConfigured()) {
    return null;
  }
  const db = getDb();
  const rows = await db.select().from(projects).where(eq(projects.id, id));
  return rows[0] ?? null;
}

export async function getFullCmsExport() {
  const db = getDb();
  const [
    profile,
    sections,
    skillRows,
    aiRows,
    knowledgeRows,
    domainRows,
    devToolRows,
    methodRows,
    learningRows,
    projectRows,
    expRows,
    nowRows,
    mediaRows,
  ] = await Promise.all([
    db.select().from(siteProfile),
    db.select().from(sectionSettings).orderBy(asc(sectionSettings.displayOrder)),
    db.select().from(skills).orderBy(asc(skills.displayOrder)),
    db.select().from(aiTools).orderBy(asc(aiTools.displayOrder)),
    db.select().from(technicalKnowledge).orderBy(asc(technicalKnowledge.displayOrder)),
    db.select().from(technicalDomains).orderBy(asc(technicalDomains.displayOrder)),
    db.select().from(devTools).orderBy(asc(devTools.displayOrder)),
    db.select().from(methodologyItems).orderBy(asc(methodologyItems.displayOrder)),
    db.select().from(learningJourney).orderBy(asc(learningJourney.displayOrder)),
    db.select().from(projects).orderBy(asc(projects.displayOrder)),
    db.select().from(experienceItems).orderBy(asc(experienceItems.displayOrder)),
    db.select().from(nowItems).orderBy(asc(nowItems.displayOrder)),
    db.select().from(mediaAssets).orderBy(desc(mediaAssets.createdAt)),
  ]);

  return {
    exportedAt: new Date().toISOString(),
    profile: profile[0] ?? null,
    sectionSettings: sections,
    skills: skillRows,
    aiTools: aiRows,
    technicalKnowledge: knowledgeRows,
    technicalDomains: domainRows,
    devTools: devToolRows,
    methodologyItems: methodRows,
    learningJourney: learningRows,
    projects: projectRows,
    experienceItems: expRows,
    nowItems: nowRows,
    mediaAssets: mediaRows,
  };
}
