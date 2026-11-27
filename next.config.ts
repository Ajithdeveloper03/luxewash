import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/luxewash",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "tailwind.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
