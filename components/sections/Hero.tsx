import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { profile } from "@/content/profile";
import { Container } from "@/components/layout/Container";

export function Hero() {
  return (
    <section className="border-b border-border-subtle pt-14 pb-12 sm:pt-20 sm:pb-16">
      <Container>
        <div className="max-w-3xl">
          <p className="font-mono text-xs tracking-wide text-text-muted uppercase">
            {profile.title} · {profile.location}
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-text-primary sm:text-5xl sm:leading-[1.12]">
            Hi, I&apos;m {profile.firstName}.
          </h1>

          <div className="mt-5 space-y-3 text-base text-text-secondary sm:text-lg sm:leading-relaxed">
            {profile.heroIntro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={profile.resumePath}
              download={profile.resumeFileName}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xs bg-text-primary px-5 py-2.5 text-sm font-medium text-bg-primary transition-colors hover:bg-accent"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <Link
              href="/projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xs border border-border-strong bg-bg-diagram px-5 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-accent"
            >
              <span>View My Work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-text-secondary">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              GitHub
            </a>
            {profile.linkedinUrl ? (
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                LinkedIn
              </a>
            ) : null}
            <a
              href={`mailto:${profile.email}`}
              className="underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {profile.email}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
