import { ArrowUp, Github, Mail } from "lucide-react";

import { site } from "@/content/site";
import { Button, Container, SectionLabel } from "@/components/ui";
import { CopyButton } from "@/components/ui/copy-button";
import { Reveal } from "@/components/motion/reveal";
import { ParticlePlate } from "@/components/particles/particle-plate";

const textLinks = [
  { label: "X", href: site.socials.x },
  { label: "LinkedIn", href: site.socials.linkedin },
].filter((l) => Boolean(l.href));

export function ContactFooter() {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-title"
      className="relative border-t border-border bg-card"
    >
      <Container className="pt-section">
        <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:gap-16">
          <Reveal className="flex flex-col gap-6">
            <SectionLabel index="07">Contact</SectionLabel>
            <h2
              id="contact-title"
              className="text-balance font-serif text-[clamp(3rem,7vw,6rem)] font-normal leading-[0.98] tracking-[-0.015em]"
            >
              Let&apos;s build <em className="text-accent">something.</em>
            </h2>
            <p className="max-w-xl text-pretty text-[1.0625rem] leading-relaxed text-muted-foreground">
              Open to roles, collaborations, and interesting problems at the
              systems layer. The fastest way to reach me is email.
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <ParticlePlate shape="plane" plate="07" caption="lands in my inbox" />
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="min-h-12 font-mono text-sm font-bold">
              <a
                href={`mailto:${site.email.primary}`}
                data-magnetic
                data-btn
                data-cursor="link"
              >
                <span className="relative z-10 inline-flex items-center gap-2">
                  <Mail />
                  {site.email.primary}
                </span>
              </a>
            </Button>
            <CopyButton value={site.email.primary} label="email address" />
            <Button asChild size="lg" variant="outline" className="min-h-12">
              <a href={site.socials.github} target="_blank" rel="noopener noreferrer">
                <Github />
                GitHub
              </a>
            </Button>
            <div className="flex items-center gap-6 px-2">
              {textLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="group inline-flex items-center gap-1.5 font-mono text-[13px] text-foreground underline-offset-4 transition-colors hover:text-accent hover:underline"
                >
                  {l.label}
                  <span
                    aria-hidden
                    className="transition-transform duration-base ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-20 flex flex-col gap-4 border-t border-border py-7 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span className="text-sm font-bold text-foreground">
            <span className="text-accent">{"//"}</span> {site.name}
          </span>
          <span className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>
              Also:{" "}
              <a
                href={`mailto:${site.email.secondary}`}
                className="break-all underline-offset-4 transition-colors hover:text-accent hover:underline"
              >
                {site.email.secondary}
              </a>
            </span>
            <span>
              © {new Date().getFullYear()} · {site.location}
            </span>
            <a
              href="#top"
              data-cursor="link"
              className="group inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              Top
              <ArrowUp className="size-3.5 transition-transform duration-base ease-out group-hover:-translate-y-0.5" />
            </a>
          </span>
        </div>
      </Container>
    </footer>
  );
}
