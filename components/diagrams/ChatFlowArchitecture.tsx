export function ChatFlowArchitecture() {
  return (
    <figure className="rounded-xs border border-border-subtle bg-bg-diagram p-4 sm:p-6">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 820 310"
          className="h-auto w-full min-w-[660px]"
          role="img"
          aria-labelledby="chatflow-arch-title chatflow-arch-desc"
        >
          <title id="chatflow-arch-title">
            ChatFlow Message Processing Flow
          </title>
          <desc id="chatflow-arch-desc">
            Diagram showing incoming WhatsApp Cloud API messages routed through
            a webhook endpoint, organization lookup in PostgreSQL/Supabase,
            knowledge retrieval, Gemini AI response generation, and outgoing
            WhatsApp response delivery.
          </desc>

          <defs>
            <marker
              id="cf-arrow"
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

          {/* Row 1: Incoming -> Webhook -> Org Lookup */}
          <rect
            x="20"
            y="30"
            width="210"
            height="86"
            rx="4"
            fill="#FAF9F6"
            stroke="#D0CEC7"
            strokeWidth="1.5"
          />
          <text x="34" y="54" fill="#73736E" fontSize="10" fontFamily="var(--font-mono)">
            01 / INGRESS
          </text>
          <text x="34" y="76" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
            WhatsApp Cloud API
          </text>
          <text x="34" y="96" fill="#52524E" fontSize="11" fontFamily="var(--font-sans)">
            Incoming student enquiry
          </text>

          <line
            x1="230"
            y1="73"
            x2="288"
            y2="73"
            stroke="#1D4ED8"
            strokeWidth="1.5"
            markerEnd="url(#cf-arrow)"
          />

          <rect
            x="294"
            y="30"
            width="220"
            height="86"
            rx="4"
            fill="#FAF9F6"
            stroke="#D0CEC7"
            strokeWidth="1.5"
          />
          <text x="308" y="54" fill="#73736E" fontSize="10" fontFamily="var(--font-mono)">
            02 / WEBHOOK HANDLER
          </text>
          <text x="308" y="76" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
            Node.js / TypeScript API
          </text>
          <text x="308" y="96" fill="#52524E" fontSize="11" fontFamily="var(--font-sans)">
            Payload verification &amp; routing
          </text>

          <line
            x1="514"
            y1="73"
            x2="572"
            y2="73"
            stroke="#1D4ED8"
            strokeWidth="1.5"
            markerEnd="url(#cf-arrow)"
          />

          <rect
            x="578"
            y="30"
            width="220"
            height="86"
            rx="4"
            fill="#FAF9F6"
            stroke="#D0CEC7"
            strokeWidth="1.5"
          />
          <text x="592" y="54" fill="#73736E" fontSize="10" fontFamily="var(--font-mono)">
            03 / TENANT RESOLUTION
          </text>
          <text x="592" y="76" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
            PostgreSQL / Supabase
          </text>
          <text x="592" y="96" fill="#52524E" fontSize="11" fontFamily="var(--font-sans)">
            Identify institution &amp; records
          </text>

          {/* Vertical connector from 03 down to 04 */}
          <line
            x1="688"
            y1="116"
            x2="688"
            y2="164"
            stroke="#1D4ED8"
            strokeWidth="1.5"
            markerEnd="url(#cf-arrow)"
          />

          {/* Row 2 (right to left): Knowledge Retrieval -> Gemini AI -> Outgoing WhatsApp */}
          <rect
            x="578"
            y="170"
            width="220"
            height="86"
            rx="4"
            fill="#FAF9F6"
            stroke="#D0CEC7"
            strokeWidth="1.5"
          />
          <text x="592" y="194" fill="#73736E" fontSize="10" fontFamily="var(--font-mono)">
            04 / KNOWLEDGE BASE
          </text>
          <text x="592" y="216" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
            RAG Context Retrieval
          </text>
          <text x="592" y="236" fill="#52524E" fontSize="11" fontFamily="var(--font-sans)">
            Institution-specific FAQs/docs
          </text>

          <line
            x1="578"
            y1="213"
            x2="520"
            y2="213"
            stroke="#1D4ED8"
            strokeWidth="1.5"
            markerEnd="url(#cf-arrow)"
          />

          <rect
            x="294"
            y="170"
            width="220"
            height="86"
            rx="4"
            fill="#FAF9F6"
            stroke="#D0CEC7"
            strokeWidth="1.5"
          />
          <text x="308" y="194" fill="#73736E" fontSize="10" fontFamily="var(--font-mono)">
            05 / GENERATION
          </text>
          <text x="308" y="216" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
            Gemini AI
          </text>
          <text x="308" y="236" fill="#52524E" fontSize="11" fontFamily="var(--font-sans)">
            Grounded enquiry response
          </text>

          <line
            x1="294"
            y1="213"
            x2="236"
            y2="213"
            stroke="#1D4ED8"
            strokeWidth="1.5"
            markerEnd="url(#cf-arrow)"
          />

          <rect
            x="20"
            y="170"
            width="210"
            height="86"
            rx="4"
            fill="#FAF9F6"
            stroke="#D0CEC7"
            strokeWidth="1.5"
          />
          <text x="34" y="194" fill="#73736E" fontSize="10" fontFamily="var(--font-mono)">
            06 / EGRESS
          </text>
          <text x="34" y="216" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans)">
            Outgoing WhatsApp Reply
          </text>
          <text x="34" y="236" fill="#52524E" fontSize="11" fontFamily="var(--font-sans)">
            Delivered via Cloud API
          </text>

          {/* Footer note inside SVG */}
          <text
            x="20"
            y="290"
            fill="#73736E"
            fontSize="11"
            fontFamily="var(--font-mono)"
          >
            Administered via Next.js / React dashboard · Packaged with Docker
          </text>
        </svg>
      </div>
      <figcaption className="mt-3 border-t border-border-subtle pt-3 font-mono text-xs text-text-muted">
        ChatFlow webhook-to-RAG message processing flow.
      </figcaption>
    </figure>
  );
}
