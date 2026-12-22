import type { ProjectCaseStudy } from "@/lib/types";

export const padhanaProject: ProjectCaseStudy = {
  slug: "padhana",
  title: "Padhana",
  subtitle: "AI-Powered Learning Platform",
  classification: "Independent Project",
  organization: "Independent Product Development",
  summary:
    "An AI-assisted learning platform built for Kerala PSC exam preparation, turning uploaded Malayalam and English study documents into searchable knowledge and structured study notes.",
  problemStatement:
    "Candidates preparing for Kerala PSC examinations work with large volumes of Malayalam and English PDFs, scanned notes, and reference materials. Searching across scanned documents and organizing concise revision notes manually is slow and error-prone.",
  roleSummary:
    "Sole developer responsible for the React frontend, Node.js/Express API, BullMQ background worker pipeline, FastAPI/Python OCR service, PostgreSQL/pgvector schema, and Gemini AI integration.",
  technologies: [
    "React.js",
    "Vite",
    "Node.js",
    "Express.js",
    "TypeScript",
    "PostgreSQL",
    "pgvector",
    "Prisma",
    "Redis",
    "BullMQ",
    "FastAPI",
    "Python",
    "Gemini AI",
    "Docker",
  ],
  overview: [
    "Padhana is an independent full-stack product focused on document-grounded exam preparation for Kerala PSC aspirants. Users upload PDFs or scanned study materials in Malayalam or English, and the platform processes them asynchronously into vector-indexed chunks used to generate structured study notes and exportable PDFs.",
    "Because OCR, chunking, and embedding generation are too slow to run inside a standard HTTP request, the architecture splits user-facing APIs from background queue workers and a dedicated Python processing service.",
  ],
  objectives: [
    "Extract reliable text from both digital PDFs and scanned Malayalam/English documents.",
    "Process heavy document ingestion asynchronously so uploads remain responsive.",
    "Retrieve relevant source passages using pgvector similarity search before generating study content.",
    "Allow students to export generated study notes as downloadable PDFs.",
  ],
  responsibilities: [
    "Built the React + Vite frontend for uploading materials, browsing processed documents, and reviewing generated notes.",
    "Developed the Node.js and Express.js backend API with Prisma and PostgreSQL.",
    "Configured Redis and BullMQ queues to offload document extraction, chunking, and embedding jobs.",
    "Built a FastAPI Python service to handle PDF text extraction and Malayalam/English OCR.",
    "Implemented vector storage and similarity search using pgvector alongside Gemini AI for note generation.",
    "Implemented PDF export for generated study materials and packaged services with Docker.",
  ],
  features: [
    {
      name: "Document Upload & Asynchronous Ingestion",
      description:
        "Queues uploaded study documents into BullMQ/Redis so processing runs in the background without blocking the UI.",
      status: "Implemented",
    },
    {
      name: "Malayalam & English Text Extraction / OCR",
      description:
        "Extracts text from digital PDFs and runs OCR via a FastAPI Python service for scanned Malayalam and English pages.",
      status: "Implemented",
    },
    {
      name: "Chunking, Embeddings & pgvector Search",
      description:
        "Splits extracted text into chunks, generates vector embeddings, and stores them in PostgreSQL with pgvector for semantic retrieval.",
      status: "Implemented",
    },
    {
      name: "RAG-Based Study Notes & PDF Export",
      description:
        "Retrieves relevant document sections to generate structured study notes via Gemini AI and exports them as PDFs.",
      status: "Implemented",
    },
  ],
  architectureSummary:
    "The React/Vite frontend submits uploads to an Express.js API, which records metadata via Prisma in PostgreSQL and enqueues a job in Redis/BullMQ. Workers coordinate with a FastAPI/Python service for PDF extraction and Malayalam/English OCR, chunk the text, generate embeddings, store vectors in pgvector, and serve RAG-grounded study notes via Gemini AI.",
  dataFlow: [
    {
      label: "1. Document Upload",
      detail:
        "Student uploads a Malayalam or English PDF through the React/Vite client to the Express.js API.",
    },
    {
      label: "2. Queue & Text Extraction / OCR",
      detail:
        "BullMQ/Redis dispatches the job; the FastAPI Python service extracts text or runs OCR on scanned pages.",
    },
    {
      label: "3. Document Chunking",
      detail:
        "Extracted text is normalized and split into manageable, overlapping segments.",
    },
    {
      label: "4. Embedding Generation",
      detail:
        "Each chunk is converted into a vector embedding for semantic matching.",
    },
    {
      label: "5. Vector Storage",
      detail:
        "Chunks and embeddings are persisted in PostgreSQL using pgvector alongside Prisma metadata.",
    },
    {
      label: "6. Retrieval & Study Note Generation",
      detail:
        "Similarity search fetches relevant chunks and passes them to Gemini AI to produce study notes that can be exported to PDF.",
    },
  ],
  engineeringNotes: [
    "Offloading OCR and embedding generation to BullMQ background workers prevents HTTP request timeouts and isolates failures per document.",
    "Using a dedicated FastAPI service for Python PDF/OCR tooling kept the main Node.js/TypeScript API clean while leveraging Python's document processing ecosystem.",
    "Storing vectors directly in PostgreSQL with pgvector avoided operating a separate vector database alongside relational application data.",
  ],
  currentStatus:
    "Independent project with the core document ingestion, OCR, pgvector retrieval, AI note generation, and PDF export pipeline implemented.",
  diagramType: "padhana",
};
