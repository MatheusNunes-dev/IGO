import type { MetadataRoute } from "next";
import { indexable, siteUrl } from "@/config/site";

export const dynamic = "force-static";

/**
 * O rastreamento fica liberado mesmo na demonstração: é assim que os buscadores
 * conseguem ler o noindex (meta tag e X-Robots-Tag) e deixar o site de fora.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(indexable && siteUrl && { sitemap: `${siteUrl}/sitemap.xml` }),
  };
}
