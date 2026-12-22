import type { ProjectCaseStudy } from "@/lib/types";

export const hoysProject: ProjectCaseStudy = {
  slug: "hoys",
  title: "hoys",
  subtitle: "CRM and Cloud Communication Platform",
  classification: "Professional Employment",
  organization: "Bistux Solutions",
  summary:
    "A CRM and cloud communication web application developed at Bistux Solutions for managing leads, agent workflows, and customer communication.",
  problemStatement:
    "Sales and support teams handling high volumes of enquiries need a unified interface to track leads, assign ownership to agents, and manage communication workflows without switching between disconnected tools.",
  roleSummary:
    "Full Stack Developer contributing to frontend CRM modules, backend REST API integration, authentication workflows, and Linux/GitLab deployment processes as part of the engineering team.",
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
  overview: [
    "hoys is a CRM and cloud communication platform built and maintained during my professional experience at Bistux Solutions. Rather than an independent solo build, it is a commercial team product where I contributed across the frontend application, backend API layer, and deployment workflows.",
    "Because this is a proprietary company system, this case study focuses on my individual engineering responsibilities and high-level application flows without exposing internal endpoints, customer data, or confidential business logic.",
  ],
  objectives: [
    "Provide agents and supervisors with structured lead tracking and assignment workflows.",
    "Connect frontend React views reliably with Node.js REST APIs and Cassandra-backed storage.",
    "Maintain predictable state management across multi-step CRM views.",
    "Support repeatable builds and deployments through GitLab CI/CD and Linux environments.",
  ],
  responsibilities: [
    "Implemented frontend views and interactive CRM workflows using React.js, Redux, JavaScript, and TypeScript.",
    "Built and integrated agent dashboard components, lead management views, and lead assignment flows.",
    "Developed and connected Node.js REST APIs and authentication workflows.",
    "Worked with Apache Cassandra data models for reading and persisting application records.",
    "Investigated and resolved application issues across frontend state and API integration.",
    "Participated in application deployment and maintenance using GitLab CI/CD and Linux servers.",
  ],
  features: [
    {
      name: "Lead Management & Assignment",
      description:
        "Structured views for tracking incoming leads, updating lead status, and assigning leads to agents.",
      status: "Implemented",
    },
    {
      name: "Agent Dashboard",
      description:
        "Operational interface displaying assigned records, communication context, and daily workflow actions.",
      status: "Implemented",
    },
    {
      name: "Authentication & Role Workflows",
      description:
        "Authenticated access flows controlling how team members interact with CRM modules.",
      status: "Implemented",
    },
    {
      name: "Cloud Communication Integration",
      description:
        "Integration between CRM workflows and communication-related backend services.",
      status: "Implemented",
    },
  ],
  architectureSummary:
    "The application follows a client-server architecture: a React and Redux single-page frontend communicates over REST APIs with a Node.js backend, which handles authentication, CRM business workflows, and persistence in Apache Cassandra. Deployments are managed via GitLab CI/CD onto Linux servers.",
  dataFlow: [
    {
      label: "1. Client Interface",
      detail:
        "Agents interact with React and TypeScript views backed by Redux state for lead lists and dashboards.",
    },
    {
      label: "2. API & Auth Layer",
      detail:
        "Requests pass through Node.js REST endpoints with authentication checks and workflow validation.",
    },
    {
      label: "3. Data Persistence",
      detail:
        "Lead records, assignments, and communication state are read from and written to Apache Cassandra.",
    },
    {
      label: "4. Delivery & Operations",
      detail:
        "Code changes are built and deployed to Linux servers through GitLab CI/CD pipelines.",
    },
  ],
  engineeringNotes: [
    "Maintaining clear boundaries between Redux state slices and API response shapes helped reduce regressions when extending lead and dashboard views.",
    "Working on an existing production codebase required debugging across both frontend state transitions and backend query behavior in Cassandra.",
  ],
  currentStatus:
    "Active commercial platform maintained by the engineering team at Bistux Solutions.",
  diagramType: "hoys",
};
