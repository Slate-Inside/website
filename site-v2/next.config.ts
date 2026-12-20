import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  // plain files for GitHub Pages; the old addresses get redirect pages from
  // scripts/static-redirects.mjs, run after the build
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
