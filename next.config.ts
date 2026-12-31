import type { NextConfig } from "next";
import path from "node:path";

// One identity, one address: each subdomain shows its page at the root.
const IDENTITY_PAGES = [
  { subdomain: "artist", page: "/artist" },
  { subdomain: "research", page: "/researcher" },
  { subdomain: "researcher", page: "/researcher" },
];

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  async redirects() {
    return [
      { source: "/play", destination: "/craft", permanent: true },
      {
        source: "/play/spline-playground",
        destination: "/craft/spline-playground",
        permanent: true,
      },
      {
        source: "/co-cerebral",
        destination: "/live/co-cerebral/index.html",
        permanent: false,
      },
      {
        source: "/meta-station-fold",
        destination: "/live/meta-station-fold/index.html",
        permanent: false,
      },
      {
        source: "/skg-workflow",
        destination: "/live/skg-workflow/index.html",
        permanent: false,
      },
      {
        source: "/smataste",
        destination: "/live/smataste/index.html",
        permanent: false,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "yutongdesign.art" }],
        destination: "https://julianz.space/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.yutongdesign.art" }],
        destination: "https://julianz.space/:path*",
        permanent: true,
      },
      // Every other page lives on the main site. Files (a dot in the path) and
      // Next and Vercel internals (a leading underscore) still load in place.
      ...IDENTITY_PAGES.map(({ subdomain }) => ({
        source: "/:path([^_.][^.]*)",
        has: [{ type: "host" as const, value: `${subdomain}.julianz.space` }],
        destination: "https://julianz.space/:path",
        permanent: false,
      })),
    ];
  },
  async rewrites() {
    return {
      beforeFiles: IDENTITY_PAGES.map(({ subdomain, page }) => ({
        source: "/",
        has: [{ type: "host" as const, value: `${subdomain}.julianz.space` }],
        destination: page,
      })),
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
