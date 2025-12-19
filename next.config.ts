import type { NextConfig } from "next";

 const backendUrl =
   process.env.BACKEND_URL ||
   process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, "") ||
   "https://backend-uoee.onrender.com";

const nextConfig: NextConfig = {
  // Silence workspace root inference by explicitly setting turbopack root
  turbopack: {
    root: __dirname,
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
