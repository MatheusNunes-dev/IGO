import { FinalCta } from "@/components/sections/FinalCta";
import { Team } from "@/components/sections/Team";
import { PageHeader } from "@/components/ui/PageHeader";
import { Pending } from "@/components/ui/Pending";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Nossa equipe",
  description:
    "Conheça quem atende no IGO Instituto Guskuma de Odontologia, em Curitiba. Responsável técnico: Dr. Fabiano U. Guskuma, CRO-PR 21.654.",
  path: "/equipe",
});

export default function TeamPage() {
  return (
    <>
      <PageHeader crumbs={[{ name: "Nossa Equipe", path: "/equipe" }]} title="Gente que escuta antes de tratar.">
        <p>
          Você tem o direito de saber quem cuida de você. O registro de qualquer dentista pode ser
          consultado no Conselho Regional de Odontologia.
        </p>
        <Pending>nomes, CRO e fotos dos demais profissionais</Pending>
      </PageHeader>
      <Team detailed />
      <FinalCta title="Converse com a nossa equipe." />
    </>
  );
}
