import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const config = (phase: string): NextConfig => ({
  output: "export",
  basePath: phase === PHASE_DEVELOPMENT_SERVER ? "" : "/minibussen",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: process.cwd() },
});

export default config;
