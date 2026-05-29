import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Pin the workspace root to this project so Next.js does not pick up
  // unrelated lockfiles elsewhere on the machine.
  turbopack: {
    root: path.join(__dirname),
  },
  images: {
    // In dev, re-optimise immediately when a PNG in public/ is replaced.
    // In production, keep a sensible cache (4 hours) once assets are final.
    minimumCacheTTL: process.env.NODE_ENV === "development" ? 0 : 14400,
  },
};

export default nextConfig;
