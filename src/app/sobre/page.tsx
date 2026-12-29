import { Quote } from "@/components/sections/AboutPreview";
import { FinalCta } from "@/components/sections/FinalCta";
import { Structure } from "@/components/sections/Structure";
import { Photo, PhotoSlot } from "@/components/ui/Photo";
import { PageHeader } from "@/components/ui/PageHeader";
import { images } from "@/data/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "O instituto",
  description:
    "Conheça o IGO Instituto Guskuma de Odontologia, clínica de implantes dentários no Juvevê, em Curitiba: a origem, a forma de atender e o espaço.",
  path: "/sobre",
});

const principles = [
  {
    title: "Acolher sem julgar",
    text: "Muita gente adia o dentista por anos, por medo, vergonha ou falta de tempo. Aqui a conversa começa de onde você está.",
  },
  {
    title: "Examinar antes de propor",
    text: "O plano vem depois da avaliação e dos exames. Você entende o motivo de cada indicação antes de decidir.",
  },
  {
    title: "Continuar por perto",
    text: "O cuidado segue nas consultas de retorno, com orientação sobre cicatrização, higiene e manutenção.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "O Instituto", path: "/sobre" }]} title="Uma clínica feita para receber bem.">
        <p>
          O IGO é uma clínica de Curitiba dedicada aos implantes dentários e às próteses sobre
          implantes.
        </p>
      </PageHeader>

      <div className="wrap">
        <Photo
          photo={images.about}
          eager
          sizes="(min-width: 1360px) 1232px, 100vw"
          className="aspect-[4/3] md:aspect-[21/9]"
        />
      </div>

      <section className="wrap section-y grid gap-12 lg:grid-cols-12">
        <h2 className="text-h2 lg:col-span-5">Como o instituto começou</h2>
        <div className="space-y-5 lg:col-span-6 lg:col-start-7">
          <p>
            Fabiano Guskuma é dentista. Bruna Guskuma vem do marketing e cuida da gestão. Os dois se
            conhecem desde a infância e, depois de trajetórias em outras empresas, decidiram abrir a
            própria clínica em Curitiba.
          </p>
          <p>
            No começo, contam, colocaram uma pergunta no papel: o que queremos do IGO? A resposta de
            Fabiano virou o ponto de partida: “Queremos acolher e não queremos julgar ninguém.”
          </p>
          <p>
            De lá para cá, a equipe cresceu com uma condição: trabalhar ao lado de profissionais que
            compartilhassem essa maneira de atender.
          </p>
        </div>
      </section>

      <section className="bg-sand">
        <div className="wrap section-y">
          <Quote className="max-w-[58rem]" />
        </div>
      </section>

      <section className="wrap section-y grid gap-12 lg:grid-cols-12">
        <PhotoSlot label="Atendimento no IGO" tone="mist" className="aspect-[4/3] lg:col-span-5 lg:aspect-auto lg:min-h-[36rem]" />
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="text-h2">O que orienta o atendimento</h2>
          <div className="mt-10 space-y-9">
            {principles.map((p) => (
              <div key={p.title}>
                <h3 className="text-h3">{p.title}</h3>
                <p className="mt-2 max-w-[54ch] text-slate">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Structure />
      <FinalCta title="Venha conhecer o IGO." text="Agende uma avaliação e converse com a equipe, sem compromisso de iniciar um tratamento." />
    </>
  );
}
