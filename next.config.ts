import type { NextConfig } from "next";
import { MIRA_ORIGIN } from "./src/lib/mira";

/** Subdomains that open a role page. Each one also needs adding to the Vercel project. */
const roleSites = [
  { host: "ai.eronworks.xyz", page: "/applied-ai" },
  { host: "design.eronworks.xyz", page: "/product-designer" },
  { host: "engineer.eronworks.xyz", page: "/design-engineer" },
];

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: roleSites.map(({ host, page }) => ({
        source: "/",
        has: [{ type: "host" as const, value: host }],
        destination: page,
      })),
      // Pictures, scripts and music of the Mira games. Their pages are in src/app/mira.
      afterFiles: [{ source: "/mira/:path+", destination: `${MIRA_ORIGIN}/:path+` }],
      fallback: [],
    };
  },
};

export default nextConfig;
