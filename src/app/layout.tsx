import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import Script from "next/script";

import { FloatingContact } from "@/components/layout/floating-contact";
import { Providers } from "@/components/layout/providers";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { brand, social } from "@/data/site";
import { env } from "@/lib/env";
import "./globals.css";

// Same fonts as the dashboard: Montserrat for headings, Inter for everything else.
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const title = "Kyra IT Solutions | AI CRM, WhatsApp Business API, AI Chatbots & Business Automation";
const description =
  "Kyra is an AI-powered customer engagement platform: CRM, WhatsApp Business API, AI chatbots, unified inbox, lead management, WhatsApp & email marketing and analytics in one affordable dashboard.";

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: { default: title, template: "%s | Kyra" },
  description,
  applicationName: brand.company,
  authors: [{ name: brand.company }],
  keywords: [
    "AI CRM", "CRM software", "WhatsApp Business API", "WhatsApp chatbot", "AI chatbot", "Instagram chatbot",
    "unified inbox", "lead management software", "sales automation", "marketing automation", "WhatsApp marketing",
    "email marketing", "WhatsApp CRM", "CRM India", "omnichannel inbox", "pipeline management",
    "Zoho CRM alternative", "HubSpot alternative", "AiSensy alternative", "WATI alternative", "Interakt alternative",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    siteName: brand.company,
    url: "/",
    title: "One AI platform for CRM, WhatsApp, chatbots & business automation",
    description:
      "Replace multiple software subscriptions with one AI-powered platform: CRM, WhatsApp Business API, AI chatbots, unified inbox, sales and marketing automation, and analytics.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@kyraitsolutions",
    creator: "@kyraitsolutions",
    title: "Kyra IT Solutions | AI CRM & customer engagement platform",
    description: "Manage CRM, WhatsApp, Instagram, AI chatbots, unified inbox, sales and marketing from one dashboard.",
  },
  other: { "geo.region": "IN", "geo.country": "India" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0D1117" },
  ],
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand.company,
    url: env.siteUrl,
    logo: `${env.siteUrl}/icon.png`,
    description: "AI-powered CRM, WhatsApp Business API, AI chatbots, unified inbox and business automation platform.",
    sameAs: social.map((s) => s.href),
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Kyra AI Platform",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: env.siteUrl,
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    publisher: { "@type": "Organization", name: brand.company },
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${montserrat.variable} ${inter.variable}`}>
      <body className="min-h-dvh overflow-x-clip">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <a href="#main" className="sr-only z-[100] rounded-lg bg-ky-primary px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Providers>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <FloatingContact />
        </Providers>

        {/* Analytics (same IDs as the live site). */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${env.gaId}`} strategy="afterInteractive" />
        <Script id="gtag" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${env.gaId}');`}
        </Script>
        <Script id="clarity" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${env.clarityId}");`}
        </Script>

        {/* Kyra's own website chatbot (built in Kyra), bottom-right. */}
        {/* The config must exist before the loader runs, so it goes in first. */}
        <Script id="kyra-chatbot-config" strategy="afterInteractive">
          {`window.eazbotConfig={accountId:"6a7c854242116e6531df0bcb",chatbotId:"6a93035db874f632f99017ea"};`}
        </Script>
        <Script src={env.chatbotScriptUrl} strategy="lazyOnload" />
      </body>
    </html>
  );
}
