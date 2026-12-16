import { Globe, Mail, FileText, Webhook } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTelegram, FaWhatsapp } from "react-icons/fa6";
import type { ReactNode } from "react";

import { homeData } from "../data";

const ICONS: Record<string, ReactNode> = {
  WhatsApp: <FaWhatsapp className="size-5 text-[#25D366]" />,
  Instagram: <FaInstagram className="size-5 text-[#E1306C]" />,
  Facebook: <FaFacebookF className="size-5 text-[#1877F2]" />,
  Telegram: <FaTelegram className="size-5 text-[#229ED9]" />,
  "Website chat": <Globe className="size-5 text-ky-info" />,
  Email: <Mail className="size-5 text-ky-warning" />,
  "Lead forms": <FileText className="size-5 text-ky-primary-text" />,
  Webhooks: <Webhook className="size-5 text-ky-text-secondary" />,
};

/** Endless row of the channels Kyra connects. Pauses on hover. */
export function ChannelMarquee() {
  const { label, items } = homeData.channels;
  const row = [...items, ...items];
  return (
    <section aria-label={label} className="border-y border-ky-border bg-ky-bg-canvas py-8">
      <p className="ky-container text-center text-sm font-medium text-ky-text-secondary">{label}</p>
      <div className="group relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <ul className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused]">
          {row.map((name, i) => (
            <li key={`${name}-${i}`} aria-hidden={i >= items.length} className="flex items-center gap-2.5 rounded-full border border-ky-border bg-ky-bg-surface px-5 py-2.5 text-sm font-medium text-ky-text shadow-ky-xs">
              {ICONS[name]}
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
