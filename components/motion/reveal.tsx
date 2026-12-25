"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Reveal — fade + slide-up on scroll-into-view. Under reduced motion the
 * content appears at once, with no movement. `as` keeps list markup valid
 * (`<Reveal as="li">` inside a <ul>/<ol>).
 *
 * The markup is the same either way: the server cannot know the visitor's
 * motion preference, and it renders the hidden starting style. Swapping in a
 * plain element on the client left that style in place (React does not patch
 * attributes after a hydration mismatch), so reduced-motion visitors saw
 * nothing. Only the transition changes.
 */
type RevealTag = "div" | "li" | "article";

interface RevealProps extends React.HTMLAttributes<HTMLElement> {
  delay?: number;
  as?: RevealTag;
}

const motionTags = {
  div: motion.div,
  li: motion.li,
  article: motion.article,
} as const;

export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
  ...props
}: RevealProps) {
  const reduce = useReducedMotion();
  const MotionTag = motionTags[as] as typeof motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={
        reduce ? { duration: 0 } : { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }
      }
      {...(props as React.ComponentProps<typeof motion.div>)}
    >
      {children}
    </MotionTag>
  );
}
