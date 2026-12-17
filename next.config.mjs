/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/retail-display-in-gurgaon", destination: "/display-steel-rack-manufacturer-in-gurgaon", permanent: true },
      { source: "/retail-display-in-noida", destination: "/display-steel-rack-manufacturer-in-noida", permanent: true },{ source: "/retail-display-in-delhi", destination: "/display-steel-rack-manufacturer-in-delhi", permanent: true }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
