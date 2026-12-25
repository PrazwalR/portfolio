import { additionalContributions, contributions } from "@/content/open-source";
import { Container } from "@/components/ui";

/**
 * Static strip under the hero listing every org from the Open Source section:
 * the featured orgs in ink, each linking to its PR, then the rest in quiet ink.
 * (Kept under its old file name; it no longer scrolls.)
 */
export function UpstreamMarquee() {
  return (
    <section
      aria-label="Open-source projects contributed to"
      className="border-y border-border bg-card"
    >
      <Container className="flex flex-wrap items-baseline gap-x-7 gap-y-2.5 py-[1.375rem] font-mono text-[13px]">
        <a
          href="#open-source"
          data-cursor="link"
          className="text-[11px] uppercase tracking-[0.18em] text-accent transition-opacity hover:opacity-80"
        >
          Upstream
        </a>
        {contributions.map((c) => (
          <a
            key={c.org}
            href={c.prs[0]?.href ?? "#open-source"}
            target="_blank"
            rel="noopener noreferrer"
            title={`${c.repo} · ${c.prs.map((pr) => pr.label).join(", ")}`}
            className="text-foreground underline-offset-4 transition-colors duration-fast hover:text-accent hover:underline"
          >
            {c.org}
          </a>
        ))}
        {additionalContributions.map((org) => (
          <span key={org} className="text-muted-foreground">
            {org}
          </span>
        ))}
      </Container>
    </section>
  );
}
