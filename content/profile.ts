import type { ProfileConfig } from "@/lib/types";

export const profile: ProfileConfig = {
  name: "Haneem C",
  firstName: "Haneem",
  title: "Full Stack Developer",
  location: "Kerala, India",
  experienceSummary: "Over 2 years of professional experience",
  email: "haneem9633@gmail.com",
  githubUrl: "https://github.com/Haneem-c",
  // Set your LinkedIn profile URL here once ready (e.g. "https://www.linkedin.com/in/your-handle").
  // While empty, the UI omits the LinkedIn link rather than rendering a broken link.
  linkedinUrl: "",
  // Place your actual PDF resume at public/resume/Haneem_C_Resume.pdf
  resumePath: "/resume/Haneem_C_Resume.pdf",
  resumeFileName: "Haneem_C_Resume.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://haneem-c.vercel.app",
  heroIntro: [
    "I'm a software developer based in Kerala, India, with over two years of professional experience building web applications.",
    "I work across the frontend and backend, with a particular interest in building complete products, understanding how systems work, and solving practical engineering problems.",
  ],
  aboutParagraphs: [
    "I have over two years of professional experience developing web applications, primarily working with React, TypeScript, Node.js, and relational as well as distributed databases.",
    "Alongside my work at Bistux Solutions, I build independent software products to practice taking a system from database schema and backend APIs through to user-facing interfaces and deployment.",
    "I focus on understanding how the different parts of an application fit together—API design, background job processing, data modeling, and AI integrations—and writing maintainable code that solves concrete problems.",
  ],
  education: {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Indira Gandhi National Open University (IGNOU)",
    status: "Currently pursuing",
  },
  contactSummary:
    "I'm open to full-time software development opportunities. You can reach me directly by email or review my code on GitHub.",
};
