import { FinalCta } from "@/components/sections/FinalCta";
import { TreatmentsShowcase } from "@/components/sections/TreatmentsShowcase";
import { PageHeader } from "@/components/ui/PageHeader";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Tratamentos odontológicos em Curitiba",
  description:
    "Implantes dentários, próteses sobre implantes e sedação consciente no IGO Instituto Guskuma de Odontologia, no Juvevê, em Curitiba.",
  path: "/tratamentos",
});

export default function TreatmentsPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Tratamentos", path: "/tratamentos" }]} title="Tratamentos">
        <p>
          Leia com calma e anote suas dúvidas. A indicação de qualquer tratamento depende de uma
          avaliação com o dentista.
        </p>
      </PageHeader>
      <TreatmentsShowcase heading={false} />
      <FinalCta title="Não sabe por onde começar?" text="Tudo bem. Conte o que está incomodando e a equipe orienta o próximo passo." />
    </>
  );
}
