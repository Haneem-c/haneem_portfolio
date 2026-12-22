import { Download, Mail, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { Container } from "@/components/layout/Container";

export function Contact() {
  return (
    <section id="contact" className="py-14 sm:py-18">
      <Container>
        <div className="grid gap-6 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <h2 className="text-xl font-semibold tracking-tight text-text-primary sm:text-2xl">
              Get in touch
            </h2>
          </div>

          <div className="md:col-span-8">
            <p className="max-w-xl text-base text-text-secondary">
              {profile.contactSummary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xs bg-text-primary px-4 py-2.5 text-sm font-medium text-bg-primary transition-colors hover:bg-accent"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{profile.email}</span>
              </a>

              <a
                href={profile.resumePath}
                download={profile.resumeFileName}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xs border border-border-strong bg-bg-diagram px-4 py-2.5 text-sm font-medium text-text-primary transition-colors hover:border-accent hover:text-accent"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-6 text-sm text-text-secondary">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {profile.linkedinUrl ? (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
