import { z } from "zod";

export const publishStatusSchema = z.enum(["draft", "published"]);

export const socialLinkSchema = z.object({
  label: z.string().trim().min(1, "Label is required").max(50),
  href: z.string().trim().min(1, "URL is required").max(300),
  platform: z.enum([
    "github",
    "linkedin",
    "email",
    "x",
    "website",
    "other",
  ]),
});

export const siteProfileSchema = z.object({
  name: z.string().trim().max(120).default(""),
  title: z.string().trim().max(120).default(""),
  tagline: z.string().trim().max(240).default(""),
  shortIntro: z.string().trim().max(600).default(""),
  extendedBio: z.string().trim().max(4000).default(""),
  location: z.string().trim().max(120).default(""),
  email: z
    .string()
    .trim()
    .max(200)
    .refine((val) => val === "" || z.string().email().safeParse(val).success, {
      message: "Please enter a valid email address.",
    })
    .default(""),
  contactIntro: z.string().trim().max(600).default(""),
  profileMediaId: z.string().uuid().nullable().optional(),
  resumeMediaId: z.string().uuid().nullable().optional(),
  professionalInterests: z.array(z.string().trim().min(1)).default([]),
  websiteInfo: z.record(z.string(), z.string()).default({}),
  socialLinks: z.array(socialLinkSchema).default([]),
});

export const skillSchema = z.object({
  name: z.string().trim().min(1, "Skill name is required").max(80),
  category: z.string().trim().min(1, "Category is required").max(80),
  description: z.string().trim().max(500).default(""),
  experienceNote: z.string().trim().max(300).default(""),
  iconUrl: z.string().trim().max(400).default(""),
  displayOrder: z.number().int().min(0).default(0),
  status: publishStatusSchema.default("draft"),
});

export const aiToolSchema = z.object({
  name: z.string().trim().min(1, "Tool name is required").max(100),
  category: z.string().trim().min(1, "Category is required").max(80),
  description: z.string().trim().max(600).default(""),
  useCase: z.string().trim().max(800).default(""),
  logoUrl: z.string().trim().max(400).default(""),
  linkUrl: z.string().trim().max(400).default(""),
  displayOrder: z.number().int().min(0).default(0),
  status: publishStatusSchema.default("draft"),
});

export const technicalKnowledgeSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(120),
  category: z.string().trim().min(1, "Category is required").max(80),
  description: z.string().trim().max(1000).default(""),
  relatedProjectIds: z.array(z.string().trim().min(1)).default([]),
  displayOrder: z.number().int().min(0).default(0),
  status: publishStatusSchema.default("draft"),
});

export const technicalDomainSchema = z.object({
  name: z.string().trim().min(1, "Domain name is required").max(100),
  category: z.string().trim().min(1, "Category is required").max(80),
  description: z.string().trim().max(800).default(""),
  displayOrder: z.number().int().min(0).default(0),
  status: publishStatusSchema.default("draft"),
});

export const devToolSchema = z.object({
  name: z.string().trim().min(1, "Tool name is required").max(100),
  category: z.string().trim().min(1, "Category is required").max(80),
  description: z.string().trim().max(600).default(""),
  linkUrl: z.string().trim().max(400).default(""),
  displayOrder: z.number().int().min(0).default(0),
  status: publishStatusSchema.default("draft"),
});

export const methodologySchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(120),
  category: z.string().trim().min(1, "Category is required").max(80),
  description: z.string().trim().max(1000).default(""),
  displayOrder: z.number().int().min(0).default(0),
  status: publishStatusSchema.default("draft"),
});

export const learningJourneySchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(140),
  stage: z.enum([
    "currently_learning",
    "recently_explored",
    "completed",
    "future_goal",
  ]),
  description: z.string().trim().max(1000).default(""),
  technologies: z.array(z.string().trim().min(1)).default([]),
  resourceUrl: z.string().trim().max(400).default(""),
  displayOrder: z.number().int().min(0).default(0),
  status: publishStatusSchema.default("draft"),
});

export const projectChallengeSchema = z.object({
  challenge: z.string().trim().min(1, "Challenge is required"),
  solution: z.string().trim().min(1, "Solution is required"),
});

export const projectSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1, "Slug is required")
    .max(120)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Slug must use lowercase letters, numbers, and hyphens only."
    ),
  title: z.string().trim().min(1, "Project name is required").max(140),
  shortDescription: z
    .string()
    .trim()
    .min(1, "Short description is required")
    .max(400),
  detailedOverview: z.string().trim().max(5000).default(""),
  problemStatement: z.string().trim().max(3000).default(""),
  solution: z.string().trim().max(3000).default(""),
  technologies: z.array(z.string().trim().min(1)).default([]),
  languages: z.array(z.string().trim().min(1)).default([]),
  aiToolsUsed: z.array(z.string().trim().min(1)).default([]),
  features: z.array(z.string().trim().min(1)).default([]),
  architectureDetails: z.string().trim().max(4000).default(""),
  challenges: z.array(projectChallengeSchema).default([]),
  category: z.string().trim().min(1, "Category is required").max(80),
  featured: z.boolean().default(false),
  displayOrder: z.number().int().min(0).default(0),
  status: publishStatusSchema.default("draft"),
  githubUrl: z.string().trim().max(400).default(""),
  liveUrl: z.string().trim().max(400).default(""),
  coverMediaId: z.string().uuid().nullable().optional(),
  galleryMediaIds: z.array(z.string().uuid()).default([]),
});

export const experienceSchema = z.object({
  category: z.enum([
    "education",
    "internship",
    "employment",
    "technical_experience",
    "hackathon",
    "achievement",
    "certification",
    "award",
    "open_source",
  ]),
  title: z.string().trim().min(1, "Title is required").max(140),
  organization: z.string().trim().min(1, "Organization is required").max(140),
  period: z.string().trim().min(1, "Dates/period is required").max(80),
  location: z.string().trim().max(120).default(""),
  description: z.string().trim().max(2000).default(""),
  highlights: z.array(z.string().trim().min(1)).default([]),
  supportingUrl: z.string().trim().max(400).default(""),
  attachmentMediaId: z.string().uuid().nullable().optional(),
  displayOrder: z.number().int().min(0).default(0),
  status: publishStatusSchema.default("draft"),
});

export const nowItemSchema = z.object({
  groupKey: z.enum([
    "learning",
    "building",
    "exploring",
    "goals",
    "interests",
  ]),
  content: z.string().trim().min(1, "Content is required").max(500),
  displayOrder: z.number().int().min(0).default(0),
  status: publishStatusSchema.default("draft"),
});

export const sectionSettingSchema = z.object({
  sectionKey: z.string().trim().min(1).max(60),
  label: z.string().trim().min(1).max(80),
  isVisible: z.boolean(),
  displayOrder: z.number().int().min(0),
});

export function splitCommaList(value: string): string[] {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function splitLineList(value: string): string[] {
  return value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}
