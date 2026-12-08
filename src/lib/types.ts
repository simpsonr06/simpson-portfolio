export type ProjectStatus =
  | "Concept"
  | "In development"
  | "Prototype"
  | "Implemented"
  | "Tested"
  | "Deployed"
  | "Archived";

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

export interface ResearchItem {
  id: string;
  title: string;
  area: string;
  status: ProjectStatus;
  summary: string;
  focusPoints: string[];
  repoUrl?: string;
  caseStudyUrl?: string;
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
  resumeUrl?: string;
  availability: {
    enabled: boolean;
    label: string;
  };
  socialLinks: SocialLink[];
}

