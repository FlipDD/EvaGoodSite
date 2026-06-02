import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/design", destination: "/#design", permanent: false },
      { source: "/art", destination: "/#art", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
      { source: "/shop", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
