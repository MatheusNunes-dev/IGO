import type { NextConfig } from "next";
import imageWidths from "./src/lib/image-widths.json";

const indexable = process.env.NEXT_PUBLIC_INDEXABLE === "true";

/** `npm run build:pages`: site estático em out/, sem servidor (sem cabeçalhos nem otimização de imagens). */
const pages = process.env.GITHUB_PAGES === "true";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    root: __dirname,
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
  ...(pages
    ? {
        output: "export",
        basePath: process.env.PAGES_BASE_PATH ?? "",
        trailingSlash: true,
        images: {
          loader: "custom",
          loaderFile: "./src/lib/pages-image-loader.ts",
          imageSizes: imageWidths.slice(0, 1),
          deviceSizes: imageWidths.slice(1),
        },
      }
    : {
        images: { formats: ["image/avif", "image/webp"] },
        async headers() {
          return [
            {
              source: "/:path*",
              // Ambiente de demonstração: fora dos buscadores até a publicação oficial.
              headers: indexable
                ? securityHeaders
                : [...securityHeaders, { key: "X-Robots-Tag", value: "noindex, nofollow" }],
            },
          ];
        },
      }),
};

export default nextConfig;
