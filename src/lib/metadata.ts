import type { Metadata } from "next";
import { siteUrl } from "@/config/site";

/** Metadados por página. A canonical só existe quando o domínio final está configurado. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: siteUrl ? { canonical: path } : undefined,
    openGraph: {
      title,
      description,
      type: "website",
      locale: "pt_BR",
      siteName: "IGO — Instituto Guskuma de Odontologia",
      url: siteUrl ? path : undefined,
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: "IGO Instituto Guskuma de Odontologia: implantes dentários em Curitiba",
        },
      ],
    },
  };
}
