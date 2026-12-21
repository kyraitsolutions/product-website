/**
 * Inline SVG illustrations used in place of a photo or screenshot that isn't ready yet.
 * Drawn with theme tokens (fill-ky-*), so they follow light and dark mode and need no request.
 * Text is abstract (rounded bars), so nothing reads as a fake claim.
 */

export type IllustrationKind = "chat-phone" | "team" | "dashboard";

/** Picks an illustration from the image path: WhatsApp heroes → phone, about/team → people, rest → app window. */
export function illustrationFor(src: string): IllustrationKind {
  if (/whatsapp/.test(src) && /hero/.test(src)) return "chat-phone";
  if (/team|about/.test(src)) return "team";
  return "dashboard";
}

export function Illustration({ kind, className }: { kind: IllustrationKind; className?: string }) {
  if (kind === "chat-phone") return <ChatPhone className={className} />;
  if (kind === "team") return <Team className={className} />;
  return <Dashboard className={className} />;
}

function ChatPhone({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 360" aria-hidden className={className}>
      {/* floating cards behind the phone */}
      <g className="fill-ky-bg-surface stroke-ky-border" strokeWidth="1.5">
        <rect x="40" y="70" width="120" height="64" rx="14" />
        <rect x="322" y="214" width="126" height="68" rx="14" />
      </g>
      <circle cx="66" cy="102" r="14" className="fill-ky-success/15" />
      <path d="M59 102l5 5 9-10" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="stroke-ky-success" />
      <rect x="88" y="92" width="56" height="8" rx="4" className="fill-ky-text/70" />
      <rect x="88" y="106" width="40" height="6" rx="3" className="fill-ky-text-disabled/60" />
      <rect x="338" y="230" width="44" height="8" rx="4" className="fill-ky-text/70" />
      <rect x="338" y="246" width="92" height="6" rx="3" className="fill-ky-text-disabled/60" />
      <rect x="338" y="258" width="70" height="6" rx="3" className="fill-ky-text-disabled/60" />
      <circle cx="420" cy="234" r="9" className="fill-ky-primary" />

      {/* phone */}
      <rect x="170" y="16" width="150" height="328" rx="26" className="fill-ky-text" />
      <rect x="178" y="24" width="134" height="312" rx="20" className="fill-ky-bg-canvas" />
      <rect x="178" y="24" width="134" height="48" rx="20" fill="#128C7E" />
      <rect x="178" y="52" width="134" height="20" fill="#128C7E" />
      <circle cx="198" cy="50" r="10" fill="#fff" opacity=".9" />
      <rect x="214" y="44" width="54" height="6" rx="3" fill="#fff" opacity=".95" />
      <rect x="214" y="54" width="34" height="5" rx="2.5" fill="#fff" opacity=".6" />

      {/* chat */}
      <rect x="188" y="84" width="84" height="30" rx="10" className="fill-ky-bg-surface stroke-ky-border" />
      <rect x="196" y="93" width="62" height="5" rx="2.5" className="fill-ky-text-disabled" />
      <rect x="196" y="102" width="44" height="5" rx="2.5" className="fill-ky-text-disabled" />

      <rect x="226" y="124" width="78" height="24" rx="10" fill="#D9FDD3" />
      <rect x="234" y="133" width="58" height="5" rx="2.5" fill="#5f8f58" opacity=".7" />

      <rect x="188" y="158" width="96" height="40" rx="10" className="fill-ky-bg-surface stroke-ky-border" />
      <rect x="196" y="167" width="74" height="5" rx="2.5" className="fill-ky-text-disabled" />
      <rect x="196" y="176" width="58" height="5" rx="2.5" className="fill-ky-text-disabled" />
      <rect x="196" y="185" width="40" height="5" rx="2.5" className="fill-ky-text-disabled" />
      {/* quick-reply buttons */}
      <g className="fill-ky-bg-surface stroke-ky-border">
        <rect x="188" y="204" width="96" height="20" rx="8" />
        <rect x="188" y="228" width="96" height="20" rx="8" />
      </g>
      <rect x="214" y="212" width="44" height="5" rx="2.5" fill="#128C7E" opacity=".8" />
      <rect x="220" y="236" width="32" height="5" rx="2.5" fill="#128C7E" opacity=".8" />

      <rect x="236" y="258" width="68" height="24" rx="10" fill="#D9FDD3" />
      <rect x="244" y="267" width="44" height="5" rx="2.5" fill="#5f8f58" opacity=".7" />

      {/* typing */}
      <rect x="188" y="292" width="40" height="20" rx="10" className="fill-ky-bg-surface stroke-ky-border" />
      <g className="fill-ky-text-disabled">
        <circle cx="199" cy="302" r="2.5" /><circle cx="208" cy="302" r="2.5" /><circle cx="217" cy="302" r="2.5" />
      </g>

      {/* sparkle */}
      <path d="M118 210l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" className="fill-ky-brand-400" />
      <path d="M366 92l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" className="fill-ky-brand-300" />
    </svg>
  );
}

