import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      // Short alias for WellRanked Social.
      { source: "/social", destination: "/social-media-management", permanent: true },
    ];
  },
  experimental: {
    // Enables React <ViewTransition> for smooth page-to-page transitions.
    viewTransition: true,
  },
};

export default nextConfig;
