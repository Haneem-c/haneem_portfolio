export interface ProfileConfig {
  name: string;
  firstName: string;
  title: string;
  location: string;
  experienceSummary: string;
  email: string;
  githubUrl: string;
  /** Leave empty until LinkedIn URL is confirmed; UI omits empty links automatically. */
  linkedinUrl: string;
  resumePath: string;
  resumeFileName: string;
  siteUrl: string;
  heroIntro: string[];
  aboutParagraphs: string[];
  education: {
    degree: string;
    institution: string;
    status: string;
  };
  contactSummary: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  /** Confirm official designation when ready. */
  role: string;
  /** Confirm exact start and end dates when ready (e.g., "Jan 2024 – Present"). */
  period: string;
  durationLabel: string;
  location: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export type ProjectClassification =
  | "Professional Employment"
  | "Independent Project";

export type FeatureStatus = "Implemented" | "In Progress" | "Planned";

export interface ProjectFeature {
  name: string;
  description: string;
  status: FeatureStatus;
}

export interface ArchitectureStep {
  label: string;
  detail: string;
}

export interface ProjectCaseStudy {
  slug: "hoys" | "chatflow" | "padhana";
  title: string;
  subtitle: string;
  classification: ProjectClassification;
  organization: string;
  summary: string;
  problemStatement: string;
  roleSummary: string;
  technologies: string[];
  overview: string[];
  objectives: string[];
  responsibilities: string[];
  features: ProjectFeature[];
  architectureSummary: string;
  dataFlow: ArchitectureStep[];
  engineeringNotes: string[];
  currentStatus: string;
  diagramType: "hoys" | "chatflow" | "padhana";
  githubUrl?: string;
}
