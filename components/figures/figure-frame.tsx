"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Signal-blue corner brackets, the plate mark used on every figure. */
export function CornerMarks({ className }: { className?: string }) {
  const mark = "pointer-events-none absolute size-3 border-accent";
  return (
    <span aria-hidden className={cn("pointer-events-none absolute inset-0", className)}>
      <span className={cn(mark, "left-0 top-0 border-l-[1.5px] border-t-[1.5px]")} />
      <span className={cn(mark, "right-0 top-0 border-r-[1.5px] border-t-[1.5px]")} />
      <span className={cn(mark, "bottom-0 right-0 border-b-[1.5px] border-r-[1.5px]")} />
      <span className={cn(mark, "bottom-0 left-0 border-b-[1.5px] border-l-[1.5px]")} />
    </span>
  );
}

function basename(path: string) {
  return path.split("/").pop() ?? path;
}

/**
 * A numbered figure: blueprint-grid plate with corner marks, then a ruled
 * caption ("Fig. 1.1 · …") and the file its numbers come from.
 *
 * Strokes marked `.draw-in` (with pathLength={1}) draw themselves the first
 * time the figure scrolls into view. Figures already on screen at load, and
 * reduced-motion visitors, see them drawn from the start.
 */
export function FigureFrame({
  n,
  caption,
  source,
  illustrative,
  children,
  className,
  plateClassName,
}: {
  n: string;
  caption: ReactNode;
  source?: string;
  illustrative?: boolean;
  children: ReactNode;
  className?: string;
  plateClassName?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState<"pending" | "out" | "in">("pending");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return;

    setInView("out");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView("in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure
      ref={ref}
      data-inview={inView === "pending" ? undefined : inView === "in"}
      className={cn("flex min-w-0 flex-col gap-3.5", className)}
    >
      <div
        className={cn(
          "relative overflow-hidden border border-border bg-card bg-grid-fine",
          plateClassName
        )}
      >
        <CornerMarks />
        {children}
      </div>
      <figcaption className="flex flex-col gap-1 border-t border-border pt-3 font-mono text-xs leading-relaxed text-muted-foreground">
        <span className="text-pretty">
          <span className="text-foreground">Fig. {n}</span> · {caption}
        </span>
        {source ? (
          <span className="text-ink-3" title={source}>
            {illustrative ? "illustrative · " : "src · "}
            {basename(source)}
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
