/**
 * Fig. 0 — the threat model of the work. One row per project: its layer, the
 * system (a node with a signal-blue boundary), and the adversarial input it
 * is built to survive, drawn as an amber dashed arrow whose dashes drift into
 * the boundary (static under reduced motion).
 *
 * Built from content/projects.ts in HTML rather than a fixed-size SVG so it
 * reflows on narrow screens and keeps real, selectable text. Each row links
 * to the project's entry under Selected Work.
 */
import { projects } from "@/content/projects";
import { SITE_URL } from "@/content/site";
import { FigureFrame } from "@/components/figures/figure-frame";

function ThreatArrow() {
  return (
    <span aria-hidden className="relative block h-2.5 w-full">
      <span className="threat-line absolute left-2 right-0 top-1/2 -translate-y-1/2 group-hover:[animation-duration:0.7s]" />
      <span className="absolute left-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 bg-adversary [clip-path:polygon(0_50%,100%_0,100%_100%)]" />
    </span>
  );
}

export function ThreatModel({ className }: { className?: string }) {
  return (
    <FigureFrame
      n="0"
      caption="Four systems, and the failure each one is built to survive."
      className={className}
      plateClassName="[background-size:32px_32px]"
    >
      <div className="px-4 pb-4 pt-5 sm:px-6 sm:pb-5">
        <div className="flex items-baseline justify-between gap-4 border-b border-border pb-3 font-mono text-[11px] tracking-[0.14em] text-muted-foreground">
          <span>FIG. 0 · THREAT MODEL OF THE WORK</span>
          <span className="hidden text-ink-3 sm:inline">PLATE 00</span>
        </div>

        <div
          aria-hidden
          className="hidden grid-cols-[4.75rem_11.875rem_1fr] pb-1 pt-5 font-mono text-[10px] tracking-[0.12em] text-ink-3 sm:grid"
        >
          <span>LAYER</span>
          <span>SYSTEM</span>
          <span className="text-right">ADVERSARIAL INPUT</span>
        </div>

        <ol aria-label="Projects and the adversarial input each is built to survive">
          {projects.map((p) => (
            <li
              key={p.slug}
              className="border-t border-dashed border-border first:border-t-0 sm:first:border-t-0"
            >
              <a
                href={`#project-${p.slug}`}
                data-cursor="link"
                className="group grid grid-cols-[minmax(0,8.25rem)_minmax(0,1fr)] items-center gap-y-2 py-3.5 focus-visible:outline-offset-4 sm:grid-cols-[4.75rem_11.875rem_minmax(0,1fr)] sm:gap-y-0 sm:py-4"
              >
                <span className="col-span-2 font-mono text-[10px] tracking-[0.1em] text-ink-3 sm:col-span-1">
                  {p.layer.toUpperCase()}
                </span>

                <span className="flex min-h-[3.75rem] flex-col justify-center gap-0.5 rounded-[2px] border-[1.5px] border-accent bg-background px-3 py-2 transition-colors duration-base group-hover:bg-accent/10 sm:px-4">
                  <span className="font-serif text-[1.375rem] leading-none text-foreground transition-colors duration-base group-hover:text-accent sm:text-[1.625rem]">
                    {p.name}
                  </span>
                  <span className="font-mono text-[9.5px] uppercase leading-tight tracking-[0.08em] text-muted-foreground">
                    {p.kind}
                  </span>
                </span>

                <span className="relative flex min-w-0 flex-col justify-center gap-1.5 self-stretch pl-6 sm:pl-[1.5625rem]">
                  {/* the system boundary */}
                  <span
                    aria-hidden
                    className="absolute -bottom-1 -top-1 left-[0.6875rem] w-[3px] bg-accent sm:left-[1.125rem]"
                  />
                  <span className="text-right font-mono text-[10px] uppercase leading-snug tracking-[0.03em] text-adversary sm:text-[10.5px] sm:tracking-[0.08em]">
                    {p.threat.name}
                  </span>
                  <ThreatArrow />
                  <span className="text-pretty text-right text-xs leading-snug text-muted-foreground sm:text-[12.5px]">
                    {p.threat.answer}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ol>

        <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-3 font-mono text-[10px] text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden className="h-3 w-[3px] bg-accent" />
            system boundary
          </span>
          <span className="inline-flex items-center gap-2">
            <span aria-hidden className="threat-line block w-7 [animation:none]" />
            adversarial input
          </span>
          <span className="ml-auto tracking-[0.12em] text-ink-3">
            {new URL(SITE_URL).hostname.toUpperCase()}
          </span>
        </div>
      </div>
    </FigureFrame>
  );
}
