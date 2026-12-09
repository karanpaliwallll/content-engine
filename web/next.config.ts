import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the dev badge off the sidebar's engine status.
  devIndicators: { position: "bottom-right" },
};

export default nextConfig;
