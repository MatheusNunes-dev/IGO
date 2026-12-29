import Link from "next/link";
import { WhatsappButton } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Stars } from "@/components/ui/Stars";
import { site } from "@/config/site";
import { images } from "@/data/images";

export function Hero() {
  return (
    <section className="grid lg:min-h-[min(calc(100svh-5rem),52rem)] lg:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)]">
      <div className="wrap-start flex flex-col justify-center py-7 md:py-16 lg:py-12 short:py-3">
        <h1 className="text-h1 short:text-h2">Volte a sorrir com confiança.</h1>
        <p className="mt-5 max-w-[34ch] md:mt-7 short:mt-3 short:max-w-none text-lead text-slate">
          Cuidado especializado em implantes dentários e saúde bucal, com atendimento humanizado em
          Curitiba.
        </p>
        <div className="mt-6 flex flex-col gap-x-8 gap-y-1 md:mt-8 short:mt-4 sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center">
          <WhatsappButton>Agendar minha avaliação</WhatsappButton>
          <Link href="/sobre" className="text-link justify-center text-indigo">
            Conheça o instituto
          </Link>
        </div>
        <a
          href={site.google.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex min-h-12 md:mt-8 w-fit flex-wrap items-center gap-x-3 gap-y-1 text-note text-slate underline-offset-4 hover:underline lg:mt-12"
        >
          <Stars />
          <span>
            <strong className="font-semibold text-ink">{site.google.rating} no Google</strong>, com{" "}
            {site.google.reviews} avaliações
            <span className="sr-only"> (abre em nova aba)</span>
          </span>
        </a>
      </div>
      <Photo
        photo={images.hero}
        eager
        sizes="(min-width: 1024px) 86vw, 110vw"
        className="aspect-[4/3.6] md:aspect-[16/10] lg:z-10 lg:-mb-20 lg:aspect-auto"
      />
    </section>
  );
}
