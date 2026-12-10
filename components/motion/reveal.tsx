"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Reveal — fade + slide-up on scroll-into-view. Falls back to a plain element
 * (no animation) when the user prefers reduced motion. `as` keeps list markup
 * valid (`<Reveal as="li">` inside a <ul>/<ol>).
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

  if (reduce) {
    const Tag = as;
    return (
      <Tag className={className} {...props}>
        {children}
      </Tag>
    );
  }

  const MotionTag = motionTags[as] as typeof motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
      {...(props as React.ComponentProps<typeof motion.div>)}
    >
      {children}
    </MotionTag>
  );
}
