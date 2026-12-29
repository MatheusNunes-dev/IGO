import { Location } from "@/components/sections/Location";
import { FaqList } from "@/components/ui/FaqList";
import { WhatsappButton } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { homeFaq } from "@/data/faq";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contato e localização",
  description:
    "Fale com o IGO Instituto Guskuma: (41) 3359-4884, telefone e WhatsApp. Rua Augusto Stresser, 593, Juvevê, Curitiba, PR, CEP 80040-310.",
  path: "/contato",
});

const beforeVisit = homeFaq.filter((f) => /avaliação\?|exames|agendar/.test(f.question));

export default function ContactPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Contato", path: "/contato" }]} title="Fale com o instituto.">
        <p>O WhatsApp é o caminho mais rápido para agendar. Se preferir, ligue.</p>
        <WhatsappButton className="mt-6 max-sm:w-full">Agendar pelo WhatsApp</WhatsappButton>
      </PageHeader>
      <Location heading={false} />
      <section className="wrap section-y grid gap-10 lg:grid-cols-12">
        <h2 className="text-h2 lg:col-span-4">Antes da sua primeira visita</h2>
        <div className="lg:col-span-7 lg:col-start-6">
          <FaqList items={beforeVisit} name="faq-contato" />
        </div>
      </section>
    </>
  );
}
