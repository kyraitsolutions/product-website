import type { NextConfig } from "next";

// Every page is static content (see src/app/**/data.ts), so each route is prerendered to HTML
// at build time. Cache Components is left off: nothing here fetches data per request.
const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Old URLs from the Vite site that now live elsewhere.
  async redirects() {
    return [
      { source: "/features", destination: "/#features", permanent: true },
      { source: "/support", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
