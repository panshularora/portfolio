import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["three"],
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  devIndicators: false,
  async redirects() {
    return [
      { source: "/projects", destination: "/#work", permanent: false },
      { source: "/works", destination: "/#work", permanent: false },
      { source: "/experience", destination: "/#experience", permanent: false },
      { source: "/opensource", destination: "/#opensource", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/about", destination: "/#experience", permanent: false },
      { source: "/blog", destination: "/#opensource", permanent: false },
    ];
  },
};

export default nextConfig;
