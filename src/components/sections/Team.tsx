import Link from "next/link";
import { Photo, PhotoSlot } from "@/components/ui/Photo";
import { professionals } from "@/data/professionals";

export function Team({ detailed = false }: { detailed?: boolean }) {
  return (
    <section className={detailed ? "pb-[clamp(4.5rem,3rem+6vw,8.5rem)]" : "section-y"}>
      <div className="wrap space-y-20">
        {professionals.map((p) => (
          <article key={p.name} className="grid gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-10 lg:col-span-6">
              {!detailed && <h2 className="text-h2">Quem vai cuidar de você.</h2>}
              <div className={detailed ? "" : "border-t border-ink/25 pt-8"}>
                {detailed ? (
                  <h2 className="text-h2">{p.name}</h2>
                ) : (
                  <h3 className="text-quote font-normal">{p.name}</h3>
                )}
                <p className="mt-3 text-indigo">
                  {p.title}
                  <br />
                  {p.registration}
                  {p.isTechnicalLead && ", responsável técnico"}
                </p>
                <div className="mt-6 max-w-[54ch] space-y-4 text-slate">
                  {p.bio.map((b) => (
                    <p key={b}>{b}</p>
                  ))}
                </div>
                {!detailed && (
                  <Link href="/equipe" className="text-link mt-4 text-indigo">
                    Conheça a equipe
                  </Link>
                )}
              </div>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              {p.photo ? (
                <Photo photo={p.photo} sizes="(min-width: 1024px) 40vw, 100vw" className="aspect-[4/5]" />
              ) : (
                <PhotoSlot label={`Retrato de ${p.name}`} tone="sand" className="aspect-[4/3] lg:aspect-[4/4.6]" />
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
