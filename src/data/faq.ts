import { site } from "@/config/site";
import type { FaqItem } from "@/types";

const what: FaqItem = {
  question: "O que são implantes dentários?",
  answer:
    "São pequenas estruturas, em geral de titânio, posicionadas no osso para ocupar o lugar da raiz de um dente perdido. Sobre elas é fixada uma prótese, que pode repor um dente, alguns dentes ou uma arcada inteira.",
};
const who: FaqItem = {
  question: "Quem pode realizar um implante dentário?",
  answer:
    "Muitos adultos que perderam dentes podem ser candidatos, inclusive em idade avançada. A indicação depende da saúde geral, da saúde da gengiva, da quantidade de osso e de hábitos como o tabagismo. Só a avaliação de um cirurgião-dentista pode confirmar.",
};
const firstVisit: FaqItem = {
  question: "Como funciona a primeira avaliação?",
  answer:
    "É uma conversa seguida de exame clínico. O dentista ouve a sua história, examina a boca e verifica quais exames são necessários antes de propor qualquer tratamento. Leve exames recentes e a lista de remédios que você usa, se tiver.",
};
const duration: FaqItem = {
  question: "Quanto tempo dura um tratamento com implantes?",
  answer:
    "Varia de pessoa para pessoa. Entre a colocação do implante e a prótese definitiva costuma haver um período de cicatrização de alguns meses, e casos que precisam de enxerto ósseo podem levar mais tempo. A previsão para o seu caso é apresentada no planejamento.",
};
const exams: FaqItem = {
  question: "Quais exames podem ser necessários?",
  answer:
    "Os mais comuns são a radiografia panorâmica e a tomografia, que mostram o osso e as estruturas próximas. Exames de sangue ou um parecer do seu médico também podem ser solicitados, conforme o seu histórico de saúde.",
};

export const homeFaq: FaqItem[] = [
  what,
  who,
  firstVisit,
  duration,
  exams,
  {
    question: "Como agendar uma consulta?",
    answer: `Pelo WhatsApp ou pelo telefone ${site.phone.display}. Basta dizer que gostaria de uma avaliação e a recepção combina o dia e o horário com você.`,
  },
  {
    question: "Onde fica o instituto?",
    answer: `Na ${site.address.street}, bairro ${site.address.district}, em Curitiba, Paraná. CEP ${site.address.zip}.`,
  },
];

export const implantFaq: FaqItem[] = [
  who,
  duration,
  exams,
  {
    question: "O procedimento dói?",
    answer:
      "A cirurgia é feita com anestesia local. Depois dela, algum desconforto e inchaço são esperados, e o dentista orienta os cuidados e a medicação. A intensidade varia de pessoa para pessoa. Se a ansiedade for uma preocupação, conte isso na avaliação.",
  },
  {
    question: "Quem perdeu osso pode colocar implante?",
    answer:
      "Em alguns casos, sim. Dependendo do volume de osso disponível, o planejamento pode incluir um enxerto ou outra solução. A tomografia ajuda o dentista a responder com segurança.",
  },
  {
    question: "Quais são os riscos?",
    answer:
      "Como toda cirurgia, a colocação de implantes tem riscos, entre eles infecção, sangramento e a não integração do implante ao osso. Eles são explicados antes do tratamento, junto com os cuidados para reduzi-los.",
  },
  {
    question: "Que cuidados o implante exige depois?",
    answer:
      "Escovação, limpeza entre os dentes e consultas periódicas de acompanhamento. A gengiva e o osso ao redor do implante também podem inflamar, por isso a manutenção faz parte do tratamento.",
  },
];
