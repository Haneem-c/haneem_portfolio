import Link from "next/link";
import { profile } from "@/content/profile";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border-subtle py-8">
      <Container>
        <div className="flex flex-col gap-4 text-sm text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            {profile.name} — {profile.title} ({profile.location})
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`mailto:${profile.email}`}
              className="transition-colors hover:text-text-primary"
            >
              {profile.email}
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-text-primary"
            >
              GitHub
            </a>
            {profile.linkedinUrl ? (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-text-primary"
              >
                LinkedIn
              </a>
            ) : null}
            <Link
              href="/projects"
              className="transition-colors hover:text-text-primary"
            >
              Projects
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
