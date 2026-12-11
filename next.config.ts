import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "play-lh.googleusercontent.com" }],
  },
  // EzBill was renamed to Bilkit: keep old links and search results working.
  async redirects() {
    return [{ source: "/ezbill", destination: "/bilkit", permanent: true }];
  },
};

export default nextConfig;
