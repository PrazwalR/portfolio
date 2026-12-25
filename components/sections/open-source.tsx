import { GitMerge, GitPullRequest } from "lucide-react";

import { additionalContributions, contributions } from "@/content/open-source";
import { Badge, Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion/reveal";
import { ParticlePlate } from "@/components/particles/particle-plate";

/** Render `code` spans inside content strings in mono, matching the resume. */
function withInlineCode(text: string) {
  return text.split("`").map((part, i) =>
    i % 2 === 1 ? (
      <code
        key={i}
        className="rounded-sm bg-muted px-1 py-px font-mono text-[0.85em] text-foreground"
      >
        {part}
      </code>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

const rowGrid =
  "grid gap-x-12 gap-y-5 border-t border-border py-9 lg:grid-cols-[7.5rem_minmax(0,17rem)_minmax(0,1fr)]";

export function OpenSource() {
  return (
    <section
      id="open-source"
      aria-labelledby="open-source-title"
      className="py-section"
    >
      <Container>
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Open source"
            titleId="open-source-title"
            title="Contributions upstream"
            description="Security-minded fixes and features across Ethereum tooling, DeFi cores, blockchain frameworks, and protocol infrastructure: hardening the systems other builders depend on."
            layout="split"
            art={<ParticlePlate shape="merge" plate="02" caption="branch, fix, merge upstream" />}
          />
        </Reveal>

        <ol className="mt-16 flex flex-col border-b border-border">
          {contributions.map((c, i) => (
            <Reveal as="li" key={c.repo} className={rowGrid}>
                <div className="flex flex-row flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-muted-foreground lg:flex-col">
                  <span className="text-accent">C.{String(i + 1).padStart(2, "0")}</span>
                  <span>{c.date}</span>
                </div>

                <div className="flex min-w-0 flex-col gap-1.5">
                  <h3 className="font-serif text-[2rem] font-normal leading-none">
                    {c.org}
                  </h3>
                  <span className="break-words font-mono text-xs text-muted-foreground">
                    {c.repo}
                  </span>
                  <span className="text-sm text-muted-foreground">{c.area}</span>
                </div>

                <div className="flex min-w-0 flex-col gap-4">
                  <p className="max-w-[68ch] text-pretty leading-[1.65] text-muted-foreground">
                    {withInlineCode(c.summary)}
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {c.focus.map((f) => (
                      <Badge key={f}>{f}</Badge>
                    ))}
                  </div>
                  <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
                    {c.prs.map((pr) => (
                      <li key={pr.href}>
                        <a
                          href={pr.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="link"
                          className="group/pr inline-flex items-center gap-1.5 font-mono text-[13px] text-foreground underline-offset-4 transition-colors duration-fast hover:text-accent hover:underline"
                        >
                          {pr.merged ? (
                            <GitMerge className="size-3.5 text-accent" aria-hidden />
                          ) : (
                            <GitPullRequest className="size-3.5 text-muted-foreground" aria-hidden />
                          )}
                          {pr.label}
                          {pr.merged ? (
                            <span className="text-xs text-accent">merged</span>
                          ) : null}
                          <span
                            aria-hidden
                            className="transition-transform duration-base ease-out group-hover/pr:-translate-y-0.5 group-hover/pr:translate-x-0.5"
                          >
                            ↗
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
            </Reveal>
          ))}

          <Reveal as="li" className={rowGrid}>
              <div className="font-mono text-xs text-accent">C.+</div>
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground lg:pt-1">
                Also contributed to
              </h3>
              <p className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px] text-foreground">
                {additionalContributions.map((org) => (
                  <span key={org}>{org}</span>
                ))}
              </p>
          </Reveal>
        </ol>
      </Container>
    </section>
  );
}
