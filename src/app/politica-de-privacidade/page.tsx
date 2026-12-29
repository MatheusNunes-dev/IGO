import type { ReactNode } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Pending } from "@/components/ui/Pending";
import { gaId, site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Política de privacidade",
  description:
    "Como o site do IGO Instituto Guskuma de Odontologia trata dados pessoais, em conformidade com a LGPD.",
  path: "/politica-de-privacidade",
});

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-h3">{title}</h2>
      <div className="mt-4 space-y-4 text-slate">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Política de privacidade", path: "/politica-de-privacidade" }]}
        title="Política de privacidade"
      >
        <p>Este site não tem formulários e não pede dados de saúde. Atualizada em 26 de dezembro de 2026.</p>
      </PageHeader>
      <div className="wrap space-y-12 pb-28 [&>section]:max-w-[68ch]">
        <Block title="Quem é responsável">
          <p>
            O responsável pelo tratamento dos dados é o {site.displayName}, na {site.address.street},{" "}
            {site.address.district}, {site.address.city}, {site.address.state}, telefone{" "}
            {site.phone.display}.
          </p>
          <Pending>razão social, CNPJ e contato do encarregado de dados (LGPD, art. 41)</Pending>
        </Block>
        <Block title="Quais dados este site trata">
          <p>
            Como em qualquer site, o serviço de hospedagem registra dados técnicos de acesso, como
            endereço IP, data, hora e navegador. Eles servem para manter o site seguro e funcionando.
          </p>
          <p>O site não cria contas, não recebe pagamentos e não armazena informações clínicas.</p>
        </Block>
        <Block title="WhatsApp e telefone">
          <p>
            Ao tocar em um botão de WhatsApp, você sai do site e entra em um serviço da Meta, com
            regras próprias de privacidade. A mensagem sugerida pode ser editada ou apagada antes do
            envio.
          </p>
          <p>
            Usamos o que você nos envia para responder e agendar o atendimento. Evite mandar exames
            ou detalhes de saúde antes de a equipe orientar como fazer isso.
          </p>
        </Block>
        <Block title="Google Maps">
          <p>
            O mapa das páginas inicial e de contato é carregado quando você chega perto dele. Nesse momento, o Google pode
            receber seu endereço IP e usar cookies, conforme as regras dele.
          </p>
        </Block>
        <Block title="Cookies">
          {gaId ? (
            <p>
              Cookies de estatística do Google Analytics só são usados se você aceitar. A sua escolha
              fica guardada no seu navegador, e você pode desfazê-la limpando os dados do site.
            </p>
          ) : (
            <p>Este site não usa cookies de publicidade nem de estatística.</p>
          )}
        </Block>
        <Block title="Seus direitos">
          <p>
            A Lei Geral de Proteção de Dados (Lei nº 13.709/2018) garante o direito de confirmar se
            tratamos seus dados, acessá-los, corrigi-los, pedir a exclusão quando cabível e revogar
            consentimentos. Para isso, fale conosco pelo telefone {site.phone.display}.
          </p>
          <p>
            Prontuários e registros de atendimento seguem regras e prazos de guarda próprios da área
            da saúde. Você também pode recorrer à Autoridade Nacional de Proteção de Dados (ANPD).
          </p>
        </Block>
      </div>
    </>
  );
}
