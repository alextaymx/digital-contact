import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static.myqrcode.mobi",
        pathname: "/user-media-prod/**",
      },
    ],
  },
};

export default nextConfig;
