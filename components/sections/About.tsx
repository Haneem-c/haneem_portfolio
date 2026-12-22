import { profile } from "@/content/profile";
import { Container } from "@/components/layout/Container";

export function About() {
  return (
    <section id="about" className="border-b border-border-subtle py-14 sm:py-18">
      <Container>
        <div className="grid gap-6 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <h2 className="text-xl font-semibold tracking-tight text-text-primary sm:text-2xl">
              About
            </h2>
          </div>

          <div className="space-y-4 text-base text-text-secondary md:col-span-8">
            {profile.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
