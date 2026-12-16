import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import Script from "next/script";

import { FloatingContact } from "@/components/layout/floating-contact";
import { Providers } from "@/components/layout/providers";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { JsonLd } from "@/components/seo/json-ld";
import { pricing } from "@/data/pricing";
import { brand, contact, social } from "@/data/site";
import { env } from "@/lib/env";
import "./globals.css";

// Same fonts as the dashboard: Montserrat for headings, Inter for everything else.
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const title = "Kyra: WhatsApp CRM, Website Chatbot & Lead Management";
const description =
  "A WhatsApp CRM for Indian businesses. Capture leads with website and WhatsApp chatbots, reply from one inbox and track every deal. Free plan, no card.";

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: { default: title, template: `%s | ${brand.name}` },
  description,
  applicationName: brand.product,
  authors: [{ name: brand.company, url: env.siteUrl }],
  creator: brand.company,
  publisher: brand.company,
  category: "Business software",
  // Search engines mostly ignore this tag; kept short and honest for the ones that read it.
  keywords: [
    "WhatsApp CRM", "CRM software India", "WhatsApp Business API", "WhatsApp chatbot", "website chatbot",
    "AI chatbot", "lead management software", "unified inbox", "WhatsApp marketing", "Instagram DM automation",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    siteName: brand.company,
    url: "/",
    title,
    description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    site: "@kyraitsolutions",
    creator: "@kyraitsolutions",
    title,
    description,
  },
  other: { "geo.region": "IN-UP", "geo.placename": "Noida" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0D1117" },
  ],
};

const prices = pricing.plans.flatMap((p) => [p.price.monthly, p.price.annually]);

/** Site-wide structured data: who we are, the website, and the product with its price range. */
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${env.siteUrl}/#organization`,
    name: brand.company,
    legalName: brand.legalName,
    url: env.siteUrl,
    logo: `${env.siteUrl}/icon.png`,
    email: contact.email,
    telephone: contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Sector 62",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    contactPoint: [
      { "@type": "ContactPoint", contactType: "sales", telephone: contact.phone, email: contact.email, areaServed: "IN", availableLanguage: ["en", "hi"] },
    ],
    sameAs: social.map((s) => s.href),
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${env.siteUrl}/#website`,
    name: brand.product,
    url: env.siteUrl,
    inLanguage: "en-IN",
    publisher: { "@id": `${env.siteUrl}/#organization` },
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: brand.product,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "CRM",
    operatingSystem: "Web",
    url: env.siteUrl,
    description,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: Math.min(...prices),
      highPrice: Math.max(...prices),
      offerCount: pricing.plans.length,
    },
    publisher: { "@id": `${env.siteUrl}/#organization` },
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${montserrat.variable} ${inter.variable}`}>
      <body className="min-h-dvh overflow-x-clip">
        <JsonLd data={jsonLd} />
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
