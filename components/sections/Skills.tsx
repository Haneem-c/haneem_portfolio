import { skillCategories } from "@/content/skills";
import { Container } from "@/components/layout/Container";

export function Skills() {
  return (
    <section id="skills" className="border-b border-border-subtle py-14 sm:py-18">
      <Container>
        <h2 className="text-xl font-semibold tracking-tight text-text-primary sm:text-2xl">
          Technical Skills
        </h2>

        <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((group) => (
            <div key={group.category} className="border-t border-border-subtle pt-4">
              <h3 className="font-mono text-xs font-medium tracking-wider text-text-muted uppercase">
                {group.category}
              </h3>
              <ul className="mt-3 space-y-1.5 text-sm text-text-primary sm:text-base">
                {group.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
