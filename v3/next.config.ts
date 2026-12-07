import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: { localPatterns: [{ pathname: "/media/**" }, { pathname: "/**", search: "" }] },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

