/**
 * Badge — the Tag / Chip primitive (tech-stack chips, eyebrow labels).
 * Field Notes chips are square (3px), mono, outlined in --rule-strong.
 * Variants: default | accent | outline.
 */
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-sm border px-2.5 py-0.5 font-mono text-xs leading-5 transition-colors duration-fast ease-out",
  {
    variants: {
      variant: {
        default: "border-rule bg-transparent text-ink-soft",
        accent: "border-accent/40 bg-accent/[0.06] text-accent",
        outline: "border-rule bg-transparent text-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
