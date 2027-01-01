import type { NextConfig } from "next";

// Every page is static content (see src/app/**/data.ts), so each route is prerendered to HTML
// at build time. Cache Components is left off: nothing here fetches data per request.

/** Security headers sent with every page. No CSP yet: Google Analytics, Clarity and the
 *  chatbot load third-party scripts, so a CSP needs testing against all three first. */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  // Keeps other sites' windows from reaching this one; popups (WhatsApp, social links) still work.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

/** Files in public/ keep their names when replaced, so cache them for a day, not forever. */
const publicAssetCache = { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" };

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false, // don't advertise the framework in an X-Powered-By header
  agentRules: false, // next dev doesn't write an AGENTS.md into the project
  compress: true,
  // Tailwind CSS is small, so put it inside each page instead of a separate render-blocking file.
  experimental: { inlineCss: true, agentUpgrade: false },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30, // optimised images: keep for 30 days
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/images/:path*", headers: [publicAssetCache] },
      { source: "/brand/:path*", headers: [publicAssetCache] },
    ];
  },
  // Old URLs from the previous website that now live elsewhere.
  async redirects() {
    return [
      { source: "/features", destination: "/#features", permanent: true },
      { source: "/support", destination: "/contact-us", permanent: true },
      // The Contact page moved to /contact-us; keep old links and search results working.
      { source: "/contact", destination: "/contact-us", permanent: true },
      // /product is the All products page; send the plural there too.
      { source: "/products", destination: "/product", permanent: true },
      { source: "/products/:slug", destination: "/product/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
