import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Loaded at runtime only when MONGODB_URI is not set; keep it out of the bundle.
  serverExternalPackages: ["mongodb-memory-server"],
};

export default nextConfig;
