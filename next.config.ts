import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets phones/tablets on the same Wi-Fi open the dev server (http://<your-mac-ip>:3000)
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "*.local"],
};

export default nextConfig;
