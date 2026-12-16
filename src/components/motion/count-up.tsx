"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/**
 * Counts a number up when it scrolls into view. Takes the display text ("10,000+", "99.9%",
 * "3x", "5 min") and animates only its numeric part, keeping the rest as written.
 */
export function CountUp({ value, duration = 1.6 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/[\d,.]+/);
    if (!el || !inView || reduce || !match) return;
    const raw = match[0];
    const target = Number(raw.replace(/,/g, ""));
    if (!Number.isFinite(target)) return;
    const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
    const [before, after] = [value.slice(0, match.index), value.slice((match.index ?? 0) + raw.length)];
    const controls = animate(0, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (n) => {
        const text = n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: raw.includes(",") });
        el.textContent = `${before}${text}${after}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value, duration]);

  // Server HTML shows the final value, so the number is right without JavaScript and for search engines.
  return <span ref={ref}>{value}</span>;
}
