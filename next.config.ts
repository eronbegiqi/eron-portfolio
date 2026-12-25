import type { NextConfig } from "next";

/** Subdomains that open a role page. Each one also needs adding to the Vercel project. */
const roleSites = [{ host: "ai.eronworks.xyz", page: "/applied-ai" }];

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: roleSites.map(({ host, page }) => ({
        source: "/",
        has: [{ type: "host" as const, value: host }],
        destination: page,
      })),
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
