/**
 * SectionHeading — the Field Notes section label ("01 —— SELECTED WORK"),
 * a serif display title, and an optional description.
 *
 * `layout="split"` sets the description to the right of the title on wide
 * screens (the Selected Work treatment); `stacked` keeps it underneath.
 * Passing `art` (a section plate) puts it in the right-hand column on wide
 * screens, with the description under the title, and below the heading on
 * narrow ones.
 * Renders a semantic <h2> by default; pass `as="h1"` on standalone pages
 * (e.g. /blog) that have no other h1. The homepage's h1 is the hero name.
 */
import * as React from "react";

import { cn } from "@/lib/utils";

interface SectionHeadingProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  eyebrow?: string;
  /** section number shown before the eyebrow, e.g. "01" */
  index?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  titleId?: string;
  align?: "left" | "center";
  layout?: "stacked" | "split";
  /** "display" for the big section titles, "page" for standalone page titles */
  size?: "display" | "page";
  as?: "h1" | "h2";
  /** a plate shown beside the heading, e.g. <ParticlePlate /> */
  art?: React.ReactNode;
}

function SectionLabel({
  index,
  children,
  className,
}: {
  index?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 font-mono text-[13px] uppercase tracking-[0.2em] text-accent",
        className
      )}
    >
      {index ? (
        <span aria-hidden className="tabular-nums text-ink-3">
          {index}
        </span>
      ) : null}
      <span aria-hidden className="block h-px w-6 bg-accent" />
      {children}
    </span>
  );
}

function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  titleId,
  align = "left",
  layout = "stacked",
  size = "display",
  as: Heading = "h2",
  art,
  className,
  ...props
}: SectionHeadingProps) {
  const split = layout === "split" && align === "left" && !art;

  const heading = (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        !art && className
      )}
      {...(art ? {} : props)}
    >
      {eyebrow ? <SectionLabel index={index}>{eyebrow}</SectionLabel> : null}
      <div
        className={cn(
          "flex flex-col gap-5",
          split && "lg:flex-row lg:items-end lg:justify-between lg:gap-10"
        )}
      >
        <Heading
          id={titleId}
          className={cn(
            "max-w-4xl text-balance font-serif font-normal text-foreground",
            size === "display"
              ? "text-[clamp(2.5rem,5vw,4rem)]"
              : "text-[clamp(2.75rem,6vw,4.5rem)]",
            // after the size: tailwind-merge drops a leading-* that precedes a text-* size
            "leading-[1.02] tracking-[-0.01em]"
          )}
        >
          {title}
        </Heading>
        {description ? (
          <p
            className={cn(
              "text-pretty text-base leading-relaxed text-muted-foreground",
              split ? "max-w-[27.5rem] lg:pb-2" : "max-w-2xl"
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );

  if (!art) return heading;

  return (
    <div
      className={cn(
        "grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:items-end lg:gap-16",
        className
      )}
      {...props}
    >
      {heading}
      {art}
    </div>
  );
}

export { SectionHeading, SectionLabel };
