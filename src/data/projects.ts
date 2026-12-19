import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    slug: "qa-fixture-alpha",
    title: "QA Fixture Alpha",
    shortDescription: "Temporary test project for Checkpoint 5 QA.",
    category: "Web App",
    technologies: ["Next.js", "TypeScript"],
    status: "completed",
    featured: true,
    githubUrl: "https://github.com/example/alpha",
    liveUrl: "https://example.com/alpha",
    problemStatement: "Temporary problem statement.",
    objective: "Temporary objective.",
    proposedSolution: "Temporary proposed solution.",
    keyFeatures: ["Feature one", "Feature two"],
    architectureOverview: "Temporary architecture overview.",
    implementationDetails: ["Implementation detail one"],
    challenges: [
      {
        challenge: "Temporary challenge",
        solution: "Temporary solution",
      },
    ],
    outcome: "Temporary outcome.",
    relatedSlugs: ["qa-fixture-beta"],
  },
  {
    slug: "qa-fixture-beta",
    title: "QA Fixture Beta",
    shortDescription: "Second temporary test project for filter QA.",
    category: "CLI Tool",
    technologies: ["Rust", "TypeScript"],
    status: "in-progress",
  },
];
