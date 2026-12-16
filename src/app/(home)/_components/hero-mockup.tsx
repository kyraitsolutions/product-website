"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Bot, Brain, CheckCheck, Inbox, Sparkles, TrendingUp, Users } from "lucide-react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa6";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

/** The conversation the mockup plays, one bubble at a time, then loops. */
const SCRIPT = [
  { from: "lead", text: "Hi! Do you offer packages for a 20-person team?" },
  { from: "bot", text: "Yes! What's your monthly budget and when would you like to start?" },
  { from: "lead", text: "Around ₹50k, ideally this month." },
  { from: "bot", text: "Perfect — I've booked a call with our team for tomorrow at 11 am ✅" },
] as const;

const CHATS = [
  { name: "Priya Sharma", channel: "whatsapp", preview: "Around ₹50k, ideally…", active: true },
  { name: "Rahul Verma", channel: "instagram", preview: "Is there a free trial?" },
  { name: "Anita Desai", channel: "whatsapp", preview: "Thanks, got the brochure" },
  { name: "Website visitor", channel: "web", preview: "Pricing for agencies?" },
] as const;

/** Animated product preview for the home hero: a live WhatsApp chat being qualified by AI. */
export function HeroMockup() {
  const reduce = useReducedMotion();
  // Server and first client render both start at 0 (the server can't know the motion setting).
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduce) {
      // Reduced motion: show the finished conversation instead of playing it.
      const t = setTimeout(() => setStep(SCRIPT.length), 0);
      return () => clearTimeout(t);
    }
    const delay = step >= SCRIPT.length ? 5200 : step === 0 ? 900 : 1700;
    const t = setTimeout(() => setStep((s) => (s >= SCRIPT.length ? 0 : s + 1)), delay);
    return () => clearTimeout(t);
  }, [step, reduce]);

  const shown = SCRIPT.slice(0, step);
  const qualified = step >= 3;
  const typing = !reduce && step < SCRIPT.length;
  const nextFrom = SCRIPT[step]?.from;

  return (
    <div className="relative mx-auto w-full max-w-5xl" aria-label="Preview of the Kyra inbox qualifying a WhatsApp lead with AI" role="img">
      <div aria-hidden className="absolute -inset-x-10 -inset-y-8 -z-10 rounded-[40px] bg-gradient-to-tr from-ky-brand-500/25 via-ky-brand-300/10 to-amber-300/20 blur-3xl" />

      <div className="overflow-hidden rounded-[22px] border border-ky-border bg-ky-bg-surface shadow-[0_40px_80px_-30px_rgba(15,23,42,0.35)]">
        {/* window bar */}
        <div className="flex h-10 items-center gap-2 border-b border-ky-border bg-ky-bg-surface-sunken px-4">
          <span className="size-2.5 rounded-full bg-[#FF5F57]" />
          <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="size-2.5 rounded-full bg-[#28C840]" />
          <span className="mx-auto hidden h-6 w-72 items-center justify-center rounded-md bg-ky-bg-surface text-[11px] text-ky-text-secondary sm:flex">crm.kyraitsolutions.com/inbox</span>
        </div>

        <div className="grid min-h-[380px] grid-cols-1 md:grid-cols-[56px_220px_1fr] lg:grid-cols-[56px_240px_1fr_260px]">
          {/* app rail, like the dashboard sidebar */}
          <div className="hidden flex-col items-center gap-3 bg-ky-bg-sidebar py-4 md:flex">
            <span className="flex size-8 items-center justify-center rounded-lg bg-ky-primary font-ky-heading text-sm font-semibold text-white">K</span>
            {[Inbox, Users, Bot, TrendingUp].map((Icon, i) => (
              <span key={i} className={cn("flex size-8 items-center justify-center rounded-lg text-slate-400", i === 0 && "bg-white/10 text-white")}>
                <Icon className="size-4" />
              </span>
            ))}
          </div>

          {/* chat list */}
          <div className="hidden border-r border-ky-border md:block">
            <p className="px-4 pb-2 pt-4 font-ky-heading text-sm font-semibold text-ky-text">Inbox</p>
            <ul className="space-y-0.5 px-2">
              {CHATS.map((c) => (
                <li key={c.name} className={cn("flex items-center gap-2.5 rounded-lg px-2 py-2", "active" in c && c.active && "bg-ky-primary-subtle")}>
                  <span className="relative flex size-8 shrink-0 items-center justify-center rounded-full bg-ky-bg-surface-sunken text-[11px] font-semibold text-ky-text">
                    {c.name.split(" ").map((p) => p[0]).join("").slice(0, 2)}
                    <ChannelDot channel={c.channel} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-xs font-medium text-ky-text">{c.name}</span>
                    <span className="block truncate text-[11px] text-ky-text-secondary">{c.preview}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* conversation */}
          <div className="flex flex-col bg-ky-bg-canvas">
            <div className="flex items-center gap-2.5 border-b border-ky-border bg-ky-bg-surface px-4 py-3">
              <span className="relative flex size-8 items-center justify-center rounded-full bg-ky-bg-surface-sunken text-[11px] font-semibold text-ky-text">
                PS
                <ChannelDot channel="whatsapp" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold text-ky-text">Priya Sharma</span>
                <span className="block text-[11px] text-ky-success">● Online · WhatsApp</span>
              </span>
              <span className="hidden items-center gap-1 rounded-full bg-ky-primary-subtle px-2 py-1 text-[10px] font-semibold text-ky-primary-text sm:inline-flex">
                <Bot className="size-3" /> AI agent replying
              </span>
            </div>
            <div className="flex flex-1 flex-col justify-end gap-2.5 p-4">
              <AnimatePresence initial={false}>
                {shown.map((m) => (
                  <motion.div
                    key={m.text}
                    layout
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                    className={cn(
                      "max-w-[85%] rounded-2xl px-3.5 py-2 text-xs leading-5 shadow-sm",
                      m.from === "lead" ? "self-start rounded-bl-md bg-ky-bg-surface text-ky-text" : "self-end rounded-br-md bg-ky-primary text-ky-primary-foreground",
                    )}
                  >
                    {m.text}
                    {m.from === "bot" && <CheckCheck className="ml-1.5 inline size-3.5 opacity-80" />}
                  </motion.div>
                ))}
                {typing && step > 0 && (
                  <motion.div
                    key={`typing-${step}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className={cn("flex gap-1 rounded-2xl px-3 py-2.5", nextFrom === "lead" ? "self-start bg-ky-bg-surface" : "self-end bg-ky-primary-subtle")}
                  >
                    {[0, 1, 2].map((d) => (
                      <span key={d} className="size-1.5 animate-blink rounded-full bg-ky-text-secondary" style={{ animationDelay: `${d * 0.18}s` }} />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* AI summary */}
          <div className="hidden border-l border-ky-border bg-ky-bg-surface p-4 lg:block">
            <p className="flex items-center gap-1.5 font-ky-heading text-xs font-semibold text-ky-text">
              <Sparkles className="size-3.5 text-ky-primary-text" /> AI lead summary
            </p>
            <div className="mt-4">
              <div className="flex items-center justify-between text-[11px] text-ky-text-secondary">
                <span>Intent score</span>
                <motion.span key={String(qualified)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-semibold text-ky-text">
                  {qualified ? "92 / 100" : "—"}
                </motion.span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-ky-bg-surface-sunken">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-ky-brand-500 to-ky-brand-700"
                  animate={{ width: qualified ? "92%" : step >= 1 ? "35%" : "8%" }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
            <dl className="mt-5 space-y-3 text-[11px]">
              {[
                ["Need", "Team plan · 20 seats", step >= 1],
                ["Budget", "₹50,000 / month", step >= 3],
                ["Timeline", "This month", step >= 3],
                ["Next step", "Demo call · Tomorrow 11 am", step >= 4],
              ].map(([k, v, on]) => (
                <div key={k as string} className="flex justify-between gap-3">
                  <dt className="text-ky-text-secondary">{k}</dt>
                  <dd className={cn("text-right font-medium transition-all duration-500", on ? "text-ky-text" : "translate-x-1 text-transparent")}>
                    <span className={cn(!on && "rounded bg-ky-bg-surface-sunken")}>{v}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <AnimatePresence>
              {qualified && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-5 rounded-xl border border-ky-success/30 bg-ky-success-bg px-3 py-2 text-[11px] font-medium text-ky-success"
                >
                  Qualified · moved to “Hot leads”
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* floating cards */}
      <FloatingCard className="-left-24 top-28 hidden xl:flex" delay={0.6} icon={<Brain className="size-4" />} title="New lead" text="High intent detected" />
      <FloatingCard className="-right-20 bottom-16 hidden xl:flex" delay={0.9} icon={<TrendingUp className="size-4" />} title="Conversion rate" text="+30% this month" float="[animation-delay:1.5s]" />
    </div>
  );
}

function ChannelDot({ channel }: { channel: "whatsapp" | "instagram" | "web" }) {
  return (
    <span className="absolute -bottom-0.5 -right-0.5 flex size-3.5 items-center justify-center rounded-full bg-ky-bg-surface">
      {channel === "whatsapp" ? (
        <FaWhatsapp className="size-3 text-[#25D366]" />
      ) : channel === "instagram" ? (
        <FaInstagram className="size-3 text-[#E1306C]" />
      ) : (
        <span className="size-2 rounded-full bg-ky-info" />
      )}
    </span>
  );
}

function FloatingCard({ className, delay, icon, title, text, float }: { className?: string; delay: number; icon: React.ReactNode; title: string; text: string; float?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn("absolute z-10", className)}
    >
      <div className={cn("flex animate-float items-center gap-3 rounded-2xl border border-ky-border bg-ky-bg-surface-raised/90 p-3 pr-5 shadow-ky-xl backdrop-blur", float)}>
        <span className="flex size-9 items-center justify-center rounded-xl bg-ky-primary-subtle text-ky-primary-text">{icon}</span>
        <span>
          <span className="block text-xs font-semibold text-ky-text">{title}</span>
          <span className="block text-[11px] text-ky-text-secondary">{text}</span>
        </span>
      </div>
    </motion.div>
  );
}
