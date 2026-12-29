import { WhatsappButton } from "@/components/ui/Button";
import { Stars } from "@/components/ui/Stars";
import { site } from "@/config/site";

/** Só reputação geral. Depoimentos individuais dependem de autorização dos pacientes. */
export function Reviews() {
  return (
    <section className="bg-mist">
      <div className="wrap section-y grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="max-w-[17ch] text-h2">A confiança de quem já conhece nosso cuidado.</h2>
          <p className="mt-8 text-slate">O que aparece com frequência nas avaliações:</p>
          <p className="mt-3 font-display text-quote tracking-[-0.015em] text-indigo">
            Atendimento atencioso, acompanhamento durante o tratamento, profissionalismo da equipe e
            boa experiência da recepção à consulta.
          </p>
          <WhatsappButton className="mt-10 max-sm:w-full">Agendar avaliação</WhatsappButton>
        </div>
        <div className="border-t border-ink/25 pt-7 lg:col-span-4 lg:col-start-9 xl:col-span-3 xl:col-start-10 lg:self-end">
          <p className="flex items-center gap-4">
            <span className="font-display text-[3.5rem] leading-none tracking-[-0.03em]">
              {site.google.rating}
            </span>
            <Stars className="size-6" />
          </p>
          <p className="mt-4 text-slate">Nota no Google, em {site.google.reviews} avaliações.</p>
          <a
            href={site.google.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link mt-1 text-indigo"
          >
            Ler no Google<span className="sr-only"> (abre em nova aba)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
