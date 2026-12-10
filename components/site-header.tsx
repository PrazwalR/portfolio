"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { nav, site } from "@/content/site";
import { Container, HomeLink } from "@/components/ui";
import { ThemeToggle } from "@/components/ui/theme-toggle";

/**
 * Nav items are homepage section anchors ("#work"). Prefix with "/" so they
 * resolve correctly from any route (e.g. a blog post) — Next.js Link handles
 * same-page hash scroll and cross-page navigate-then-scroll for "/#work"
 * automatically, without a full reload when already on "/".
 */
function sectionHref(href: string) {
  return href.startsWith("#") ? `/${href}` : href;
}

/**
 * Sticky top nav, ruled at the bottom like the rest of the page. Collapses to
 * a panel on mobile. On the homepage it tracks which section is in view and
 * slides a 1px signal-blue rule under that link (scroll-spy).
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const pathname = usePathname();
  const reduce = useReducedMotion();

  useEffect(() => {
    const sections =
      pathname === "/"
        ? nav
            .map((item) => document.getElementById(item.href.slice(1)))
            .filter((el): el is HTMLElement => el !== null)
        : [];

    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (!sections.length) return setActive(null);
      // the last section whose top has passed ~35% of the viewport wins;
      // at the very bottom the final section (contact) is always active
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const el of sections) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      }
      setActive(atBottom ? sections[sections.length - 1].id : current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-border transition-colors duration-base ease-out",
        scrolled || open
          ? "bg-background/85 backdrop-blur-md"
          : "bg-background/60 backdrop-blur-sm"
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <HomeLink
          className="shrink-0 rounded-sm font-mono text-sm font-bold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          onClick={() => setOpen(false)}
        >
          <span className="text-accent">{"//"}</span> {site.name}
        </HomeLink>

        <nav
          aria-label="Primary"
          className="hidden items-center md:flex"
        >
          {nav.map((item) => {
            const isActive = active === item.href.slice(1);
            return (
              <Link
                key={item.href}
                href={sectionHref(item.href)}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "relative px-3 py-2 text-sm transition-colors duration-fast hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:px-3.5",
                  isActive ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active"
                    aria-hidden
                    className="absolute inset-x-3 -bottom-px h-px bg-accent lg:inset-x-3.5"
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 36 }
                    }
                  />
                ) : null}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={site.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 items-center rounded border border-rule px-3.5 font-mono text-[13px] text-foreground transition-colors duration-fast hover:border-accent hover:text-accent md:inline-flex"
          >
            Résumé
          </a>
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </Container>

      {open ? (
        <Container className="md:hidden">
          <nav
            aria-label="Mobile"
            className="flex flex-col gap-1 border-t border-border py-3"
          >
            <HomeLink
              onClick={() => setOpen(false)}
              className="rounded px-2 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
            >
              Home
            </HomeLink>
            {nav.map((item) => (
              <Link
                key={item.href}
                href={sectionHref(item.href)}
                onClick={() => setOpen(false)}
                className="rounded px-2 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={site.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex h-11 items-center justify-center rounded border border-rule font-mono text-[13px] text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Résumé
            </a>
          </nav>
        </Container>
      ) : null}
    </header>
  );
}
