import Link from "next/link";
import { WhatsappButton } from "@/components/ui/Button";
import { ImplantFigure } from "@/components/ui/ImplantDiagram";
import { getTreatment } from "@/data/treatments";

const topics = [
  {
    title: "Quando podem ser indicados",
    text: "Quando falta um dente, vários ou todos, e também para dar firmeza a uma prótese que se move.",
  },
  {
    title: "Como começa",
    text: "Com uma avaliação: conversa, exame da boca e exames de imagem, se forem necessários.",
  },
  {
    title: "Por que planejar caso a caso",
    text: "Osso, gengiva, mordida e saúde geral mudam de pessoa para pessoa. O plano muda junto.",
  },
  {
    title: "O que podem trazer",
    text: "Mais estabilidade para mastigar e falar, e um sorriso que volta a parecer completo.",
  },
];

export function ImplantsFeature() {
  return (
    <section className="on-dark bg-night text-white">
      <div className="wrap section-y">
        <div className="grid gap-12 xl:grid-cols-12 xl:items-center xl:gap-10">
          <div className="xl:col-span-5">
            <h2 className="text-h2">Implantes dentários, explicados com calma.</h2>
            <p className="mt-6 max-w-[44ch] text-lead text-haze">
              Um implante substitui a raiz de um dente perdido. Sobre ele é fixada a prótese que você
              vê no espelho. São três partes, e cada uma tem a sua função.
            </p>
            <div className="mt-9 hidden xl:block">{actions}</div>
          </div>
          <ImplantFigure className="max-w-[46rem] xl:col-span-7 xl:col-start-6 xl:max-w-none" />
        </div>
        <dl className="mt-14 border-t border-white/25 pt-12 md:columns-2 md:gap-x-16 lg:mt-20 lg:pt-16 lg:gap-x-28">
          {topics.map((t) => (
            <div key={t.title} className="mb-10 break-inside-avoid md:mb-12">
              <dt className="font-display text-h3 font-medium">{t.title}</dt>
              <dd className="mt-2.5 max-w-[48ch] text-haze">{t.text}</dd>
            </div>
          ))}
        </dl>
        <div className="xl:hidden">{actions}</div>
      </div>
    </section>
  );
}

const actions = (
  <div className="flex flex-col gap-x-8 gap-y-3 sm:flex-row sm:flex-wrap sm:items-center">
    <WhatsappButton variant="light" message={getTreatment("implantes-dentarios")!.whatsappMessage}>
      Agendar avaliação para implantes
    </WhatsappButton>
    <Link href="/tratamentos/implantes-dentarios" className="text-link justify-center">
      Ler mais sobre implantes
    </Link>
  </div>
);
