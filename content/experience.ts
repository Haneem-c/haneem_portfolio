import type { ExperienceItem } from "@/lib/types";

export const experiences: ExperienceItem[] = [
  {
    id: "bistux-solutions",
    company: "Bistux Solutions",
    // Update with confirmed official designation when ready.
    role: "Full Stack Developer",
    // Update with confirmed employment dates (e.g., "Month YYYY – Present").
    period: "",
    durationLabel: "2+ years",
    location: "Kerala, India",
    summary:
      "Working on CRM and cloud communication web applications across frontend interfaces, backend API integration, and server deployments.",
    responsibilities: [
      "Developed and maintained frontend features for CRM and cloud communication workflows using React, Redux, and TypeScript.",
      "Built and integrated backend REST APIs, authentication flows, and application logic with Node.js.",
      "Implemented lead management, lead assignment, and agent dashboard functionality.",
      "Worked with Apache Cassandra for application data storage and retrieval.",
      "Troubleshot production and staging issues to maintain day-to-day application stability.",
      "Supported application deployments using GitLab CI/CD pipelines and Linux servers.",
    ],
    technologies: [
      "React.js",
      "Redux",
      "JavaScript",
      "TypeScript",
      "Node.js",
      "Cassandra",
      "GitLab",
      "Linux",
    ],
  },
];
