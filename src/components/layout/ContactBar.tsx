import { Phone } from "lucide-react";
import { site } from "@/config/site";
import { whatsappUrl } from "@/lib/links";
import { WhatsappIcon } from "@/components/ui/BrandIcons";

/** Mobile: barra fixa com telefone e WhatsApp. A partir de md: botão flutuante discreto. */
export function ContactBar() {
  return (
    <aside aria-label="Contato rápido">
      <div className="on-dark fixed inset-x-0 bottom-0 z-30 grid grid-cols-[2fr_3fr] bg-night pb-[env(safe-area-inset-bottom)] text-[1.0625rem] font-medium text-white md:hidden">
        <a
          href={site.phone.href}
          data-track="phone_click"
          className="flex min-h-14 items-center justify-center gap-2.5 -outline-offset-4"
        >
          <Phone aria-hidden="true" className="size-5" strokeWidth={1.75} />
          Ligar
        </a>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          data-track="whatsapp_click"
          className="flex min-h-14 items-center justify-center gap-2.5 bg-indigo -outline-offset-4"
        >
          <WhatsappIcon className="size-5" />
          WhatsApp
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      </div>
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        data-track="whatsapp_click"
        className="on-dark fixed right-6 bottom-6 z-30 hidden size-14 items-center justify-center rounded-full border-2 border-paper bg-indigo text-white transition-colors hover:bg-night md:flex"
      >
        <WhatsappIcon className="size-6" />
        <span className="sr-only">Conversar pelo WhatsApp (abre em nova aba)</span>
      </a>
    </aside>
  );
}
