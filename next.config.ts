import type { NextConfig } from "next";

function extraImageHosts() {
  const hosts = new Set<string>(["images.unsplash.com", "res.cloudinary.com"]);
  for (const raw of [process.env.R2_PUBLIC_BASE_URL, process.env.NEXT_PUBLIC_SITE_URL]) {
    const value = raw?.trim();
    if (!value) continue;
    try {
      hosts.add(new URL(value).hostname);
    } catch {
      /* ignore invalid env during local builds */
    }
  }
  return [...hosts].map((hostname) => ({ protocol: "https" as const, hostname }));
}

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 90],
    remotePatterns: [
      ...extraImageHosts(),
      { protocol: "https", hostname: "*.r2.dev" },
    ],
  },
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
  },
  cacheComponents: true,
  partialPrefetching: true,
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
