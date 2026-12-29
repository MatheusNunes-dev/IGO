import type { MetadataRoute } from "next";
import { nav, siteUrl } from "@/config/site";
import { treatments } from "@/data/treatments";

export const dynamic = "force-static";

/** Vazio até o domínio final ser configurado. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  const paths = [
    ...nav.map((n) => (n.href === "/" ? "" : n.href)),
    ...treatments.map((t) => `/tratamentos/${t.slug}`),
    "/politica-de-privacidade",
  ];
  return paths.map((p) => ({ url: `${siteUrl}${p}` }));
}
