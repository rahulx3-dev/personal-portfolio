import {
  boolean,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const publishStatusEnum = pgEnum("publish_status", [
  "draft",
  "published",
]);

export interface SocialLinkRecord {
  label: string;
  href: string;
  platform: "github" | "linkedin" | "email" | "x" | "website" | "other";
}

export interface ProjectChallengeRecord {
  challenge: string;
  solution: string;
}

export const mediaAssets = pgTable("media_assets", {
  id: uuid("id").defaultRandom().primaryKey(),
  url: text("url").notNull(),
  pathname: text("pathname").notNull(),
  filename: text("filename").notNull(),
  mimeType: text("mime_type").notNull(),
  sizeBytes: integer("size_bytes").notNull(),
  altText: text("alt_text").notNull().default(""),
  kind: text("kind").notNull().default("other"), // profile | project | resume | icon | other
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const siteProfile = pgTable("site_profile", {
  id: integer("id").primaryKey().default(1),
  name: text("name").notNull().default(""),
  title: text("title").notNull().default(""),
  tagline: text("tagline").notNull().default(""),
  shortIntro: text("short_intro").notNull().default(""),
  extendedBio: text("extended_bio").notNull().default(""),
  location: text("location").notNull().default(""),
  email: text("email").notNull().default(""),
  contactIntro: text("contact_intro").notNull().default(""),
  profileMediaId: uuid("profile_media_id").references(() => mediaAssets.id, {
    onDelete: "set null",
  }),
  resumeMediaId: uuid("resume_media_id").references(() => mediaAssets.id, {
    onDelete: "set null",
  }),
  professionalInterests: jsonb("professional_interests")
    .$type<string[]>()
    .notNull()
    .default([]),
  websiteInfo: jsonb("website_info")
    .$type<Record<string, string>>()
    .notNull()
    .default({}),
  socialLinks: jsonb("social_links")
    .$type<SocialLinkRecord[]>()
    .notNull()
    .default([]),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const sectionSettings = pgTable("section_settings", {
  sectionKey: text("section_key").primaryKey(),
  label: text("label").notNull(),
  isVisible: boolean("is_visible").notNull().default(true),
  displayOrder: integer("display_order").notNull().default(0),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const skills = pgTable("skills", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull().default(""),
  experienceNote: text("experience_note").notNull().default(""),
  iconUrl: text("icon_url").notNull().default(""),
  displayOrder: integer("display_order").notNull().default(0),
  status: publishStatusEnum("status").notNull().default("draft"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const aiTools = pgTable("ai_tools", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull().default(""),
  useCase: text("use_case").notNull().default(""),
  logoUrl: text("logo_url").notNull().default(""),
  linkUrl: text("link_url").notNull().default(""),
  displayOrder: integer("display_order").notNull().default(0),
  status: publishStatusEnum("status").notNull().default("draft"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const technicalKnowledge = pgTable("technical_knowledge", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull().default(""),
  relatedProjectIds: jsonb("related_project_ids")
    .$type<string[]>()
    .notNull()
    .default([]),
  displayOrder: integer("display_order").notNull().default(0),
  status: publishStatusEnum("status").notNull().default("draft"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const technicalDomains = pgTable("technical_domains", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull().default(""),
  displayOrder: integer("display_order").notNull().default(0),
  status: publishStatusEnum("status").notNull().default("draft"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const devTools = pgTable("dev_tools", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull().default(""),
  linkUrl: text("link_url").notNull().default(""),
  displayOrder: integer("display_order").notNull().default(0),
  status: publishStatusEnum("status").notNull().default("draft"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const methodologyItems = pgTable("methodology_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull().default(""),
  displayOrder: integer("display_order").notNull().default(0),
  status: publishStatusEnum("status").notNull().default("draft"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const learningJourney = pgTable("learning_journey", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  stage: text("stage").notNull(), // currently_learning | recently_explored | completed | future_goal
  description: text("description").notNull().default(""),
  technologies: jsonb("technologies").$type<string[]>().notNull().default([]),
  resourceUrl: text("resource_url").notNull().default(""),
  displayOrder: integer("display_order").notNull().default(0),
  status: publishStatusEnum("status").notNull().default("draft"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const projects = pgTable("projects", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  shortDescription: text("short_description").notNull(),
  detailedOverview: text("detailed_overview").notNull().default(""),
  problemStatement: text("problem_statement").notNull().default(""),
  solution: text("solution").notNull().default(""),
  technologies: jsonb("technologies").$type<string[]>().notNull().default([]),
  languages: jsonb("languages").$type<string[]>().notNull().default([]),
  aiToolsUsed: jsonb("ai_tools_used").$type<string[]>().notNull().default([]),
  features: jsonb("features").$type<string[]>().notNull().default([]),
  architectureDetails: text("architecture_details").notNull().default(""),
  challenges: jsonb("challenges")
    .$type<ProjectChallengeRecord[]>()
    .notNull()
    .default([]),
  category: text("category").notNull().default("General"),
  featured: boolean("featured").notNull().default(false),
  displayOrder: integer("display_order").notNull().default(0),
  status: publishStatusEnum("status").notNull().default("draft"),
  githubUrl: text("github_url").notNull().default(""),
  liveUrl: text("live_url").notNull().default(""),
  coverMediaId: uuid("cover_media_id").references(() => mediaAssets.id, {
    onDelete: "set null",
  }),
  galleryMediaIds: jsonb("gallery_media_ids")
    .$type<string[]>()
    .notNull()
    .default([]),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const experienceItems = pgTable("experience_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  category: text("category").notNull(),
  title: text("title").notNull(),
  organization: text("organization").notNull(),
  period: text("period").notNull(),
  location: text("location").notNull().default(""),
  description: text("description").notNull().default(""),
  highlights: jsonb("highlights").$type<string[]>().notNull().default([]),
  supportingUrl: text("supporting_url").notNull().default(""),
  attachmentMediaId: uuid("attachment_media_id").references(
    () => mediaAssets.id,
    { onDelete: "set null" }
  ),
  displayOrder: integer("display_order").notNull().default(0),
  status: publishStatusEnum("status").notNull().default("draft"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const nowItems = pgTable("now_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  groupKey: text("group_key").notNull(), // learning | building | exploring | goals | interests
  content: text("content").notNull(),
  displayOrder: integer("display_order").notNull().default(0),
  status: publishStatusEnum("status").notNull().default("draft"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});
