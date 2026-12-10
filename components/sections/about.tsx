import { site } from "@/content/site";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion/reveal";

export function About() {
  const { education } = site;

  return (
    <section id="about" aria-labelledby="about-title" className="py-section">
      <Container>
        <div className="grid items-end gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
          <Reveal className="flex flex-col gap-8">
            <SectionHeading
              index="05"
              eyebrow="About"
              titleId="about-title"
              title="Builder at the systems layer"
            />
            <p className="max-w-[62ch] text-pretty text-[1.0625rem] leading-[1.7] text-muted-foreground">
              {site.bio}
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <dl className="grid gap-8 border-t border-border pt-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <div className="flex flex-col gap-2">
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-3">
                  Education
                </dt>
                <dd className="font-medium text-foreground">{education.school}</dd>
                <dd className="text-sm text-muted-foreground">
                  {education.degree} ·{" "}
                  <span className="whitespace-nowrap">{education.period}</span>
                </dd>
              </div>
              <div className="flex flex-col gap-2">
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-adversary">
                  Now
                </dt>
                <dd className="text-pretty leading-relaxed text-foreground">{site.now}</dd>
                <dd className="font-mono text-xs text-muted-foreground">{site.location}</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
