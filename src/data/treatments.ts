import type { Treatment } from "@/types";
import { implantFaq } from "./faq";
import { images } from "./images";

/**
 * Somente tratamentos divulgados pela própria clínica em seus canais oficiais.
 * O primeiro item recebe destaque nas listas.
 */
export const treatments: Treatment[] = [
  {
    slug: "implantes-dentarios",
    name: "Implantes dentários",
    summary:
      "Para repor um dente, vários ou uma arcada inteira. É a principal especialidade do instituto.",
    metaTitle: "Implantes dentários em Curitiba, no Juvevê",
    metaDescription:
      "Implantes dentários em Curitiba com avaliação individual. Entenda indicações, etapas, exames e cuidados. IGO Instituto Guskuma, Rua Augusto Stresser, 593, Juvevê.",
    whatsappMessage:
      "Olá! Gostaria de agendar uma avaliação sobre implantes dentários no Instituto Guskuma de Odontologia.",
    photo: images.implants,
    intro: "",
    sections: [],
    faq: implantFaq,
  },
  {
    slug: "proteses-sobre-implantes",
    name: "Próteses sobre implantes",
    summary:
      "Os dentes que se apoiam nos implantes, planejados de acordo com a sua mordida e o seu rosto.",
    metaTitle: "Próteses sobre implantes em Curitiba",
    metaDescription:
      "Próteses sobre implantes em Curitiba: o que são, tipos, quando podem ser indicadas e cuidados. Avaliação individual no IGO Instituto Guskuma, no Juvevê.",
    whatsappMessage:
      "Olá! Gostaria de agendar uma avaliação sobre próteses sobre implantes no Instituto Guskuma de Odontologia.",
    photo: images.prosthesis,
    intro:
      "O implante é a base. A prótese é a parte que aparece, com a qual você mastiga, fala e sorri.",
    sections: [
      {
        title: "O que são",
        paragraphs: [
          "São coroas, pontes ou arcadas completas fixadas sobre implantes já integrados ao osso. Como têm apoio próprio, não precisam se sustentar nos dentes vizinhos.",
        ],
      },
      {
        title: "Quais são os tipos",
        paragraphs: ["O tipo depende de quantos dentes faltam e das condições da sua boca:"],
        list: [
          "Unitária: repõe um único dente.",
          "Parcial: repõe alguns dentes em sequência, como uma ponte.",
          "Total: repõe todos os dentes de uma arcada. Pode ser parafusada nos implantes ou encaixada sobre eles.",
        ],
      },
      {
        title: "Quando podem ser indicadas",
        paragraphs: [
          "Para quem já tem implantes, para quem vai colocá-los e, em alguns casos, para quem usa dentadura e sente que ela se move ao comer ou falar. A avaliação mostra qual solução faz sentido.",
        ],
      },
      {
        title: "Cuidados no dia a dia",
        paragraphs: [
          "A prótese precisa de higiene cuidadosa, inclusive na parte próxima à gengiva, e de consultas periódicas. Com o tempo, ajustes ou reparos podem ser necessários.",
        ],
      },
    ],
    faq: [
      {
        question: "A prótese sobre implante é fixa?",
        answer:
          "Pode ser. Algumas são parafusadas ou cimentadas e só o dentista remove. Outras se encaixam nos implantes e saem para a limpeza. A escolha depende do seu caso.",
      },
      {
        question: "Uso dentadura há muitos anos. Ainda posso ter uma prótese sobre implantes?",
        answer:
          "Talvez. Com o tempo sem dentes, o osso diminui, e isso influencia o planejamento. Exames de imagem mostram quais caminhos são possíveis.",
      },
      {
        question: "Quanto tempo dura uma prótese?",
        answer:
          "Não há um prazo único. Material, mordida, higiene e acompanhamento influenciam. O dentista explica o que esperar no seu caso.",
      },
    ],
  },
  {
    slug: "sedacao-consciente",
    name: "Sedação consciente",
    summary:
      "Um recurso para quem sente medo ou ansiedade, usado durante o procedimento quando há indicação.",
    metaTitle: "Sedação consciente no dentista em Curitiba",
    metaDescription:
      "Medo de dentista? Entenda o que é a sedação consciente, para quem pode ser indicada e o que é avaliado antes. IGO Instituto Guskuma, Juvevê, Curitiba.",
    whatsappMessage:
      "Olá! Sinto ansiedade com tratamentos odontológicos e gostaria de saber mais sobre a sedação consciente no Instituto Guskuma de Odontologia.",
    photo: images.sedation,
    intro:
      "Ter medo de dentista é comum e não é motivo de vergonha. Conte para a equipe: isso muda a forma de planejar o seu atendimento.",
    sections: [
      {
        title: "O que é",
        paragraphs: [
          "É o uso de medicação para deixar a pessoa mais relaxada durante o procedimento. É diferente da anestesia geral: em geral, quem está sob sedação consciente respira sozinho e responde quando chamado.",
          "A sedação não substitui a anestesia local, que continua sendo usada na região tratada.",
        ],
      },
      {
        title: "Para quem pode ser indicada",
        paragraphs: [
          "Pode ser considerada para pessoas com ansiedade intensa ou para procedimentos mais longos. Não serve para todos: algumas condições de saúde e medicamentos impedem ou exigem cuidados adicionais.",
        ],
      },
      {
        title: "O que é avaliado antes",
        paragraphs: ["Antes de qualquer decisão, a equipe precisa conhecer a sua saúde:"],
        list: [
          "Doenças atuais e cirurgias anteriores.",
          "Remédios de uso contínuo.",
          "Alergias e reações a anestesias.",
          "Exames ou parecer do seu médico, quando necessário.",
        ],
      },
      {
        title: "No dia do procedimento",
        paragraphs: [
          "Você recebe orientações sobre alimentação, medicação e a necessidade de um acompanhante. Siga essas instruções com atenção, porque elas fazem parte da segurança.",
        ],
      },
    ],
    faq: [
      {
        question: "Vou dormir durante o procedimento?",
        answer:
          "Algumas pessoas relatam sonolência ou pouca lembrança do que aconteceu. O nível de sedação e a resposta variam, e o objetivo é o relaxamento, não a inconsciência.",
      },
      {
        question: "A sedação tem riscos?",
        answer:
          "Sim, como qualquer medicação. Por isso ela depende de avaliação prévia e de monitoramento durante o procedimento. Tire todas as dúvidas na consulta.",
      },
      {
        question: "Idosos podem fazer sedação consciente?",
        answer:
          "Em alguns casos, sim. A idade sozinha não define a resposta. O que pesa é o conjunto: saúde, medicamentos e tipo de procedimento.",
      },
    ],
  },
];

export const getTreatment = (slug: string) => treatments.find((t) => t.slug === slug);
