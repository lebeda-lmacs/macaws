
import type { NextConfig } from "next";

const development = process.env.NODE_ENV === "development";

// Keep static rendering: Next's inline bootstrap/RSC scripts and style attributes
// need unsafe-inline here. Production does not permit unsafe-eval or remote scripts.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${development ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "media-src 'self' blob:",
  `connect-src 'self'${development ? " ws: wss:" : ""}`,
  "object-src 'none'",
  "frame-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },

  async redirects() {
    return [
      // Legacy PHP URL compatibility
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/about.php", destination: "/about", permanent: true },
      { source: "/industries.php", destination: "/industries", permanent: true },
      { source: "/contact.php", destination: "/contact", permanent: true },

      // Existing redirects
      { source: "/solutions1", destination: "/solutions", permanent: true },
      { source: "/solutions1.php", destination: "/solutions", permanent: true },

      // Existing solution redirects
      { source: "/solutions.php", destination: "/network-security", permanent: true },
      { source: "/network-security.php", destination: "/network-security", permanent: true },

      // Existing PHP page redirects
      ...["services", "media", "technology-partners", "career", "job-details"].map(
        (page) => ({
          source: `/${page}.php`,
          destination: `/${page}`,
          permanent: true,
        })
      ),
    ];
  },
};

export default nextConfig;
