import Link from "next/link";

import { posts } from "@/content/blog";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/motion/reveal";
import { ParticlePlate } from "@/components/particles/particle-plate";
import { PostList } from "@/components/blog/post-list";

export function Blog() {
  return (
    <section id="blog" aria-labelledby="blog-title" className="py-section">
      <Container>
        <Reveal>
          <SectionHeading
            index="06"
            eyebrow="Writing"
            titleId="blog-title"
            title="From the blog"
            description="Notes on Rust, DeFi, and building at the systems layer."
            layout="split"
            art={<ParticlePlate shape="pilcrow" plate="06" caption="field notes, long form" />}
          />
        </Reveal>

        {posts.length === 0 ? (
          <p className="mt-16 border-y border-border py-8 font-mono text-sm text-muted-foreground">
            Posts are on the way.
          </p>
        ) : (
          <>
            <div className="mt-16">
              <PostList posts={posts.slice(0, 3)} total={posts.length} />
            </div>
            {posts.length > 3 ? (
              <Link
                href="/blog"
                className="group mt-8 inline-flex items-center gap-1.5 font-mono text-[13px] text-foreground underline-offset-4 transition-colors hover:text-accent hover:underline"
              >
                All writing ({posts.length})
                <span
                  aria-hidden
                  className="transition-transform duration-base ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </Link>
            ) : null}
          </>
        )}
      </Container>
    </section>
  );
}
