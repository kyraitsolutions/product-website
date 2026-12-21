"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type Tab = { id: string; label: string; title: string; description: string; points: string[]; href: string };

/** How long each tab stays before the tour moves on. */
const STEP_MS = 6000;

/**
 * Product tour: tabs on the left switch the screenshot on the right.
 * It plays by itself: the active tab fills up, then the next one opens. It pauses while the pointer
 * or keyboard focus is on it and while it is off-screen, and stops for good once someone picks a tab.
 * Visitors who ask for reduced motion get the plain tabs. Images are stacked and cross-faded, so there
 * is no blank frame between them.
 */
export function ShowcaseTabs({ tabs, images }: { tabs: Tab[]; images: ReactNode[] }) {
  const [index, setIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { amount: 0.4 });
  const reduce = useReducedMotion();
  const tab = tabs[index];

  const playing = autoplay && !reduce;
  const paused = hovered || focused || !inView;
  const next = () => setIndex((i) => (i + 1) % tabs.length);

  return (
    <div
      ref={root}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocused(false); }}
      className="mt-14 grid items-center gap-10 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-14"
    >
      <div>
        <div role="tablist" aria-label="Product areas" className="ky-no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {tabs.map((t, i) => (
            <button
              key={t.id}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={i === index}
              aria-controls={i === index ? `panel-${t.id}` : undefined}
              onClick={() => { setIndex(i); setAutoplay(false); }}
              className={cn(
                "relative shrink-0 overflow-hidden rounded-full px-4 py-2 text-sm font-medium transition-colors",
                i === index ? "text-ky-primary-foreground" : "bg-ky-bg-surface-sunken text-ky-text-secondary hover:text-ky-text",
              )}
            >
              {i === index && <motion.span layoutId="showcase-pill" className="absolute inset-0 rounded-full bg-ky-primary" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
              {i === index && playing && (
                <span
                  key={index}
                  aria-hidden
                  onAnimationEnd={next}
                  style={{ animation: `ky-tab-progress ${STEP_MS}ms linear forwards`, animationPlayState: paused ? "paused" : "running" }}
                  className="absolute inset-0 origin-left rounded-full bg-white/20"
                />
              )}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab.id}
            id={`panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${tab.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="mt-8"
          >
            <h3 className="font-ky-heading text-2xl font-semibold text-ky-text">{tab.title}</h3>
            <p className="mt-3 leading-7 text-ky-text-secondary">{tab.description}</p>
            <ul className="mt-6 space-y-3">
              {tab.points.map((p, i) => (
                <motion.li
                  key={p}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.3 }}
                  className="flex items-center gap-3 text-sm text-ky-text"
                >
                  <span className="flex size-5 items-center justify-center rounded-full bg-ky-primary-subtle text-ky-primary-text">
                    <Check className="size-3.5" aria-hidden />
                  </span>
                  {p}
                </motion.li>
              ))}
            </ul>
            <Link href={tab.href} className="group mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-ky-primary-text">
              Explore {tab.label.toLowerCase()} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative">
        <div className="overflow-hidden rounded-ky-xl border border-ky-border bg-ky-bg-surface p-2 shadow-ky-xl">
          {/* All screenshots share one grid cell; only the active one is visible. */}
          <div className="grid overflow-hidden rounded-[16px]">
            {images.map((img, i) => (
              <motion.div
                key={tabs[i]?.id ?? i}
                aria-hidden={i !== index}
                initial={false}
                animate={i === index ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={cn("[grid-area:1/1]", i !== index && "pointer-events-none")}
              >
                {img}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
