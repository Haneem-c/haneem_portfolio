import Link from "next/link";
import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="max-w-lg">
          <p className="font-mono text-xs text-text-muted uppercase">404</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-text-primary">
            Page not found
          </h1>
          <p className="mt-3 text-base text-text-secondary">
            The page you requested does not exist or has moved.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium">
            <Link
              href="/"
              className="rounded-xs bg-text-primary px-4 py-2.5 text-bg-primary transition-colors hover:bg-accent"
            >
              Return home
            </Link>
            <Link
              href="/projects"
              className="rounded-xs border border-border-strong bg-bg-diagram px-4 py-2.5 text-text-primary transition-colors hover:border-accent hover:text-accent"
            >
              View projects
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
