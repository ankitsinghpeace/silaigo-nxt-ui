import type { NextConfig } from "next";

// Backend this deployment proxies /api/* to.
// - production Vercel project: https://silaigo-api.fly.dev
// - dev Vercel project:        https://silaigo-api-dev.fly.dev
const API_PROXY_TARGET =
  process.env.API_PROXY_TARGET || "https://silaigo-api.fly.dev";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "mytest0274.s3.eu-north-1.amazonaws.com",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },

  experimental: {
    forceSwcTransforms: true,
  },

  allowedDevOrigins: [
    "admin-dashboard-fix-90.cluster-5.preview.emergentcf.cloud",
    "3bdb106f-e360-4a3e-a19a-e7172fcb87b9.preview.emergentagent.com",
    "3bdb106f-e360-4a3e-a19a-e7172fcb87b9.cluster-5.preview.emergentcf.cloud",
  ],

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },

  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${API_PROXY_TARGET}/:path*`,
      },
      {
        source: "/kurti",
        destination: "/category/kurti",
      },
      {
        source: "/blouse",
        destination: "/category/blouse",
      },
      {
        source: "/suits",
        destination: "/category/suits",
      },
      {
        source: "/sharara-sets",
        destination: "/category/sharara-sets",
      },
      {
        source: "/co-ords-sets",
        destination: "/category/co-ords-sets",
      },
      {
        source: "/dresses",
        destination: "/category/dresses",
      },
      {
        source: "/ready-to-wear-sarees",
        destination: "/category/ready-to-wear-sarees",
      },
      {
        source: "/lehengas",
        destination: "/category/lehengas",
      },
    ];
  },
};


export default nextConfig;
