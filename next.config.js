/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      "images.unsplash.com",
      "lh3.googleusercontent.com",
    ], // Add allowed image domains here
  },
  async redirects() {
    return [
      {
        // The business formation page used to live at /tmp.
        source: "/services/business-services/tmp",
        destination: "/services/business-services/business-formation",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // Images, video and fonts in /public: let browsers keep them for 30 days
        // (Next.js sends max-age=0 for these by default).
        source: "/:all*(webp|png|jpg|jpeg|gif|svg|avif|ico|mp4|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/videos/:path*", // Example pattern for video paths
        headers: [
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
