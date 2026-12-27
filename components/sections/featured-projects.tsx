import { projects, type Project } from "@/content/projects";
import { Badge, Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion/reveal";
import { ParticlePlate } from "@/components/particles/particle-plate";
import { ProjectFigure } from "@/components/figures/project-figures";
import { compactNumber, getPackageFacts, type PackageFacts } from "@/lib/registry";

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="link"
      className="group/link inline-flex items-center gap-1.5 font-mono text-[13px] text-foreground underline-offset-4 transition-colors duration-fast hover:text-accent hover:underline"
    >
      {children}
      <span
        aria-hidden
        className="transition-transform duration-base ease-out group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
      >
        ↗
      </span>
    </a>
  );
}

function ProjectRow({
  project: p,
  index,
  facts,
}: {
  project: Project;
  index: number;
  facts: PackageFacts | null;
}) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <article
      id={`project-${p.slug}`}
      aria-labelledby={`project-${p.slug}-title`}
      className="grid scroll-mt-24 gap-x-12 gap-y-8 border-t border-border py-12 lg:grid-cols-[7.5rem_minmax(0,1fr)] xl:grid-cols-[7.5rem_minmax(0,1fr)_30rem]"
    >
      <dl className="flex flex-row flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-muted-foreground lg:flex-col">
        <dt className="sr-only">Project</dt>
        <dd className="text-accent">P.{num}</dd>
        <dt className="sr-only">Year</dt>
        <dd>{p.year}</dd>
        <dt className="sr-only">Layer</dt>
        <dd>{p.layer}</dd>
        {facts ? (
          <>
            <dt className="sr-only">Latest release</dt>
            <dd className="text-ink-3 lg:mt-3">v{facts.version}</dd>
          </>
        ) : null}
        {facts?.downloads ? (
          <>
            <dt className="sr-only">Downloads</dt>
            <dd className="text-ink-3">{compactNumber(facts.downloads)} downloads</dd>
          </>
        ) : null}
      </dl>

      <div className="flex min-w-0 flex-col gap-4">
        <h3
          id={`project-${p.slug}-title`}
          className="font-serif text-[clamp(2.5rem,4.5vw,3.25rem)] font-normal leading-none"
        >
          {p.name}
        </h3>
        <p className="font-mono text-sm text-accent">{p.tagline}</p>
        <p className="max-w-[62ch] text-pretty leading-[1.65] text-muted-foreground">
          {p.description}
        </p>
        <ul className="flex flex-wrap gap-2" aria-label={`${p.name} stack`}>
          {p.stack.map((t) => (
            <li key={t}>
              <Badge className="px-2.5 py-1">{t}</Badge>
            </li>
          ))}
        </ul>
        <div className="mt-1 flex flex-wrap items-center gap-x-6 gap-y-2">
          <ExternalLink href={p.href}>Repository</ExternalLink>
          {p.published ? (
            <ExternalLink href={p.published.href}>{p.published.label}</ExternalLink>
          ) : null}
          {p.product ? (
            <ExternalLink href={p.product.href}>{p.product.label}</ExternalLink>
          ) : null}
        </div>
      </div>

      <ProjectFigure
        project={p}
        n={`${index + 1}.1`}
        className="lg:col-start-2 lg:max-w-[30rem] xl:col-start-auto"
      />
    </article>
  );
}

export async function FeaturedProjects() {
  const facts = await Promise.all(
    projects.map((p) => (p.registry ? getPackageFacts(p.registry) : null))
  );

  return (
    <section id="work" aria-labelledby="work-title" className="py-section">
      <Container>
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="Selected work"
            titleId="work-title"
            title="Projects I've shipped"
            description="Production tooling and protocols across DeFi, infrastructure, and developer experience."
            layout="split"
            art={<ParticlePlate shape="stack" />}
          />
        </Reveal>

        <div className="mt-16 flex flex-col border-b border-border">
          {projects.map((p, i) => (
            <Reveal key={p.slug}>
              <ProjectRow project={p} index={i} facts={facts[i] ?? null} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
