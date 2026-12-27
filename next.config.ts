import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**",
      },
    ],
    localPatterns: [
      // Hero background: any query string allowed for ?v=N cache-busting
      // when the file is replaced. Bump the version in hero.tsx only.
      { pathname: "/images/home/hero/hero-main-bg.png" },
      // All other local images: no query string.
      { pathname: "/images/**", search: "" },
      { pathname: "/doctor.jpg", search: "" },
    ],
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/bn",
        permanent: false,
      },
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
