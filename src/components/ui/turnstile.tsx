"use client";

import { useEffect, useRef } from "react";

// Cloudflare Turnstile: tells people from bots, usually without the visitor doing anything (it only
// shows a box when it is unsure). Shown only when NEXT_PUBLIC_TURNSTILE_SITE_KEY is set; the
// matching TURNSTILE_SECRET_KEY checks the answer in /api/lead.

type TTurnstile = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id: string) => void;
};

declare global {
  interface Window { turnstile?: TTurnstile }
}

const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
export const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

let loading: Promise<void> | null = null;
function loadScript() {
  if (window.turnstile) return Promise.resolve();
  loading ??= new Promise<void>((resolve, reject) => {
    const el = document.createElement("script");
    el.src = SCRIPT_SRC;
    el.async = true;
    el.onload = () => resolve();
    el.onerror = () => {
      loading = null;
      reject(new Error("Turnstile didn't load"));
    };
    document.head.appendChild(el);
  });
  return loading;
}

/** Renders the check and reports its token (empty when expired). `resetKey` changes → a fresh check. */
export function Turnstile({ onToken, resetKey = 0, className }: { onToken: (token: string) => void; resetKey?: number; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const report = useRef(onToken);
  useEffect(() => {
    report.current = onToken;
  }, [onToken]);

  useEffect(() => {
    if (!turnstileSiteKey || !box.current) return;
    let live = true;
    loadScript()
      .then(() => {
        if (!live || !box.current || !window.turnstile || widget.current) return;
        widget.current = window.turnstile.render(box.current, {
          sitekey: turnstileSiteKey,
          appearance: "interaction-only",
          "refresh-expired": "auto",
          callback: (token: string) => report.current(token),
          "expired-callback": () => report.current(""),
          "error-callback": () => report.current(""),
        });
      })
      .catch(() => report.current(""));
    return () => {
      live = false;
      if (widget.current && window.turnstile) window.turnstile.remove(widget.current);
      widget.current = null;
    };
  }, []);

  useEffect(() => {
    if (resetKey && widget.current && window.turnstile) {
      report.current("");
      window.turnstile.reset(widget.current);
    }
  }, [resetKey]);

  if (!turnstileSiteKey) return null;
  return <div ref={box} className={className} />;
}
