import type { NextConfig } from "next";

/**
 * Static export: `next build` writes the whole site to ./out, which Cloudflare serves as static assets
 * (see wrangler.jsonc). Every route is already prerendered, so nothing needs a server.
 * Images are pre-sized in /public (scripts/optimize-images.mjs) because the default image optimiser needs one.
 */
if (process.env.NODE_ENV === "production" && !process.env.NEXT_PUBLIC_SITE_URL) {
  console.warn(
    "\n⚠  NEXT_PUBLIC_SITE_URL is not set — sitemap, canonical URLs and the OG image will point at localhost.\n" +
      "   Set it in Cloudflare → Settings → Variables (build) or in .env.production.\n",
  );
}

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
