import type { NextConfig } from "next";

// A static site: `next build` writes plain files to out/.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const config: NextConfig = {
  basePath,
  output: "export",
  images: { unoptimized: true },
  turbopack: { root: __dirname },
};

export default config;
