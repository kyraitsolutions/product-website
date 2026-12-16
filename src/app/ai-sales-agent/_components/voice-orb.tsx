"use client";

import { motion, useReducedMotion } from "motion/react";
import { Phone } from "lucide-react";

/** Animated "AI on a call" visual: pulsing rings and a live voice waveform. */
export function VoiceOrb() {
  const reduce = useReducedMotion();
  const bars = [0.4, 0.7, 1, 0.6, 0.9, 0.5, 0.8, 0.45, 0.75, 0.55, 0.95, 0.6];
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[380px] items-center justify-center" aria-hidden>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="absolute inset-0 rounded-full border border-ky-primary-subtle-border bg-ky-primary-subtle/40"
          animate={reduce ? undefined : { scale: [0.55, 1], opacity: [0.9, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: i, ease: "easeOut" }}
          style={{ scale: 0.55 + i * 0.15 }}
        />
      ))}
      <div className="relative flex size-48 flex-col items-center justify-center gap-4 rounded-full bg-ky-bg-sidebar shadow-[0_30px_60px_-20px_var(--ky-brand-700)]">
        <span className="flex size-12 items-center justify-center rounded-full bg-ky-primary text-white"><Phone className="size-5" /></span>
        <div className="flex h-8 items-center gap-1">
          {bars.map((h, i) => (
            <motion.span
              key={i}
              className="w-1 rounded-full bg-ky-brand-300"
              initial={{ height: 8 }}
              animate={reduce ? { height: h * 24 } : { height: [8, h * 30, 8] }}
              transition={{ duration: 0.9 + (i % 4) * 0.15, repeat: Infinity, delay: i * 0.06, ease: "easeInOut" }}
            />
          ))}
        </div>
        <span className="text-[11px] font-medium text-slate-300">AI agent on call · 00:42</span>
      </div>
    </div>
  );
}
