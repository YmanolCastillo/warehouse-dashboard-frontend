import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Proxy to backend when frontend (e.g. 3001) and backend (3000) use different ports
  async rewrites() {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000";
    return [
      { source: "/api/:path*", destination: `${apiUrl}/:path*` },
      { source: "/socket.io/:path*", destination: `${apiUrl}/socket.io/:path*` },
    ];
  },
};

export default nextConfig;
