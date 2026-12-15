import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.RANDOM_HEADCANON_REVIEW === "1" && process.env.NODE_ENV === "development"
    ? { distDir: ".next-random-preview", devIndicators: false }
    : process.env.DEEP_CONTENT_REVIEW === "1" ? { distDir: ".next-deep-preview" } : {}),
  agentRules: false,
  ...(process.env.READING_REVIEW === "1" ? {devIndicators:false} : {}),
  ...(process.env.NODE_ENV === "development" && process.env.GSC_LONG_TAIL_REVIEW === "1" ? { devIndicators: false } : {}),
  images: { unoptimized: true },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.headcanongenerator.run",
          },
        ],
        destination: "https://headcanongenerator.run/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
