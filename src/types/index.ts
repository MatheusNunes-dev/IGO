import type { StaticImageData } from "next/image";

export type FaqItem = { question: string; answer: string };

export type SitePhoto = {
  src: StaticImageData;
  alt: string;
  /** object-position do recorte */
  position?: string;
  /** true = banco de imagens; exibe a legenda "Imagem ilustrativa". */
  illustrative: boolean;
};

export type Treatment = {
  slug: string;
  name: string;
  /** Rótulo curto para listas. */
  summary: string;
  metaTitle: string;
  metaDescription: string;
  whatsappMessage: string;
  photo: SitePhoto;
  intro: string;
  sections: { title: string; paragraphs: string[]; list?: string[] }[];
  faq: FaqItem[];
};

export type Professional = {
  name: string;
  title: string;
  registration: string;
  isTechnicalLead: boolean;
  bio: string[];
  photo: SitePhoto | null;
};
