import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
      ["furniture", "/building-materials"],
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
        source: "/furniture/:path*",
        destination: "/building-materials",
        permanent: true,
      },
      {
        source: "/furniture",
        destination: "/building-materials",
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
      // Temporary, so the page can come back later.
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
