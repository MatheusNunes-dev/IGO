import { Check } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { WhatsappButton } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { Photo } from "@/components/ui/Photo";
import { getTreatment, treatments } from "@/data/treatments";
import { pageMetadata } from "@/lib/metadata";

/** Implantes tem página própria em ../implantes-dentarios. */
export function generateStaticParams() {
  return treatments.filter((t) => t.slug !== "implantes-dentarios").map((t) => ({ slug: t.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/tratamentos/[slug]">) {
  const t = getTreatment((await params).slug);
  if (!t) return {};
  return pageMetadata({
    title: t.metaTitle,
    description: t.metaDescription,
    path: `/tratamentos/${t.slug}`,
  });
}

export default async function TreatmentPage({ params }: PageProps<"/tratamentos/[slug]">) {
  const t = getTreatment((await params).slug);
  if (!t) notFound();
  const others = treatments.filter((o) => o.slug !== t.slug);

  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Tratamentos", path: "/tratamentos" },
          { name: t.name, path: `/tratamentos/${t.slug}` },
        ]}
        title={t.name}
      >
        <p>{t.intro}</p>
      </PageHeader>
      <div className="wrap">
        <Photo photo={t.photo} eager sizes="(min-width: 1360px) 1232px, 100vw" className="aspect-[4/3] md:aspect-[21/9]" />
      </div>
      <div className="wrap section-y grid gap-14 lg:grid-cols-12">
        <div className="space-y-14 lg:col-span-7">
          {t.sections.map((s) => (
            <section key={s.title}>
              <h2 className="text-h3">{s.title}</h2>
              <div className="mt-4 max-w-[62ch] space-y-4 text-slate">
                {s.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {s.list && (
                  <ul className="space-y-3">
                    {s.list.map((i) => (
                      <li key={i} className="flex gap-3">
                        <Check aria-hidden="true" className="mt-1.5 size-5 shrink-0 text-brand" strokeWidth={2} />
                        {i}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>
        <aside aria-label="Agendamento" className="lg:col-span-4 lg:col-start-9">
          <div className="bg-mist p-7 lg:sticky lg:top-28 lg:p-6 xl:p-9">
            <p className="font-display text-h3">Cada caso começa por uma avaliação.</p>
            <p className="mt-3 text-slate">
              É nela que o dentista verifica se este tratamento é indicado para você.
            </p>
            <WhatsappButton message={t.whatsappMessage} className="mt-6 w-full">
              Agendar avaliação
            </WhatsappButton>
          </div>
        </aside>
      </div>
      <Faq items={t.faq} name={`faq-${t.slug}`} />
      <section className="border-t border-ink/15">
        <div className="wrap py-16">
          <h2 className="text-h3">Veja também</h2>
          <ul className="mt-4 flex flex-col gap-x-10 sm:flex-row">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/tratamentos/${o.slug}`} className="text-link text-indigo">
                  {o.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta message={t.whatsappMessage} />
    </>
  );
}
