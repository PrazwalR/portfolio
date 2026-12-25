import { skills } from "@/content/skills";
import { Badge, Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion/reveal";
import { ParticlePlate } from "@/components/particles/particle-plate";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-section">
      <Container>
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Toolbox"
            titleId="skills-title"
            title="Skills & technologies"
            description="What I reach for, grouped the way my résumé groups it. New stacks get picked up as the work demands."
            layout="split"
            art={<ParticlePlate shape="terminal" plate="04" caption="the toolbox" />}
          />
        </Reveal>

        <ul className="mt-16 flex flex-col border-b border-border">
          {skills.map((group, i) => (
            <Reveal
              as="li"
              key={group.label}
              className="grid gap-x-12 gap-y-4 border-t border-border py-8 lg:grid-cols-[7.5rem_minmax(0,17rem)_minmax(0,1fr)]"
            >
              <span className="font-mono text-xs text-accent">
                S.{String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="flex items-baseline gap-3">
                <span className="font-serif text-[1.75rem] font-normal leading-none">
                  {group.label}
                </span>
                <span className="font-mono text-xs tabular-nums text-ink-3">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </h3>
              <ul className="flex flex-wrap gap-2" aria-label={group.label}>
                {group.items.map((item) => (
                  <li key={item}>
                    <Badge className="px-2.5 py-1 hover:border-accent/60 hover:text-accent">
                      {item}
                    </Badge>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
