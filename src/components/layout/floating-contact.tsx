import { Phone } from "lucide-react";

import { SocialIcon } from "@/components/brand/social-icon";
import { contact, whatsappUrl } from "@/data/site";

/**
 * WhatsApp and call shortcuts, bottom-left (the chatbot widget sits bottom-right).
 */
export function FloatingContact() {
  return (
    <div className="fixed bottom-5 left-4 z-40 flex flex-col gap-3 print:hidden">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group relative flex size-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110"
      >
        <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.4s]" />
        <SocialIcon name="whatsapp" className="relative size-6" />
      </a>
      <a
        href={contact.phoneHref}
        aria-label={`Call us on ${contact.phone}`}
        className="flex size-12 items-center justify-center rounded-full bg-ky-primary text-white shadow-lg ring-2 ring-white/70 transition-transform hover:scale-110 dark:ring-white/10"
      >
        <Phone className="size-5" aria-hidden />
      </a>
    </div>
  );
}
