import Script from "next/script";

import { FloatingContact } from "@/components/layout/floating-contact";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { env } from "@/lib/env";

/** Every marketing page: header, footer, WhatsApp / call shortcuts and Kyra's own chatbot. */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <FloatingContact />

      {/* Kyra's own website chatbot (built in Kyra), bottom-right. */}
      {/* The config must exist before the loader runs, so it goes in first. */}
      <Script id="kyra-chatbot-config" strategy="afterInteractive">
        {`window.eazbotConfig={accountId:"6a7c854242116e6531df0bcb",chatbotId:"6a93035db874f632f99017ea"};`}
      </Script>
      <Script src={env.chatbotScriptUrl} strategy="lazyOnload" />
    </>
  );
}