function Person({ x, y, skin, hair, shirt, flip }: { x: number; y: number; skin: string; hair: string; shirt: string; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})${flip ? " scale(-1 1)" : ""}`}>
      <path d="M-34 96c0-30 15-46 34-46s34 16 34 46z" fill={shirt} />
      <rect x="-7" y="36" width="14" height="16" rx="5" fill={skin} />
      <circle cx="0" cy="20" r="22" fill={skin} />
      <path d="M-23 18c0-18 10-26 23-26s24 8 24 24c-8-6-18-8-30-6-6 1-12 4-17 8z" fill={hair} />
      <circle cx="-8" cy="22" r="2.2" fill="#1f2937" />
      <circle cx="8" cy="22" r="2.2" fill="#1f2937" />
      <path d="M-6 31c3 3 9 3 12 0" fill="none" stroke="#1f2937" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

function Team({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 360" aria-hidden className={className}>
      {/* board behind */}
      <rect x="120" y="40" width="240" height="120" rx="16" className="fill-ky-bg-surface stroke-ky-border" strokeWidth="1.5" />
      <g className="fill-ky-primary">
        <rect x="150" y="118" width="22" height="24" rx="4" opacity=".35" />
        <rect x="182" y="100" width="22" height="42" rx="4" opacity=".55" />
        <rect x="214" y="84" width="22" height="58" rx="4" opacity=".75" />
        <rect x="246" y="66" width="22" height="76" rx="4" />
      </g>
      <rect x="290" y="66" width="48" height="8" rx="4" className="fill-ky-text/70" />
      <rect x="290" y="82" width="36" height="6" rx="3" className="fill-ky-text-disabled/60" />
      <rect x="290" y="96" width="42" height="6" rx="3" className="fill-ky-text-disabled/60" />

      <Person x={110} y={170} skin="#F2C6A0" hair="#3b2a20" shirt="var(--ky-brand-500)" />
      <Person x={240} y={186} skin="#C98E63" hair="#1f1a17" shirt="#2563EB" />
      <Person x={370} y={170} skin="#E9B48A" hair="#7a4a2a" shirt="#16A34A" flip />

      {/* desk + laptop */}
      <rect x="40" y="268" width="400" height="16" rx="8" className="fill-ky-border-strong" />
      <path d="M196 268l8-44h72l8 44z" className="fill-ky-text" />
      <rect x="226" y="240" width="28" height="12" rx="3" className="fill-ky-brand-400" />
      <rect x="60" y="284" width="10" height="56" rx="4" className="fill-ky-border-strong" />
      <rect x="410" y="284" width="10" height="56" rx="4" className="fill-ky-border-strong" />

      {/* speech bubbles */}
      <rect x="20" y="96" width="70" height="34" rx="12" className="fill-ky-bg-surface stroke-ky-border" />
      <rect x="32" y="108" width="46" height="5" rx="2.5" className="fill-ky-text-disabled" />
      <rect x="32" y="117" width="30" height="5" rx="2.5" className="fill-ky-text-disabled" />
      <path d="M420 104l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" className="fill-ky-brand-400" />
    </svg>
  );
}

function Dashboard({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 360" aria-hidden className={className}>
      <rect x="30" y="30" width="420" height="300" rx="18" className="fill-ky-bg-surface stroke-ky-border" strokeWidth="1.5" />
      <circle cx="54" cy="52" r="5" fill="#f87171" /><circle cx="70" cy="52" r="5" fill="#fbbf24" /><circle cx="86" cy="52" r="5" fill="#34d399" />
      <rect x="30" y="72" width="420" height="1.5" className="fill-ky-border" />
      {/* sidebar */}
      <rect x="44" y="88" width="80" height="228" rx="10" className="fill-ky-bg-canvas" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x="56" y={104 + i * 26} width={i === 1 ? 56 : 48} height="8" rx="4" className={i === 1 ? "fill-ky-primary" : "fill-ky-text-disabled/50"} />
      ))}
      {/* stat cards */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={138 + i * 102} y="88" width="92" height="58" rx="10" className="fill-ky-bg-canvas" />
          <rect x={150 + i * 102} y="100" width="40" height="6" rx="3" className="fill-ky-text-disabled/60" />
          <rect x={150 + i * 102} y="114" width="54" height="12" rx="4" className="fill-ky-text/75" />
          <rect x={150 + i * 102} y="132" width="28" height="5" rx="2.5" className="fill-ky-success/70" />
        </g>
      ))}
      {/* chart */}
      <rect x="138" y="158" width="194" height="158" rx="10" className="fill-ky-bg-canvas" />
      <path d="M152 290 L184 262 L214 272 L246 230 L278 240 L316 192" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="stroke-ky-primary" />
      <path d="M152 290 L184 262 L214 272 L246 230 L278 240 L316 192 L316 302 L152 302z" className="fill-ky-primary/10" />
      {/* list */}
      <rect x="342" y="158" width="94" height="158" rx="10" className="fill-ky-bg-canvas" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <circle cx="358" cy={180 + i * 34} r="8" className={i === 0 ? "fill-ky-brand-300" : "fill-ky-border-strong"} />
          <rect x="372" y={175 + i * 34} width="52" height="5" rx="2.5" className="fill-ky-text/60" />
          <rect x="372" y={184 + i * 34} width="34" height="4" rx="2" className="fill-ky-text-disabled/60" />
        </g>
      ))}
      <path d="M440 18l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" className="fill-ky-brand-400" />
    </svg>
  );
}

/** Contact page banner: a support agent with a headset, surrounded by the ways to reach us. */
export function ContactIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 420" role="img" aria-label="A Kyra support specialist ready to help by chat, email, phone or in person" className={className}>
      {/* backdrop blob */}
      <path d="M262 28c92 0 196 52 214 140s-40 196-150 220-232-6-268-96S66 92 150 52c34-16 72-24 112-24z" className="fill-ky-primary-subtle" />
      <circle cx="262" cy="214" r="128" className="fill-ky-bg-surface" opacity=".7" />

      {/* agent */}
      <g transform="translate(262 150)">
        <path d="M-92 220c0-64 40-104 92-104s92 40 92 104z" className="fill-ky-primary" />
        <path d="M-26 118l26 34 26-34" fill="#fff" opacity=".9" />
        <rect x="-16" y="80" width="32" height="40" rx="12" fill="#E9B48A" />
        <circle cx="0" cy="40" r="56" fill="#F2C6A0" />
        <path d="M-58 36c-4-48 26-76 62-76s62 26 58 72c-14-22-40-34-70-32-20 1-38 14-50 36z" fill="#2b1d16" />
        <path d="M-58 36c-8 26-2 56 10 70-2-24 2-48 10-64z" fill="#2b1d16" />
        <circle cx="-20" cy="46" r="5" fill="#1f2937" />
        <circle cx="20" cy="46" r="5" fill="#1f2937" />
        <path d="M-14 68c8 8 20 8 28 0" fill="none" stroke="#1f2937" strokeWidth="4" strokeLinecap="round" />
        <circle cx="-34" cy="60" r="7" fill="#F4A6A6" opacity=".6" />
        <circle cx="34" cy="60" r="7" fill="#F4A6A6" opacity=".6" />
        {/* headset */}
        <path d="M-60 40c0-42 26-68 60-68s60 26 60 68" fill="none" strokeWidth="8" strokeLinecap="round" className="stroke-ky-text" />
        <rect x="-70" y="30" width="20" height="34" rx="9" className="fill-ky-text" />
        <rect x="50" y="30" width="20" height="34" rx="9" className="fill-ky-text" />
        <path d="M60 62c0 24-18 34-40 34" fill="none" strokeWidth="5" strokeLinecap="round" className="stroke-ky-text" />
        <circle cx="16" cy="96" r="7" className="fill-ky-brand-400" />
      </g>

      {/* chat card */}
      <g className="fill-ky-bg-surface stroke-ky-border" strokeWidth="1.5">
        <rect x="18" y="70" width="150" height="74" rx="16" />
        <rect x="360" y="52" width="140" height="64" rx="16" />
        <rect x="22" y="268" width="138" height="64" rx="16" />
        <rect x="370" y="262" width="132" height="70" rx="16" />
      </g>
      {/* chat */}
      <circle cx="44" cy="96" r="13" fill="#25D366" opacity=".18" />
      <path d="M37 96a7 7 0 1 1 3 5.6l-4 1 1-3.6A7 7 0 0 1 37 96z" fill="none" stroke="#16a34a" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="66" y="88" width="84" height="8" rx="4" className="fill-ky-text/70" />
      <rect x="66" y="102" width="60" height="6" rx="3" className="fill-ky-text-disabled/70" />
      <rect x="34" y="120" width="54" height="14" rx="7" className="fill-ky-primary" />
      <rect x="94" y="120" width="54" height="14" rx="7" className="fill-ky-bg-surface-sunken" />
      {/* email */}
      <rect x="378" y="70" width="34" height="26" rx="5" className="fill-ky-primary-subtle stroke-ky-primary" strokeWidth="2" />
      <path d="M380 73l15 12 15-12" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="stroke-ky-primary" />
      <rect x="422" y="74" width="62" height="7" rx="3.5" className="fill-ky-text/70" />
      <rect x="422" y="87" width="44" height="6" rx="3" className="fill-ky-text-disabled/70" />
      {/* phone */}
      <circle cx="52" cy="300" r="16" className="fill-ky-info/15" />
      <path d="M45 293c1 9 6 14 15 15l3-4-5-3-2 2c-3-1-5-3-6-6l2-2-3-5z" className="fill-ky-info" />
      <rect x="78" y="290" width="66" height="7" rx="3.5" className="fill-ky-text/70" />
      <rect x="78" y="304" width="46" height="6" rx="3" className="fill-ky-text-disabled/70" />
      {/* pin */}
      <path d="M402 278c-11 0-19 8-19 19 0 14 19 30 19 30s19-16 19-30c0-11-8-19-19-19z" className="fill-ky-primary" />
      <circle cx="402" cy="296" r="6.5" fill="#fff" />
      <rect x="432" y="286" width="56" height="7" rx="3.5" className="fill-ky-text/70" />
      <rect x="432" y="300" width="40" height="6" rx="3" className="fill-ky-text-disabled/70" />

      {/* sparkles + online dot */}
      <path d="M190 40l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" className="fill-ky-brand-400" />
      <path d="M340 370l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" className="fill-ky-brand-300" />
      <circle cx="338" cy="182" r="10" className="fill-ky-success stroke-ky-bg-surface" strokeWidth="4" />
    </svg>
  );
}
