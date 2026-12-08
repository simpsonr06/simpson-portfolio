export type ProjectStatus =
  | "Concept"
  | "In development"
  | "Prototype"
  | "Implemented"
  | "Tested"
  | "Deployed"
  | "Archived";

export type ProjectCategory =
  | "Cybersecurity"
  | "AI / ML"
  | "Software Engineering"
  | "Research"
  | "Experiments";

export type ProjectDomain =
  | "Cybersecurity"
  | "Biomedical AI"
  | "Clinical ML & Data Science"
  | "Full-Stack Engineering"
  | "Threat Intelligence"
  | "Data & Security Systems"
  | "Voice AI & RAG";

export interface Project {
  id: string;
  name: string;
  summary: string;
  description: string;
  domain: ProjectDomain;
  categories: ProjectCategory[];
  status: ProjectStatus;
  stack: string[];
  image?: string;
  imageAlt?: string;
  githubUrl?: string;
  liveUrl?: string;
  caseStudyUrl?: string;
  highlights: string[];
  visibilityNote?: string;
  featured: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  capabilities: string[];
  tools: string[];
}

export interface Experience {
  id: string;
  title: string;
  organization: string;
  category: "Internship" | "Technical Leadership" | "Event Organization" | "Engineering";
  period: string;
  summary: string;
  highlights: string[];
  verified: boolean;
}

export type ResearchStage =
  | "Proposed"
  | "Ongoing"
  | "Completed Experiment"
  | "Published";

export interface ResearchItem {
  id: string;
  title: string;
  area: string;
  stage: ResearchStage;
  status: ProjectStatus;
  researchQuestion: string;
  motivation: string;
  methodology: string;
  summary: string;
  findings: string[];
  limitations: string[];
  references: Array<{ label: string; url?: string }>;
  relatedProjects: Array<{ name: string; href: string }>;
  focusPoints: string[];
  repoUrl?: string;
  caseStudyUrl?: string;
}

export interface WritingArticle {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  category: string;
  readingTime: string;
  tags: string[];
  sections: Array<{
    heading: string;
    paragraphs: string[];
  }>;
  references: Array<{ label: string; url?: string }>;
  relatedCaseStudy?: string;
}

export interface ShelfItem {
  id: string;
  title: string;
  creator: string;
  category: "Research Papers" | "Tools" | "Open-Source & Datasets";
  note: string;
  url?: string;
}

export interface SocialLink {
  label: string;
  href: string;
  platform: "github" | "linkedin" | "email" | "resume";
}

export interface Profile {
  name: string;
  brand: string;
  designation: string;
  headline: string[];
  subheadline: string;
  introduction: string[];
  email?: string;
  phone?: string;
  phoneHref?: string;
  resumeUrl?: string;
  availability: {
    enabled: boolean;
    label: string;
  };
  socialLinks: SocialLink[];
}
