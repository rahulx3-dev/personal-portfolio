import { and, asc, desc, eq, inArray } from "drizzle-orm";
import { cacheTag } from "next/cache";
import { getDb } from "@/db";
import {
  aiTools,
  experienceItems,
  mediaAssets,
  nowItems,
  projects,
  sectionSettings,
  siteProfile,
  skills,
  technicalKnowledge,
} from "@/db/schema";
import { DEFAULT_SECTIONS } from "@/lib/admin-data";
import { PORTFOLIO_CACHE_TAG } from "@/lib/cache";
import { isDatabaseConfigured } from "@/lib/env";
import { siteConfig as fallbackSiteConfig } from "@/data/site";
import type {
  ExperienceCategory,
  ExperienceItem,
  Project,
  ProjectImage,
  SiteConfig,
  SkillGroup,
} from "@/types/portfolio";

export interface PublicAiTool {
  id: string;
  name: string;
  category: string;
  description: string;
  useCase: string;
  logoUrl: string;
  linkUrl: string;
}

export interface PublicKnowledgeItem {
  id: string;
  title: string;
  category: string;
  description: string;
}

export interface PublicProjectDetail extends Project {
  detailedOverview?: string;
  languages?: string[];
  aiToolsUsed?: string[];
}

export interface PublicProfileBundle {
  site: SiteConfig;
  extendedBio: string;
  contactIntro: string;
  professionalInterests: string[];
  profilePhoto: ProjectImage | null;
  websiteTitle: string;
  websiteDescription: string;
}

const DEFAULT_PROFILE_BUNDLE: PublicProfileBundle = {
  site: fallbackSiteConfig,
  extendedBio: "",
  contactIntro: "",
  professionalInterests: [],
  profilePhoto: null,
  websiteTitle: "",
  websiteDescription: "",
};

const VALID_EXPERIENCE_CATEGORIES = new Set<string>([
  "education",
  "work",
  "internship",
  "hackathon",
  "certification",
  "achievement",
  "activity",
]);

function mapExperienceCategory(raw: string): ExperienceCategory {
  if (raw === "employment") return "work";
  if (raw === "award") return "achievement";
  if (raw === "technical_experience" || raw === "open_source") {
    return "activity";
  }
  return VALID_EXPERIENCE_CATEGORIES.has(raw)
    ? (raw as ExperienceCategory)
    : "activity";
}

export async function getPublicSectionVisibility(): Promise<
  Record<string, boolean>
> {
  "use cache";
  cacheTag(PORTFOLIO_CACHE_TAG);

  const map: Record<string, boolean> = {};
  for (const s of DEFAULT_SECTIONS) {
    map[s.sectionKey] = s.isVisible;
  }

  if (!isDatabaseConfigured()) {
    return map;
  }

  try {
    const db = getDb();
    const rows = await db
      .select({
        sectionKey: sectionSettings.sectionKey,
        isVisible: sectionSettings.isVisible,
      })
      .from(sectionSettings);

    for (const row of rows) {
      map[row.sectionKey] = row.isVisible;
    }
  } catch {
    // Fall back to default visibility without exposing DB errors
  }

  return map;
}

export async function getPublicProfile(): Promise<PublicProfileBundle> {
  "use cache";
  cacheTag(PORTFOLIO_CACHE_TAG);

  if (!isDatabaseConfigured()) {
    return DEFAULT_PROFILE_BUNDLE;
  }

  try {
    const db = getDb();
    const rows = await db
      .select({
        name: siteProfile.name,
        title: siteProfile.title,
        tagline: siteProfile.tagline,
        shortIntro: siteProfile.shortIntro,
        extendedBio: siteProfile.extendedBio,
        location: siteProfile.location,
        email: siteProfile.email,
        contactIntro: siteProfile.contactIntro,
        profileMediaId: siteProfile.profileMediaId,
        resumeMediaId: siteProfile.resumeMediaId,
        professionalInterests: siteProfile.professionalInterests,
        websiteInfo: siteProfile.websiteInfo,
        socialLinks: siteProfile.socialLinks,
      })
      .from(siteProfile)
      .where(eq(siteProfile.id, 1));

    const row = rows[0];
    if (!row) {
      return DEFAULT_PROFILE_BUNDLE;
    }

    const mediaIds = [row.profileMediaId, row.resumeMediaId].filter(
      (id): id is string => Boolean(id)
    );
    const mediaMap = new Map<string, { url: string; altText: string }>();

    if (mediaIds.length > 0) {
      const assets = await db
        .select({
          id: mediaAssets.id,
          url: mediaAssets.url,
          altText: mediaAssets.altText,
        })
        .from(mediaAssets)
        .where(inArray(mediaAssets.id, mediaIds));

      for (const asset of assets) {
        mediaMap.set(asset.id, { url: asset.url, altText: asset.altText });
      }
    }

    const profileMedia = row.profileMediaId
      ? mediaMap.get(row.profileMediaId)
      : undefined;
    const resumeMedia = row.resumeMediaId
      ? mediaMap.get(row.resumeMediaId)
      : undefined;

    return {
      site: {
        name: row.name,
        title: row.title,
        tagline: row.tagline,
        intro: row.shortIntro,
        email: row.email,
        location: row.location,
        resumePath: resumeMedia?.url ?? null,
        navItems: fallbackSiteConfig.navItems,
        socialLinks: row.socialLinks ?? [],
      },
      extendedBio: row.extendedBio,
      contactIntro: row.contactIntro,
      professionalInterests: row.professionalInterests ?? [],
      profilePhoto: profileMedia
        ? {
            src: profileMedia.url,
            alt: profileMedia.altText || row.name || "Profile photograph",
          }
        : null,
      websiteTitle: row.websiteInfo?.siteTitle ?? "",
      websiteDescription: row.websiteInfo?.siteDescription ?? "",
    };
  } catch {
    return DEFAULT_PROFILE_BUNDLE;
  }
}

