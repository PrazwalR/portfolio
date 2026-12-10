import { ArrowRight, Github, Linkedin } from "lucide-react";

import { site } from "@/content/site";
import { Button, Container } from "@/components/ui";
import { XLogo } from "@/components/ui/x-logo";
import { AnimatedName } from "@/components/hero/animated-name";
import { ThreatModel } from "@/components/figures/threat-model";

/** Splits the tagline so its closing phrase can be set in blue italic. */
function Tagline() {
  const { tagline, taglineEmphasis } = site;
  if (!tagline.endsWith(taglineEmphasis)) return <>{tagline}</>;
  return (
    <>
      {tagline.slice(0, -taglineEmphasis.length)}
      <em className="text-accent">{taglineEmphasis}</em>
    </>
  );
}

const socials = [
  { href: site.socials.github, label: "GitHub", icon: <Github /> },
  { href: site.socials.linkedin, label: "LinkedIn", icon: <Linkedin /> },
  { href: site.socials.x, label: "X", icon: <XLogo /> },
];

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-grid pt-16"
    >
      {/* the grid fades out toward the bottom edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background"
      />
      <Container className="relative pb-24 pt-20 sm:pt-24 lg:pb-28">
        <div className="grid items-center gap-x-16 gap-y-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,36rem)] xl:grid-cols-[minmax(0,1fr)_40rem]">
          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-muted-foreground">
              <span aria-hidden className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-live/60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-live" />
              </span>
              <span className="text-foreground">{site.status}</span>
              <span aria-hidden className="text-ink-3">
                /
              </span>
              {site.location}
            </p>

            <h1
              id="hero-title"
              className="mt-7 text-balance text-[clamp(3.25rem,7vw,6rem)] font-semibold leading-[0.98] tracking-[-0.035em]"
            >
              <AnimatedName text={site.name} />
            </h1>
            <p className="mt-5 font-mono text-base text-accent">{site.role}</p>

            <p className="mt-8 max-w-[34rem] text-pretty font-serif text-[clamp(1.75rem,3.2vw,2.625rem)] leading-[1.14] text-foreground">
              <Tagline />
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="min-h-12">
                <a href="#work" data-magnetic data-btn data-cursor="link">
                  <span className="relative z-10 inline-flex items-center gap-2">
                    View work
                    <ArrowRight />
                  </span>
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="min-h-12">
                <a
                  href={site.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-magnetic
                  data-btn
                  data-cursor="link"
                >
                  <span className="relative z-10">Résumé</span>
                </a>
              </Button>
              <div className="flex items-center sm:ml-1">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    data-cursor="link"
                    className="inline-flex size-12 items-center justify-center rounded text-muted-foreground transition-colors duration-fast hover:text-accent [&_svg]:size-5"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <ThreatModel />
        </div>
      </Container>
    </section>
  );
}
