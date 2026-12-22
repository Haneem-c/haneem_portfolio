import type { ProjectCaseStudy } from "@/lib/types";

export const chatflowProject: ProjectCaseStudy = {
  slug: "chatflow",
  title: "ChatFlow",
  subtitle: "AI-Powered WhatsApp Automation Platform",
  classification: "Independent Project",
  organization: "Independent Product Development",
  summary:
    "An automation platform designed for educational institutions to manage student enquiries over WhatsApp using organization-specific knowledge bases and AI-assisted responses.",
  problemStatement:
    "Educational institutions receive repetitive admission and course enquiries on WhatsApp. Manual replies delay response times and make it difficult to keep lead status and follow-ups organized across staff.",
  roleSummary:
    "Sole developer responsible for product design, Next.js frontend, Node.js/TypeScript backend, PostgreSQL/Supabase data layer, WhatsApp Cloud API webhooks, and Gemini AI integration.",
  technologies: [
    "React.js",
    "Next.js",
    "Node.js",
    "TypeScript",
    "PostgreSQL",
    "Supabase",
    "Gemini AI",
    "WhatsApp Cloud API",
    "Docker",
  ],
  overview: [
    "ChatFlow is an independent software product designed around how educational institutions handle student enquiries on WhatsApp. Instead of relying on rigid keyword menus, the system routes incoming WhatsApp messages through a webhook pipeline that identifies the target institution, retrieves relevant context from its knowledge base, and drafts a response using Gemini AI.",
    "This project is under active independent development. The descriptions below distinguish core message-handling architecture from workflows that are still being refined or planned.",
  ],
  objectives: [
    "Connect the WhatsApp Cloud API to a structured enquiry and lead management backend.",
    "Ground AI responses in institution-specific documents and FAQs using Retrieval-Augmented Generation (RAG).",
    "Support multiple organizations with isolated knowledge bases and enquiry records.",
    "Provide staff with visibility into conversations, leads, and follow-up workflows.",
  ],
  responsibilities: [
    "Designed the end-to-end webhook ingestion and response pipeline for WhatsApp Cloud API.",
    "Implemented the Next.js and React frontend for managing organization knowledge bases and enquiries.",
    "Built TypeScript backend services with PostgreSQL and Supabase for storing tenant data and conversation state.",
    "Integrated Gemini AI for generating grounded responses from retrieved institutional context.",
    "Containerized the application setup with Docker for consistent local and server environments.",
  ],
  features: [
    {
      name: "WhatsApp Cloud API Webhook Processing",
      description:
        "Receives incoming WhatsApp messages, validates payloads, and routes events into the processing flow.",
      status: "Implemented",
    },
    {
      name: "Organization Knowledge Retrieval (RAG)",
      description:
        "Looks up the institution associated with the incoming message and retrieves relevant context before generating a reply.",
      status: "Implemented",
    },
    {
      name: "Gemini AI Enquiry Responses",
      description:
        "Generates contextual replies constrained to the institution's stored knowledge base and sends them via WhatsApp Cloud API.",
      status: "Implemented",
    },
    {
      name: "Multi-Tenant Isolation & Lead Management",
      description:
        "Separates organization data, knowledge bases, and enquiry records per institution.",
      status: "In Progress",
    },
    {
      name: "Automated Follow-Ups & Background Jobs",
      description:
        "Scheduled follow-up messaging and asynchronous job execution for enquiry workflows.",
      status: "In Progress",
    },
    {
      name: "Payment Integration",
      description:
        "Optional fee or subscription payment workflows within institutional enquiry flows.",
      status: "Planned",
    },
  ],
  architectureSummary:
    "Incoming WhatsApp messages hit a webhook endpoint, resolve to an organization record in PostgreSQL/Supabase, retrieve matching institutional context, pass the prompt and context to Gemini AI, and send the generated reply back through the WhatsApp Cloud API.",
  dataFlow: [
    {
      label: "1. Incoming WhatsApp Message",
      detail:
        "A prospective student sends a message to the institution's WhatsApp Business number.",
    },
    {
      label: "2. Webhook Processing",
      detail:
        "The backend receives and verifies the WhatsApp Cloud API webhook payload.",
    },
    {
      label: "3. Organization Identification",
      detail:
        "The receiving phone number ID maps the message to the corresponding institution record.",
    },
    {
      label: "4. Knowledge Retrieval",
      detail:
        "Relevant course, admission, or policy entries are retrieved from that organization's knowledge base.",
    },
    {
      label: "5. AI Response Generation",
      detail:
        "Gemini AI generates a concise response using the student's question and retrieved institutional context.",
    },
    {
      label: "6. Outgoing WhatsApp Response",
      detail:
        "The reply is dispatched back to the student via the WhatsApp Cloud API and logged against the enquiry.",
    },
  ],
  engineeringNotes: [
    "Separating organization lookup from prompt construction ensures that one institution's documents are not mixed into another's replies.",
    "Keeping webhook acknowledgment fast while isolating AI generation and external API calls prevents timeout retries from WhatsApp.",
  ],
  currentStatus:
    "Independent project under active development. Core webhook-to-RAG response pipeline is built; multi-tenant operational tooling and automated follow-ups are in progress, with payment integration planned.",
  diagramType: "chatflow",
};
