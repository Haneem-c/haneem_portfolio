export function HoysArchitecture() {
  return (
    <figure className="rounded-xs border border-border-subtle bg-bg-diagram p-4 sm:p-6">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 780 260"
          className="h-auto w-full min-w-[620px]"
          role="img"
          aria-labelledby="hoys-arch-title hoys-arch-desc"
        >
          <title id="hoys-arch-title">
            hoys High-Level Application Architecture
          </title>
          <desc id="hoys-arch-desc">
            Simplified conceptual diagram showing the React and Redux client
            communicating via REST APIs with a Node.js backend, persisting data
            in Apache Cassandra, and deployed via GitLab CI/CD to Linux servers.
          </desc>

          <defs>
            <marker
              id="hoys-arrow"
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

          {/* Frontend */}
          <rect
            x="20"
            y="40"
            width="190"
            height="120"
            rx="4"
            fill="#FAF9F6"
            stroke="#D0CEC7"
            strokeWidth="1.5"
          />
          <text
            x="36"
            y="66"
            fill="#73736E"
            fontSize="11"
            fontFamily="var(--font-mono)"
          >
            CLIENT INTERFACE
          </text>
          <text
            x="36"
            y="90"
            fill="#141413"
            fontSize="14"
            fontWeight="600"
            fontFamily="var(--font-sans)"
          >
            React.js + Redux
          </text>
          <text
            x="36"
            y="112"
            fill="#52524E"
            fontSize="12"
            fontFamily="var(--font-sans)"
          >
            TypeScript / JavaScript
          </text>
          <text
            x="36"
            y="134"
            fill="#52524E"
            fontSize="11"
            fontFamily="var(--font-sans)"
          >
            Agent Dashboards &amp; Leads
          </text>

          {/* Arrow 1 */}
          <line
            x1="210"
            y1="100"
            x2="278"
            y2="100"
            stroke="#1D4ED8"
            strokeWidth="1.5"
            markerEnd="url(#hoys-arrow)"
          />
          <text
            x="244"
            y="90"
            textAnchor="middle"
            fill="#52524E"
            fontSize="10"
            fontFamily="var(--font-mono)"
          >
            REST
          </text>

          {/* Backend */}
          <rect
            x="284"
            y="40"
            width="210"
            height="120"
            rx="4"
            fill="#FAF9F6"
            stroke="#D0CEC7"
            strokeWidth="1.5"
          />
          <text
            x="300"
            y="66"
            fill="#73736E"
            fontSize="11"
            fontFamily="var(--font-mono)"
          >
            APPLICATION LAYER
          </text>
          <text
            x="300"
            y="90"
            fill="#141413"
            fontSize="14"
            fontWeight="600"
            fontFamily="var(--font-sans)"
          >
            Node.js Backend
          </text>
          <text
            x="300"
            y="112"
            fill="#52524E"
            fontSize="12"
            fontFamily="var(--font-sans)"
          >
            Auth &amp; Lead Workflows
          </text>
          <text
            x="300"
            y="134"
            fill="#52524E"
            fontSize="11"
            fontFamily="var(--font-sans)"
          >
            Communication Integration
          </text>

          {/* Arrow 2 */}
          <line
            x1="494"
            y1="100"
            x2="562"
            y2="100"
            stroke="#1D4ED8"
            strokeWidth="1.5"
            markerEnd="url(#hoys-arrow)"
          />
          <text
            x="528"
            y="90"
            textAnchor="middle"
            fill="#52524E"
            fontSize="10"
            fontFamily="var(--font-mono)"
          >
            R/W
          </text>

          {/* Database */}
          <rect
            x="568"
            y="40"
            width="190"
            height="120"
            rx="4"
            fill="#FAF9F6"
            stroke="#D0CEC7"
            strokeWidth="1.5"
          />
          <text
            x="584"
            y="66"
            fill="#73736E"
            fontSize="11"
            fontFamily="var(--font-mono)"
          >
            DATA STORAGE
          </text>
          <text
            x="584"
            y="90"
            fill="#141413"
            fontSize="14"
            fontWeight="600"
            fontFamily="var(--font-sans)"
          >
            Apache Cassandra
          </text>
          <text
            x="584"
            y="112"
            fill="#52524E"
            fontSize="12"
            fontFamily="var(--font-sans)"
          >
            Leads &amp; Assignments
          </text>
          <text
            x="584"
            y="134"
            fill="#52524E"
            fontSize="11"
            fontFamily="var(--font-sans)"
          >
            Communication Records
          </text>

          {/* Deployment Bar */}
          <rect
            x="20"
            y="194"
            width="738"
            height="46"
            rx="4"
            fill="#F2F0EC"
            stroke="#E4E2DD"
            strokeWidth="1"
          />
          <text
            x="36"
            y="222"
            fill="#52524E"
            fontSize="12"
            fontFamily="var(--font-mono)"
          >
            DELIVERY: GitLab Repository → GitLab CI/CD Pipeline → Linux Server Deployment
          </text>
        </svg>
      </div>
      <figcaption className="mt-3 border-t border-border-subtle pt-3 font-mono text-xs text-text-muted">
        High-level conceptual architecture of my individual work area within hoys (omitting proprietary internal services).
      </figcaption>
    </figure>
  );
}
