/** Fonte única das informações institucionais. Pendências: ver PENDENCIAS.md. */
export const site = {
  name: "IGO",
  fullName: "Instituto Guskuma de Odontologia",
  displayName: "IGO — Instituto Guskuma de Odontologia",
  phone: { display: "(41) 3359-4884", href: "tel:+554133594884", e164: "+55 41 3359-4884" },
  /** Número usado no link da bio do Instagram oficial (consulta em 26/12/2026). */
  whatsapp: "554133594884",
  whatsappMessage:
    "Olá! Gostaria de saber mais sobre os tratamentos do Instituto Guskuma de Odontologia e agendar uma avaliação.",
  address: {
    street: "Rua Augusto Stresser, 593",
    district: "Juvevê",
    city: "Curitiba",
    state: "PR",
    zip: "80040-310",
  },
  geo: { lat: -25.4168438, lng: -49.2560202 },
  /** Preencher quando a clínica confirmar. Enquanto null, o site orienta a consultar por telefone. */
  hours: null as null | { days: string; time: string; schema: string }[],
  google: {
    rating: "5,0",
    reviews: 364,
    profileUrl:
      "https://www.google.com/maps/place/IGO+-+Instituto+Guskuma+de+Odontologia+-+Curitiba/@-25.4168389,-49.2585951,17z/data=!3m1!4b1!4m6!3m5!1s0x94dce52e74835b13:0x57fd691dc475e4e2!8m2!3d-25.4168438!4d-49.2560202!16s%2Fg%2F11f6h7m4rs?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=IGO+Instituto+Guskuma+de+Odontologia%2C+Rua+Augusto+Stresser+593%2C+Curitiba",
    embedUrl:
      "https://www.google.com/maps?q=IGO+-+Instituto+Guskuma+de+Odontologia,+Rua+Augusto+Stresser,+593,+Curitiba&z=16&hl=pt-BR&output=embed",
  },
  social: {
    instagram: "https://www.instagram.com/igoimplantesdentarios/",
    facebook: "https://www.facebook.com/igoimplantescuritiba/",
  },
  technicalLead: { name: "Dr. Fabiano U. Guskuma", role: "Cirurgião-dentista", cro: "CRO-PR 21.654" },
  /** Número de inscrição da clínica (pessoa jurídica) no CRO-PR. Obrigatório para publicar (CEO, art. 43). */
  clinicRegistration: null as string | null,
} as const;

export const nav = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "O Instituto" },
  { href: "/tratamentos", label: "Tratamentos" },
  { href: "/equipe", label: "Nossa Equipe" },
  { href: "/contato", label: "Contato" },
] as const;

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || null;
export const indexable = process.env.NEXT_PUBLIC_INDEXABLE === "true";
export const gaId = process.env.NEXT_PUBLIC_GA_ID || null;