export async function getPublicSkillGroups(): Promise<SkillGroup[]> {
  "use cache";
  cacheTag(PORTFOLIO_CACHE_TAG);

  if (!isDatabaseConfigured()) {
    return [];
  }

  try {
    const db = getDb();
    const rows = await db
      .select({
        name: skills.name,
        category: skills.category,
      })
      .from(skills)
      .where(eq(skills.status, "published"))
      .orderBy(asc(skills.displayOrder), asc(skills.createdAt));

    const grouped = new Map<string, string[]>();
    for (const row of rows) {
      const list = grouped.get(row.category) ?? [];
      list.push(row.name);
      grouped.set(row.category, list);
    }

    return Array.from(grouped.entries()).map(([category, items]) => ({
      category,
      items,
    }));
  } catch {
    return [];
  }
}

export async function getPublicAiTools(): Promise<PublicAiTool[]> {
  "use cache";
  cacheTag(PORTFOLIO_CACHE_TAG);

  if (!isDatabaseConfigured()) {
    return [];
  }

  try {
    const db = getDb();
    return await db
      .select({
        id: aiTools.id,
        name: aiTools.name,
        category: aiTools.category,
        description: aiTools.description,
        useCase: aiTools.useCase,
        logoUrl: aiTools.logoUrl,
        linkUrl: aiTools.linkUrl,
      })
      .from(aiTools)
      .where(eq(aiTools.status, "published"))
      .orderBy(asc(aiTools.displayOrder), asc(aiTools.createdAt));
  } catch {
    return [];
  }
}

export async function getPublicTechnicalKnowledge(): Promise<
  PublicKnowledgeItem[]
> {
  "use cache";
  cacheTag(PORTFOLIO_CACHE_TAG);

  if (!isDatabaseConfigured()) {
    return [];
  }

  try {
    const db = getDb();
    return await db
      .select({
        id: technicalKnowledge.id,
        title: technicalKnowledge.title,
        category: technicalKnowledge.category,
        description: technicalKnowledge.description,
      })
      .from(technicalKnowledge)
      .where(eq(technicalKnowledge.status, "published"))
      .orderBy(
        asc(technicalKnowledge.displayOrder),
        asc(technicalKnowledge.createdAt)
      );
  } catch {
    return [];
  }
}

