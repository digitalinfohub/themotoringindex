import type { NextConfig } from "next";

/**
 * GitHub Pages serves a static site from a sub-path
 * (https://<owner>.github.io/<repo>/), so the base path is supplied by the
 * deployment workflow. Local development and custom-domain deployments leave
 * NEXT_PUBLIC_BASE_PATH unset.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // GitHub Pages has no Next.js image optimiser. The custom loader only
    // prefixes the configured base path and serves the original files.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
  },
  allowedDevOrigins: ["m387f7exl1-3000.agent37.app", "*.agent37.app"],
};

export default nextConfig;
