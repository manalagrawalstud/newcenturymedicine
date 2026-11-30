/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // All product images ship locally from /public, so no remote patterns are needed.
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "newcenturymedicine.vercel.app" }],
        destination: "https://newcenturymedicine.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "newcenturymedicine-new-century1.vercel.app" }],
        destination: "https://newcenturymedicine.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
