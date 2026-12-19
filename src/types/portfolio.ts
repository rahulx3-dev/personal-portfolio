export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export type SocialPlatform =
  | "github"
  | "linkedin"
  | "email"
  | "x"
  | "website"
  | "other";

export interface SocialLink {
  label: string;
  href: string;
  platform: SocialPlatform;
}

export interface SiteConfig {
  name: string;
  title: string;
  tagline: string;
  intro: string;
  email: string;
  location?: string;
  resumePath: string | null;
  navItems: NavItem[];
  socialLinks: SocialLink[];
}

export type ProjectStatus =
  | "completed"
  | "in-progress"
  | "planned"
  | "archived";

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  category: string;
  technologies: string[];
  status: ProjectStatus;
  featured?: boolean;
  image?: ProjectImage;
  githubUrl?: string;
  liveUrl?: string;
  problemStatement?: string;
  objective?: string;
  proposedSolution?: string;
  keyFeatures?: string[];
  architectureOverview?: string;
  implementationDetails?: string[];
  challenges?: ProjectChallenge[];
  outcome?: string;
  screenshots?: ProjectImage[];
  relatedSlugs?: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export type ExperienceCategory =
  | "education"
  | "work"
  | "internship"
  | "hackathon"
  | "certification"
  | "achievement"
  | "activity";

export interface ExperienceItem {
  id: string;
  category: ExperienceCategory;
  title: string;
  organization: string;
  period: string;
  location?: string;
  description?: string;
  highlights?: string[];
  url?: string;
}

export interface AboutContent {
  introduction: string;
  educationSummary?: string;
  professionalInterests: string[];
  technicalInterests: string[];
  problemSolvingApproach: string;
  exploringNext: string[];
}

export interface NowContent {
  lastUpdated?: string;
  learning: string[];
  exploringTechnologies: string[];
  activeProjects: string[];
  interests: string[];
  goals: string[];
}