export async function getPublicProjects(): Promise<PublicProjectDetail[]> {
  "use cache";
  cacheTag(PORTFOLIO_CACHE_TAG);

  if (!isDatabaseConfigured()) {
    return [];
  }

  try {
    const db = getDb();
    const rows = await db
      .select({
        slug: projects.slug,
        title: projects.title,
        shortDescription: projects.shortDescription,
        detailedOverview: projects.detailedOverview,
        problemStatement: projects.problemStatement,
        solution: projects.solution,
        technologies: projects.technologies,
        languages: projects.languages,
        aiToolsUsed: projects.aiToolsUsed,
        features: projects.features,
        architectureDetails: projects.architectureDetails,
        challenges: projects.challenges,
        category: projects.category,
        featured: projects.featured,
        githubUrl: projects.githubUrl,
        liveUrl: projects.liveUrl,
        coverMediaId: projects.coverMediaId,
        galleryMediaIds: projects.galleryMediaIds,
      })
      .from(projects)
      .where(eq(projects.status, "published"))
      .orderBy(asc(projects.displayOrder), desc(projects.createdAt));

    const mediaIds = Array.from(
      new Set(
        rows
          .flatMap((r) => [r.coverMediaId, ...(r.galleryMediaIds ?? [])])
          .filter((id): id is string => Boolean(id))
      )
    );

    const mediaMap = new Map<string, { url: string; altText: string }>();
    if (mediaIds.length > 0) {
      const assets = await db
        .select({
          id: mediaAssets.id,
          url: mediaAssets.url,
          altText: mediaAssets.altText,
        })
        .from(mediaAssets)
        .where(inArray(mediaAssets.id, mediaIds));

      for (const asset of assets) {
        mediaMap.set(asset.id, { url: asset.url, altText: asset.altText });
      }
    }

    return rows.map((row) => {
      const cover = row.coverMediaId
        ? mediaMap.get(row.coverMediaId)
        : undefined;
      const screenshots: ProjectImage[] = (row.galleryMediaIds ?? [])
        .map((id) => mediaMap.get(id))
        .filter((m): m is { url: string; altText: string } => Boolean(m))
        .map((m) => ({
          src: m.url,
          alt: m.altText || `${row.title} screenshot`,
        }));

      return {
        slug: row.slug,
        title: row.title,
        shortDescription: row.shortDescription,
        detailedOverview: row.detailedOverview || undefined,
        category: row.category,
        technologies: row.technologies ?? [],
        languages: row.languages ?? [],
        aiToolsUsed: row.aiToolsUsed ?? [],
        status: "completed",
        featured: row.featured,
        image: cover
          ? { src: cover.url, alt: cover.altText || row.title }
          : undefined,
        githubUrl: row.githubUrl || undefined,
        liveUrl: row.liveUrl || undefined,
        problemStatement: row.problemStatement || undefined,
        proposedSolution: row.solution || undefined,
        keyFeatures: row.features ?? [],
        architectureOverview: row.architectureDetails || undefined,
        challenges: row.challenges ?? [],
        screenshots,
      };
    });
  } catch {
    return [];
  }
}

export async function getPublicProjectBySlug(
  slug: string
): Promise<PublicProjectDetail | null> {
  "use cache";
  cacheTag(PORTFOLIO_CACHE_TAG);

  if (!isDatabaseConfigured()) {
    return null;
  }

  try {
    const db = getDb();
    const rows = await db
      .select({
        slug: projects.slug,
      })
      .from(projects)
      .where(and(eq(projects.slug, slug), eq(projects.status, "published")));

    if (!rows[0]) {
      return null;
    }

    const allPublished = await getPublicProjects();
    return allPublished.find((p) => p.slug === slug) ?? null;
  } catch {
    return null;
  }
}

export async function getPublicExperience(): Promise<ExperienceItem[]> {
  "use cache";
  cacheTag(PORTFOLIO_CACHE_TAG);

  if (!isDatabaseConfigured()) {
    return [];
  }

  try {
    const db = getDb();
    const rows = await db
      .select({
        id: experienceItems.id,
        category: experienceItems.category,
        title: experienceItems.title,
        organization: experienceItems.organization,
        period: experienceItems.period,
        location: experienceItems.location,
        description: experienceItems.description,
        highlights: experienceItems.highlights,
        supportingUrl: experienceItems.supportingUrl,
      })
      .from(experienceItems)
      .where(eq(experienceItems.status, "published"))
      .orderBy(asc(experienceItems.displayOrder), desc(experienceItems.createdAt));

    return rows.map((row) => ({
      id: row.id,
      category: mapExperienceCategory(row.category),
      title: row.title,
      organization: row.organization,
      period: row.period,
      location: row.location || undefined,
      description: row.description || undefined,
      highlights: row.highlights ?? [],
      url: row.supportingUrl || undefined,
    }));
  } catch {
    return [];
  }
}

export async function getPublicNowItems(): Promise<Record<string, string[]>> {
  "use cache";
  cacheTag(PORTFOLIO_CACHE_TAG);

  const grouped: Record<string, string[]> = {
    learning: [],
    building: [],
    exploring: [],
    goals: [],
    interests: [],
  };

  if (!isDatabaseConfigured()) {
    return grouped;
  }

  try {
    const db = getDb();
    const rows = await db
      .select({
        groupKey: nowItems.groupKey,
        content: nowItems.content,
      })
      .from(nowItems)
      .where(eq(nowItems.status, "published"))
      .orderBy(asc(nowItems.displayOrder), asc(nowItems.createdAt));

    for (const row of rows) {
      if (!grouped[row.groupKey]) {
        grouped[row.groupKey] = [];
      }
      grouped[row.groupKey].push(row.content);
    }

    return grouped;
  } catch {
    return grouped;
  }
}
