import Image from "next/image";

import { site } from "@/content/site";
import { achievements } from "@/content/achievements";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion/reveal";
import { CornerMarks } from "@/components/figures/figure-frame";

/** The field photo is the workshop talk listed under Experience. */
const talk = achievements.find((a) => a.kind === "Speaking");
const photoCaption = talk
  ? `${talk.title.charAt(0)}${talk.title.slice(1).toLowerCase()}, ${talk.event}, ${talk.date}.`
  : site.location;

export function About() {
  const { education } = site;

  return (
    <section id="about" aria-labelledby="about-title" className="py-section">
      <Container>
        <div className="grid items-start gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,27.5rem)_minmax(0,1fr)]">
          <Reveal>
            <figure className="group flex flex-col gap-3.5">
              <div className="relative overflow-hidden border border-border bg-card bg-grid-fine px-6 pt-6">
                <CornerMarks />
                <span className="absolute left-4 top-4 z-10 font-mono text-[10px] tracking-[0.14em] text-ink-3">
                  FIELD PHOTO
                </span>
                <Image
                  src="/prazwal-speaker-cutout.png"
                  alt={`${site.name} speaking at a workshop`}
                  width={1800}
                  height={1241}
                  sizes="(min-width: 1024px) 27.5rem, 100vw"
                  className="field-photo relative h-auto w-full object-contain object-bottom group-hover:scale-[1.015]"
                />
              </div>
              <figcaption className="border-t border-border pt-3 font-mono text-xs leading-relaxed text-muted-foreground">
                <span className="text-foreground">Fig. 5</span> · {photoCaption}
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.05} className="flex flex-col gap-10">
            <SectionHeading
              index="05"
              eyebrow="About"
              titleId="about-title"
              title="Builder at the systems layer"
            />
            <p className="max-w-[62ch] text-pretty text-[1.0625rem] leading-[1.7] text-muted-foreground">
              {site.bio}
            </p>

            <dl className="grid gap-8 border-t border-border pt-8 sm:grid-cols-2 sm:gap-10">
              <div className="flex flex-col gap-2">
                <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-3">
                  Education
                </dt>
                <dd className="font-medium text-foreground">{education.school}</dd>
                <dd className="text-sm text-muted-foreground">
                  {education.degree} · {education.period}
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
