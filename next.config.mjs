/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // Short max-age first, as the audit sheet advises; raise it once HTTPS is confirmed everywhere
          { key: "Strict-Transport-Security", value: "max-age=300" },
          // Report-Only: nothing is blocked. Check the browser console for violations, then switch to enforcing
          {
            key: "Content-Security-Policy-Report-Only",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob: https://i.ytimg.com https://unsplash.com https://images.unsplash.com https://*.r2.dev https://encrypted-tbn0.gstatic.com",
              "font-src 'self' data:",
              "frame-src https://www.youtube-nocookie.com https://www.youtube.com https://www.google.com",
              "connect-src 'self' https://brandbnalo.com",
              "frame-ancestors 'self'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
