"use client";

import { motion, type HTMLMotionProps } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

type Direction = "up" | "down" | "left" | "right" | "none";

const OFFSET: Record<Direction, { x?: number; y?: number }> = {
  up: { y: 24 },
  down: { y: -24 },
  left: { x: 32 },
  right: { x: -32 },
  none: {},
};

/**
 * Fades and slides its children in the first time they scroll into view. Use fade={false}
 * above the fold: the content is then visible in the first paint (only the slide animates),
 * which keeps the page's largest paint fast and text readable from the start.
 */
export function Reveal({
  direction = "up",
  delay = 0,
  duration = 0.6,
  fade = true,
  as = "div",
  ...props
}: HTMLMotionProps<"div"> & { direction?: Direction; delay?: number; duration?: number; fade?: boolean; as?: "div" | "section" | "li" }) {
  const Component = motion[as] as typeof motion.div;
  return (
    <Component
      initial={{ opacity: fade ? 0 : 1, ...OFFSET[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration, delay, ease: EASE }}
      {...props}
    />
  );
}

/** Parent for <StaggerItem>s: children animate in one after another. */
export function Stagger({ gap = 0.08, delay = 0, ...props }: HTMLMotionProps<"div"> & { gap?: number; delay?: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
      {...props}
    />
  );
}

export function StaggerItem(props: HTMLMotionProps<"div">) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
      }}
      {...props}
    />
  );
}
