import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

import { posts } from "@/content/blog";
import { SiteHeader } from "@/components/site-header";
import { ContactFooter } from "@/components/sections/contact-footer";
import { Container, HomeLink, SectionHeading } from "@/components/ui";
import { PostList } from "@/components/blog/post-list";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on Rust, DeFi, and building at the systems layer.",
  alternates: { types: { "application/rss+xml": "/blog/rss.xml" } },
};

export default function BlogIndexPage() {
  return (
    <>
      <SiteHeader />
      <main className="pb-16 pt-32">
      <Container>
        <HomeLink className="inline-flex items-center gap-1.5 rounded-sm font-mono text-xs text-muted-foreground transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
          <ArrowLeft className="size-3.5" />
          Home
        </HomeLink>

        <div className="mt-8">
          <SectionHeading
            as="h1"
            size="page"
            eyebrow="Writing"
            title="Blog"
            description="Notes on Rust, DeFi, and building at the systems layer."
          />
        </div>

        {posts.length === 0 ? (
          <p className="mt-16 border-y border-border py-8 font-mono text-sm text-muted-foreground">
            Posts are on the way.
          </p>
        ) : (
          <div className="mt-16">
            <PostList posts={posts} headingLevel="h2" />
          </div>
        )}
      </Container>
      </main>
      <ContactFooter />
    </>
  );
}
