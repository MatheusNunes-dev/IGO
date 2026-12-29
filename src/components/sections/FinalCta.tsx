import { WhatsappButton } from "@/components/ui/Button";
import { site } from "@/config/site";

export function FinalCta({
  title = "Seu próximo sorriso começa com uma conversa.",
  text = "Agende uma avaliação e conheça as possibilidades de tratamento para o seu caso.",
  message,
}: {
  title?: string;
  text?: string;
  message?: string;
}) {
  return (
    <section className="bg-sand">
      <div className="wrap grid gap-8 py-20 md:py-28 lg:grid-cols-12 lg:items-end lg:py-36">
        <h2 className="max-w-[15ch] text-h1 lg:col-span-7">{title}</h2>
        <div className="lg:col-span-5 lg:col-start-8 xl:col-span-4 xl:col-start-9 lg:pb-2">
          <p className="max-w-[36ch] text-lead text-ink/85">{text}</p>
          <WhatsappButton message={message} className="mt-8 max-sm:w-full">
            Agendar avaliação pelo WhatsApp
          </WhatsappButton>
          <p className="mt-3 text-note">
            Se preferir, ligue para{" "}
            <a
              href={site.phone.href}
              data-track="phone_click"
              className="inline-flex min-h-11 items-center whitespace-nowrap underline underline-offset-4"
            >
              {site.phone.display}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
