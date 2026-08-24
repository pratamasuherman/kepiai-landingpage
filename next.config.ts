import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export — produces a fully static site in `out/` that can be
  // uploaded to public_html on shared hosting (Apache/PHP, no Node server).
  output: "export",
  // No Next.js image optimizer in static hosting, so emit plain <img> tags.
  images: {
    unoptimized: true,
  },
  // Shared hosting serves files at the domain root; keep default basePath.
};

export default nextConfig;
