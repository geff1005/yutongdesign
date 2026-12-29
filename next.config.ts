import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  async redirects() {
    return [
      {
        source: "/co-cerebral",
        destination: "/live/co-cerebral/index.html",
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
    ];
  },
};

export default nextConfig;
