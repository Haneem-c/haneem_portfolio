export function PadhanaArchitecture() {
  return (
    <figure className="rounded-xs border border-border-subtle bg-bg-diagram p-4 sm:p-6">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 820 330"
          className="h-auto w-full min-w-[660px]"
          role="img"
          aria-labelledby="padhana-arch-title padhana-arch-desc"
        >
          <title id="padhana-arch-title">
            Padhana Document Ingestion and RAG Pipeline
          </title>
          <desc id="padhana-arch-desc">
            Diagram showing document upload from React/Vite to Express.js API,
            queued via Redis and BullMQ to a FastAPI Python OCR service,
            chunked and embedded into PostgreSQL with pgvector, and retrieved
            for Gemini AI study note generation and PDF export.
          </desc>

          <defs>
            <marker
              id="pd-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1D4ED8" />
            </marker>
          </defs>

          {/* Ingestion Pipeline Label */}
          <text
            x="20"
            y="22"
            fill="#73736E"
            fontSize="11"
            fontFamily="var(--font-mono)"
          >
            DOCUMENT INGESTION PIPELINE (ASYNC)
          </text>

          {/* 1. Upload */}
          <rect
            x="20"
            y="36"
            width="175"
            height="88"
            rx="4"
            fill="#FAF9F6"
            stroke="#D0CEC7"
            strokeWidth="1.5"
          />
          <text x="32" y="58" fill="#73736E" fontSize="10" fontFamily="var(--font-mono)">
            01 / UPLOAD
          </text>
          <text x="32" y="80" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
            React + Express API
          </text>
          <text x="32" y="100" fill="#52524E" fontSize="11" fontFamily="var(--font-sans)">
            Malayalam &amp; English PDFs
          </text>

          <line
            x1="195"
            y1="80"
            x2="225"
            y2="80"
            stroke="#1D4ED8"
            strokeWidth="1.5"
            markerEnd="url(#pd-arrow)"
          />

          {/* 2. Queue + OCR */}
          <rect
            x="231"
            y="36"
            width="195"
            height="88"
            rx="4"
            fill="#FAF9F6"
            stroke="#D0CEC7"
            strokeWidth="1.5"
          />
          <text x="243" y="58" fill="#73736E" fontSize="10" fontFamily="var(--font-mono)">
            02 / QUEUE &amp; OCR
          </text>
          <text x="243" y="80" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
            BullMQ + FastAPI
          </text>
          <text x="243" y="100" fill="#52524E" fontSize="11" fontFamily="var(--font-sans)">
            Redis jobs &amp; Python OCR
          </text>

          <line
            x1="426"
            y1="80"
            x2="456"
            y2="80"
            stroke="#1D4ED8"
            strokeWidth="1.5"
            markerEnd="url(#pd-arrow)"
          />

          {/* 3. Chunking & Embeddings */}
          <rect
            x="462"
            y="36"
            width="165"
            height="88"
            rx="4"
            fill="#FAF9F6"
            stroke="#D0CEC7"
            strokeWidth="1.5"
          />
          <text x="474" y="58" fill="#73736E" fontSize="10" fontFamily="var(--font-mono)">
            03 / INDEXING
          </text>
          <text x="474" y="80" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
            Chunk &amp; Embed
          </text>
          <text x="474" y="100" fill="#52524E" fontSize="11" fontFamily="var(--font-sans)">
            Vector representations
          </text>

          <line
            x1="627"
            y1="80"
            x2="657"
            y2="80"
            stroke="#1D4ED8"
            strokeWidth="1.5"
            markerEnd="url(#pd-arrow)"
          />

          {/* 4. pgvector */}
          <rect
            x="663"
            y="36"
            width="137"
            height="88"
            rx="4"
            fill="#FAF9F6"
            stroke="#D0CEC7"
            strokeWidth="1.5"
          />
          <text x="675" y="58" fill="#73736E" fontSize="10" fontFamily="var(--font-mono)">
            04 / STORAGE
          </text>
          <text x="675" y="80" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
            pgvector
          </text>
          <text x="675" y="100" fill="#52524E" fontSize="11" fontFamily="var(--font-sans)">
            PostgreSQL + Prisma
          </text>

          {/* Divider */}
          <line
            x1="20"
            y1="158"
            x2="800"
            y2="158"
            stroke="#E4E2DD"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Query & Generation Label */}
          <text
            x="20"
            y="184"
            fill="#73736E"
            fontSize="11"
            fontFamily="var(--font-mono)"
          >
            RETRIEVAL &amp; STUDY NOTE GENERATION
          </text>

          {/* 5. Similarity Search */}
          <rect
            x="20"
            y="200"
            width="235"
            height="88"
            rx="4"
            fill="#FAF9F6"
            stroke="#D0CEC7"
            strokeWidth="1.5"
          />
          <text x="34" y="222" fill="#73736E" fontSize="10" fontFamily="var(--font-mono)">
            05 / RETRIEVAL
          </text>
          <text x="34" y="244" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
            Vector Similarity Search
          </text>
          <text x="34" y="264" fill="#52524E" fontSize="11" fontFamily="var(--font-sans)">
            Relevant source chunks fetched
          </text>

          <line
            x1="255"
            y1="244"
            x2="295"
            y2="244"
            stroke="#1D4ED8"
            strokeWidth="1.5"
            markerEnd="url(#pd-arrow)"
          />

          {/* 6. Gemini AI */}
          <rect
            x="301"
            y="200"
            width="235"
            height="88"
            rx="4"
            fill="#FAF9F6"
            stroke="#D0CEC7"
            strokeWidth="1.5"
          />
          <text x="315" y="222" fill="#73736E" fontSize="10" fontFamily="var(--font-mono)">
            06 / SYNTHESIS
          </text>
          <text x="315" y="244" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
            Gemini AI (RAG)
          </text>
          <text x="315" y="264" fill="#52524E" fontSize="11" fontFamily="var(--font-sans)">
            Structured Kerala PSC study notes
          </text>

          <line
            x1="536"
            y1="244"
            x2="576"
            y2="244"
            stroke="#1D4ED8"
            strokeWidth="1.5"
            markerEnd="url(#pd-arrow)"
          />

          {/* 7. PDF Export */}
          <rect
            x="582"
            y="200"
            width="218"
            height="88"
            rx="4"
            fill="#FAF9F6"
            stroke="#D0CEC7"
            strokeWidth="1.5"
          />
          <text x="596" y="222" fill="#73736E" fontSize="10" fontFamily="var(--font-mono)">
            07 / OUTPUT
          </text>
          <text x="596" y="244" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
            Study Notes &amp; PDF Export
          </text>
          <text x="596" y="264" fill="#52524E" fontSize="11" fontFamily="var(--font-sans)">
            Downloadable revision material
          </text>
        </svg>
      </div>
      <figcaption className="mt-3 border-t border-border-subtle pt-3 font-mono text-xs text-text-muted">
        Padhana asynchronous document ingestion, OCR, pgvector indexing, and RAG note-generation pipeline.
      </figcaption>
    </figure>
  );
}
