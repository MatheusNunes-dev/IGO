import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { treatments } from "@/data/treatments";

/* Cada link diz para onde leva */
const linkLabels: Record<string, string> = {
  "proteses-sobre-implantes": "Conhecer as próteses",
  "sedacao-consciente": "Entender a sedação",
};

export function TreatmentsShowcase({ heading = true }: { heading?: boolean }) {
  const [main, ...others] = treatments;
  return (
    <section
      aria-label={heading ? undefined : "Lista de tratamentos"}
      className={heading ? "section-y" : "pb-[clamp(4.5rem,3rem+6vw,8.5rem)]"}
    >
      <div className="wrap">
        {!heading && <h2 className="sr-only">Tratamentos oferecidos</h2>}
        {heading && (
          <div className="mb-12 grid gap-5 md:mb-16 lg:grid-cols-12">
            <h2 className="text-h2 lg:col-span-6">Cuidado especializado para cada sorriso.</h2>
            <p className="text-lead text-slate lg:col-span-5 lg:col-start-8 lg:pt-2">
              A implantodontia é o centro do nosso trabalho, junto com as próteses e os cuidados que
              acompanham cada etapa.
            </p>
          </div>
        )}

        <article className="group relative grid lg:grid-cols-12">
          <Photo
            photo={main.photo}
            sizes="(min-width: 1360px) 930px, (min-width: 1024px) 75vw, 100vw"
            className="aspect-[4/3] md:aspect-[16/9] lg:col-span-9 lg:col-start-1 lg:row-start-1 lg:aspect-[3/2]"
          />
          <div className="relative bg-paper pt-7 md:pt-9 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:self-end lg:pt-12 lg:pl-12">
            <h3 className="text-h2 font-normal">
              <Link href={`/tratamentos/${main.slug}`} className="after:absolute after:inset-0">
                {main.name}
              </Link>
            </h3>
            <p className="mt-4 text-slate">{main.summary}</p>
            <span className="text-link mt-4 text-indigo">
              Entenda o tratamento
            </span>
          </div>
        </article>

        <div className="mt-16 grid gap-14 md:mt-28 md:grid-cols-12 md:gap-8">
          {others.map((t, i) => (
            <article
              key={t.slug}
              className={`group relative ${i === 0 ? "md:col-span-4" : "md:col-span-6 md:col-start-6 md:mt-32"}`}
            >
              <Photo
                photo={t.photo}
                sizes="(min-width: 768px) 46vw, 100vw"
                className={i === 0 ? "aspect-[4/5] max-md:aspect-[4/3]" : "aspect-[4/3]"}
              />
              <h3 className="mt-6 text-h3">
                <Link href={`/tratamentos/${t.slug}`} className="after:absolute after:inset-0">
                  {t.name}
                </Link>
              </h3>
              <p className="mt-2 max-w-[46ch] text-slate">{t.summary}</p>
              <span className="text-link mt-2 text-indigo">
                {linkLabels[t.slug] ?? t.name}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
