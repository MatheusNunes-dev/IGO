"use client";

/** GitHub Pages não otimiza imagens: aponta para as versões geradas por scripts/pages-images.mjs. */
export default function pagesImageLoader({ src, width }: { src: string; width: number }) {
  const base = src.slice(0, src.indexOf("/_next/"));
  const name = src.slice(src.lastIndexOf("/") + 1).split(".")[0];
  return `${base}/img/${name}-${width}.webp`;
}
