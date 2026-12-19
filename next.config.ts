import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  basePath: "/minibussen",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: process.cwd() },
};

export default config;
