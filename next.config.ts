import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // The empty-cart and Black Friday pages became chapters of the GMV Reboot
  // page. Old links (in sent applications, say) still land somewhere useful.
  async redirects() {
    return [
      { source: "/shop/empty-cart-recs", destination: "/shop/gmv-reboot", permanent: false },
      { source: "/shop/bfcm-destination", destination: "/shop/gmv-reboot", permanent: false },
    ];
  },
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
