import Link from "next/link";

import type { Post } from "@/content/blog";
import { Badge } from "@/components/ui";
import { Reveal } from "@/components/motion/reveal";

/** "2026-11-21" → "21 Nov 2026", in UTC so the day never shifts. */
export function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

/**
 * Ruled index of posts: date and number on the left, serif title, excerpt
 * and tags. The whole row is the link (via the title's ::after).
 */
export function PostList({
  posts,
  total = posts.length,
  headingLevel = "h3",
}: {
  posts: Post[];
  /** how many posts exist in all, so numbering stays stable on a partial list */
  total?: number;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <ol className="flex flex-col border-b border-border">
      {posts.map((post, i) => (
        <Reveal
          as="li"
          key={post.slug}
          className="group relative grid gap-x-12 gap-y-3 border-t border-border py-8 transition-colors duration-base hover:bg-card/60 lg:grid-cols-[7.5rem_minmax(0,1fr)_auto]"
        >
          <div className="flex flex-row flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-muted-foreground lg:flex-col lg:pt-1.5">
            <span className="text-accent">N.{String(total - i).padStart(2, "0")}</span>
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          </div>
          <div className="flex min-w-0 flex-col gap-3">
            <Heading className="text-balance font-serif text-[clamp(1.625rem,2.6vw,2.125rem)] font-normal leading-[1.08] transition-colors duration-base group-hover:text-accent">
              <Link
                href={`/blog/${post.slug}`}
                className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-ring"
              >
                {post.title}
              </Link>
            </Heading>
            <p className="max-w-[68ch] text-pretty leading-relaxed text-muted-foreground">
              {post.excerpt}
            </p>
            {post.tags?.length ? (
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            ) : null}
          </div>
          <span
            aria-hidden
            className="hidden self-start font-mono text-[13px] text-muted-foreground transition-[color,transform] duration-base ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent lg:block lg:pt-1.5"
          >
            Read ↗
          </span>
        </Reveal>
      ))}
    </ol>
  );
}
