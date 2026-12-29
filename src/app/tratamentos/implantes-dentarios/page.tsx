import Link from "next/link";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { WhatsappButton } from "@/components/ui/Button";
import { ImplantFigure } from "@/components/ui/ImplantDiagram";
import { Breadcrumb } from "@/components/ui/PageHeader";
import { Photo } from "@/components/ui/Photo";
import { StepList } from "@/components/ui/StepList";
import { site } from "@/config/site";
import { images } from "@/data/images";
import { getTreatment } from "@/data/treatments";
import { pageMetadata } from "@/lib/metadata";

const t = getTreatment("implantes-dentarios")!;

export const metadata = pageMetadata({
  title: t.metaTitle,
  description: t.metaDescription,
  path: `/tratamentos/${t.slug}`,
});

const indications = [
  { title: "Falta um dente", text: "Um implante com coroa pode repor o dente sem desgastar os vizinhos." },
  { title: "Faltam vários dentes", text: "Alguns implantes podem sustentar uma prótese que ocupa o espaço de todos eles." },
  { title: "Faltam todos os dentes", text: "Uma arcada completa pode ser apoiada sobre implantes distribuídos no osso." },
  { title: "A dentadura se move", text: "Implantes podem dar apoio à prótese e reduzir o movimento ao comer e falar." },
];

const benefits = [
  "Mais estabilidade para mastigar",
  "Mais segurança para falar e sorrir",
  "Dentes vizinhos preservados",
  "Estímulo ao osso na região do implante",
];

const steps = [
  { title: "Avaliação e exames", text: "Conversa sobre a sua saúde, exame da boca e exames de imagem para conhecer o osso disponível." },
  { title: "Planejamento", text: "Definição do número e da posição dos implantes, do tipo de prótese e das etapas. É o momento de perguntar tudo." },
  { title: "Colocação do implante", text: "Cirurgia com anestesia local. Quando há indicação, a sedação consciente pode ser considerada." },
  { title: "Cicatrização", text: "O osso se une ao implante ao longo de alguns meses. Muitas vezes uma prótese provisória é usada nesse período." },
  { title: "Prótese definitiva", text: "Com o implante firme, a coroa ou a prótese é confeccionada, ajustada e fixada." },
  { title: "Manutenção", text: "Higiene diária e consultas periódicas ajudam a proteger a gengiva e o osso." },
];

export default function ImplantsPage() {
  return (
    <>
      <section className="grid lg:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)]">
        <div className="wrap-start flex flex-col justify-center pt-6 pb-12 lg:py-14">
          <Breadcrumb
            items={[
              { name: "Tratamentos", path: "/tratamentos" },
              { name: t.name, path: `/tratamentos/${t.slug}` },
            ]}
          />
          <h1 className="mt-6 text-h1">Implantes dentários em Curitiba</h1>
          <p className="mt-6 max-w-[42ch] text-lead text-slate">
            Perder dentes muda a forma de comer, falar e se sentir. Veja como os implantes funcionam
            e o que é avaliado antes de indicá-los.
          </p>
          <div className="mt-8 flex flex-col gap-x-8 gap-y-3 sm:flex-row sm:items-center">
            <WhatsappButton message={t.whatsappMessage}>Agendar avaliação</WhatsappButton>
            <a href="#etapas" className="text-link justify-center text-indigo">
              Ver as etapas
            </a>
          </div>
        </div>
        <Photo photo={images.implantsHero} eager sizes="(min-width: 1024px) 72vw, 100vw" className="aspect-[4/3] md:aspect-[16/10] lg:aspect-auto lg:min-h-[40rem]" />
      </section>

      <section className="on-dark bg-night text-white">
        <div className="wrap section-y grid items-center gap-12 xl:grid-cols-12">
          <ImplantFigure className="order-last max-w-[46rem] xl:order-first xl:col-span-7 xl:max-w-none" />
          <div className="xl:col-span-4 xl:col-start-9">
            <h2 className="text-h2">O que é um implante</h2>
            <p className="mt-6 max-w-[54ch] text-lead text-haze">
              É uma pequena estrutura, em geral de titânio, colocada no osso no lugar da raiz que se
              perdeu. O osso cresce ao redor dela e a mantém firme.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap section-y">
        <h2 className="max-w-[18ch] text-h2">Quando o implante pode ser indicado</h2>
        <dl className="mt-12 border-b border-ink/20">
          {indications.map((i) => (
            <div key={i.title} className="grid gap-2 border-t border-ink/20 py-7 md:grid-cols-12 md:items-baseline md:gap-8">
              <dt className="font-display text-h3 font-medium md:col-span-5">{i.title}</dt>
              <dd className="max-w-[54ch] text-slate md:col-span-7">{i.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-mist">
        <div className="wrap section-y grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-h2">O que o tratamento pode trazer</h2>
            <p className="mt-5 max-w-[42ch] text-slate">
              Os benefícios variam conforme o caso, a saúde de cada pessoa e os cuidados depois do
              tratamento.
            </p>
          </div>
          <ul className="lg:col-span-6 lg:col-start-7">
            {benefits.map((b) => (
              <li key={b} className="py-3 font-display text-h3 text-indigo">
                {b}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="etapas" className="wrap section-y">
        <div className="grid gap-5 lg:grid-cols-12">
          <h2 className="text-h2 lg:col-span-6">Etapas do tratamento</h2>
          <p className="text-slate lg:col-span-5 lg:col-start-8 lg:pt-2">
            A ordem e a duração mudam de pessoa para pessoa. Alguns casos pedem etapas adicionais,
            como enxerto ósseo.
          </p>
        </div>
        <StepList steps={steps} />
      </section>

      <section className="bg-sand">
        <div className="wrap section-y grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-h2">Por que a avaliação vem primeiro</h2>
            <div className="mt-6 max-w-[54ch] space-y-5">
              <p>
                Duas pessoas com o mesmo dente perdido podem precisar de planos diferentes. O volume
                de osso, a saúde da gengiva, a mordida, os remédios de uso contínuo e doenças como
                diabetes entram na conta.
              </p>
              <p>
                Por isso os exames são feitos antes da proposta. Em alguns casos, a melhor indicação
                pode ser outra, e saber disso também é parte do cuidado.
              </p>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="text-h3">No Instituto Guskuma</h2>
            <ul className="mt-5 border-b border-ink/20">
              <li className="border-t border-ink/20 py-4">Clínica com foco em implantes e próteses sobre implantes</li>
              <li className="border-t border-ink/20 py-4">
                Responsável técnico: {site.technicalLead.name}, {site.technicalLead.cro}
              </li>
              <li className="border-t border-ink/20 py-4">
                <Link href="/tratamentos/sedacao-consciente" className="underline underline-offset-4">
                  Sedação consciente
                </Link>{" "}
                como recurso, quando indicada
              </li>
              <li className="border-t border-ink/20 py-4">
                Nota {site.google.rating} em {site.google.reviews} avaliações no Google
              </li>
              <li className="border-t border-ink/20 py-4">No Juvevê, na {site.address.street}</li>
            </ul>
          </div>
        </div>
      </section>

      <Faq items={t.faq} name="faq-implantes" />
      <FinalCta
        title="Vamos conversar sobre o seu caso?"
        text="Conte o que aconteceu e tire suas dúvidas. A equipe combina com você o melhor horário."
        message={t.whatsappMessage}
      />
    </>
  );
}
