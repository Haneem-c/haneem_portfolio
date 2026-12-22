import type { SkillCategory } from "@/lib/types";

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    items: [
      "React.js",
      "Redux",
      "JavaScript",
      "TypeScript",
      "Next.js",
      "Material UI",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Authentication",
      "Webhooks",
      "Background job processing",
    ],
  },
  {
    category: "Databases & Storage",
    items: ["PostgreSQL", "Cassandra", "Redis", "Supabase", "pgvector"],
  },
  {
    category: "AI & Automation",
    items: [
      "LLM integration",
      "Retrieval-Augmented Generation (RAG)",
      "Vector embeddings",
      "Semantic search",
      "Gemini AI",
      "WhatsApp Cloud API",
    ],
  },
  {
    category: "Development & Infrastructure",
    items: ["Git", "GitLab", "Docker", "CI/CD", "Linux"],
  },
];
