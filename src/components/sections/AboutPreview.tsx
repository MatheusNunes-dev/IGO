import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { images } from "@/data/images";

export function AboutPreview() {
  return (
    <section className="bg-sand">
      <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <Photo
          photo={images.about}
          sizes="(min-width: 1024px) 80vw, 100vw"
          className="aspect-[4/3] md:aspect-[16/9] lg:aspect-auto lg:min-h-[42rem]"
        />
        <div className="px-5 pt-14 md:px-10 md:pt-20 lg:self-end lg:px-16 lg:pt-24 xl:px-24">
          <h2 className="max-w-[16ch] text-h2">Mais do que tratamentos, cuidado com pessoas.</h2>
          <div className="mt-7 max-w-[50ch] space-y-5">
            <p>
              O instituto nasceu do trabalho de Fabiano Guskuma, dentista, e Bruna Guskuma, gestora.
              O casal se conhece desde a infância e escolheu Curitiba para abrir a própria clínica.
            </p>
            <p>
              A ideia que guiou esse começo continua simples: receber bem quem chega, ouvir a sua
              história e só então falar de tratamento.
            </p>
          </div>
          <Link href="/sobre" className="text-link mt-5 text-indigo">
            Conheça o instituto
          </Link>
        </div>
      </div>
      <div className="wrap py-14 md:py-24 lg:grid lg:grid-cols-12 lg:py-28">
        <Quote className="rise lg:col-span-9 lg:col-start-3" />
      </div>
    </section>
  );
}

/** Fala publicada na imprensa. Fonte: VR News, 3 de março de 2023. */
export function Quote({ className = "" }: { className?: string }) {
  return (
    <figure className={className}>
      <blockquote className="font-display text-quote tracking-[-0.015em] text-balance">
        “Sempre perguntamos a nós mesmos, como gostaríamos que nossa mãe fosse atendida numa
        clínica?”
      </blockquote>
      <figcaption className="mt-6 text-note text-ink/80">
        Dr. Fabiano Guskuma, em entrevista ao{" "}
        <a
          href="https://vrnews.com.br/instituto-guskuma-de-odontologia-igo-transforma-e-empodera-pessoas/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4"
        >
          VR News<span className="sr-only"> (abre em nova aba)</span>
        </a>
        , março de 2023
      </figcaption>
    </figure>
  );
}
