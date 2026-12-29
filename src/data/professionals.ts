import type { Professional } from "@/types";

/** Incluir apenas profissionais confirmados pela clínica, com CRO conferido no CRO-PR. */
export const professionals: Professional[] = [
  {
    name: "Dr. Fabiano U. Guskuma",
    title: "Cirurgião-dentista, implantodontista",
    registration: "CRO-PR 21.654",
    isTechnicalLead: true,
    bio: [
      "Dr. Fabiano é o responsável técnico do IGO e fundou o instituto ao lado de Bruna Guskuma, gestora.",
      "Sua atuação é voltada aos implantes dentários e às próteses sobre implantes, sempre a partir de exame e planejamento individual.",
    ],
    photo: null,
  },
];
