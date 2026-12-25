import { achievements } from "@/content/achievements";
import { Badge, Container, SectionHeading } from "@/components/ui";
import { EventImage } from "@/components/ui/event-image";
import { Reveal } from "@/components/motion/reveal";
import { ParticlePlate } from "@/components/particles/particle-plate";
import { CornerMarks } from "@/components/figures/figure-frame";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="py-section"
    >
      <Container>
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Experience"
            titleId="experience-title"
            title="Hackathons, speaking & community"
            description="Wins, builds, and stage time from the Web3 trenches."
            layout="split"
            art={<ParticlePlate shape="trophy" plate="03" caption="5× hackathon winner" />}
          />
        </Reveal>

        <ol className="mt-16 flex flex-col border-b border-border">
          {achievements.map((a, i) => (
            <Reveal
              as="li"
              key={a.title}
              className="group grid gap-x-12 gap-y-6 border-t border-border py-10 lg:grid-cols-[7.5rem_minmax(0,1fr)_19rem] xl:grid-cols-[7.5rem_minmax(0,1fr)_22rem]"
            >
              <div className="flex flex-row flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-muted-foreground lg:flex-col">
                <span className="text-accent">E.{String(i + 1).padStart(2, "0")}</span>
                <span>{a.date}</span>
                <span>{a.kind}</span>
                {a.location ? <span>{a.location}</span> : null}
              </div>

              <div className="flex min-w-0 flex-col gap-3.5">
                <p className="font-mono text-[13px] text-accent">{a.event}</p>
                <h3 className="text-balance font-serif text-[clamp(1.75rem,3vw,2.25rem)] font-normal leading-[1.05]">
                  {a.title}
                </h3>
                <p className="max-w-[62ch] text-pretty leading-[1.65] text-muted-foreground">
                  {a.blurb}
                </p>

                {a.highlights && a.highlights.length > 0 ? (
                  <ul className="flex max-w-[62ch] flex-col gap-1.5">
                    {a.highlights.map((h) => (
                      <li
                        key={h}
                        className="grid grid-cols-[1.25rem_1fr] text-sm leading-relaxed text-muted-foreground"
                      >
                        <span aria-hidden className="font-mono text-accent">
                          —
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>
                ) : null}

                {a.tags && a.tags.length > 0 ? (
                  <div className="mt-1 flex flex-wrap gap-2">
                    {a.tags.map((t) => (
                      <Badge key={t}>{t}</Badge>
                    ))}
                  </div>
                ) : null}

                {a.images.length > 1 || a.href ? (
                  <div className="mt-1 flex flex-wrap items-center gap-x-6 gap-y-3">
                    {a.images.slice(1).map((src) => (
                      // extra images (certificates) open full size so they're readable
                      <a
                        key={src}
                        href={src}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="link"
                        aria-label={`Open full-size image: ${a.title}`}
                        className="overflow-hidden rounded-sm border border-border transition-colors hover:border-accent"
                      >
                        <EventImage
                          src={src}
                          alt={a.title}
                          fill={false}
                          width={80}
                          height={56}
                          className="h-14 w-20 object-cover"
                        />
                      </a>
                    ))}
                    {a.href ? (
                      <a
                        href={a.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="link"
                        className="group/link inline-flex items-center gap-1.5 font-mono text-[13px] text-foreground underline-offset-4 transition-colors hover:text-accent hover:underline"
                      >
                        View post
                        <span
                          aria-hidden
                          className="transition-transform duration-base ease-out group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                        >
                          ↗
                        </span>
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>

              <figure className="flex min-w-0 flex-col gap-2.5 md:max-w-md lg:max-w-none">
                <div className="relative aspect-[4/3] overflow-hidden border border-border bg-card">
                  <EventImage
                    src={a.images[0]}
                    alt={a.title}
                    sizes="(min-width: 1280px) 22rem, (min-width: 1024px) 19rem, (min-width: 768px) 28rem, 100vw"
                    className="absolute inset-0 h-full w-full object-cover saturate-[.88] transition-[transform,filter] duration-slow ease-out group-hover:scale-[1.03] group-hover:saturate-100"
                    style={a.imagePosition ? { objectPosition: a.imagePosition } : undefined}
                  />
                  <CornerMarks className="m-2" />
                </div>
                <figcaption className="font-mono text-[11px] leading-relaxed text-ink-3">
                  Fig. E.{i + 1} · {a.event}
                  {a.location && !a.event.includes(a.location) ? `, ${a.location}` : ""}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
