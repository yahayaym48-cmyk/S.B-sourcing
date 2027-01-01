import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Pages are static, so inline scripts cannot carry a per-request nonce.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  async redirects() {
    const oldCategoryRoutes = [
      ["automotive", "/automotive"],
      ["building-construction", "/building-materials"],
      ["building-materials", "/building-materials"],
      ["construction", "/building-materials"],
      ["industrial-engineering", "/machinery"],
      ["industrial-machinery", "/machinery"],
      ["machinery", "/machinery"],
      ["medical-healthcare", "/healthcare"],
      ["medical-equipment", "/healthcare"],
      ["healthcare", "/healthcare"],
      ["general-procurement", "/contact"],
      ["general-sourcing", "/contact"],
      ["furniture", "/furniture"],
      ["solar-equipment", "/contact"],
    ] as const;

    return [
      ...oldCategoryRoutes.map(([category, destination]) => ({
        source: "/catalogue",
        has: [{ type: "query" as const, key: "category", value: category }],
        destination,
        permanent: true,
      })),
      {
        source: "/catalogue/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/catalogue",
        destination: "/",
        permanent: true,
      },
      {
        source: "/furniture/:path+",
        destination: "/furniture",
        permanent: true,
      },
      {
        source: "/general-sourcing/:path*",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/general-sourcing",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/industrial-machinery/:path*",
        destination: "/machinery",
        permanent: true,
      },
      {
        source: "/industrial-machinery",
        destination: "/machinery",
        permanent: true,
      },
      {
        source: "/medical-equipment/:path*",
        destination: "/healthcare",
        permanent: true,
      },
      {
        source: "/medical-equipment",
        destination: "/healthcare",
        permanent: true,
      },
      {
        source: "/services",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/services/:path*",
        destination: "/about",
        permanent: true,
      },
      {
        source: "/industries/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/industries",
        destination: "/",
        permanent: true,
      },
      {
        source: "/solar/:path*",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/solar-equipment",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/solar",
        destination: "/contact",
        permanent: true,
      },
      // Temporary, so the pages can come back later.
      {
        source: "/products/universal-wall-socket-usb",
        destination: "/building-materials",
        permanent: false,
      },
      {
        source: "/china",
        destination: "/about",
        permanent: false,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
