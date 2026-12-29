import { Navigation } from "lucide-react";
import { buttonClass, WhatsappButton } from "@/components/ui/Button";
import { Hours } from "@/components/ui/Hours";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { site } from "@/config/site";

export function Location({ heading = true }: { heading?: boolean }) {
  return (
    <section aria-label={heading ? undefined : "Endereço e contato"} className="grid border-t border-ink/15 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      <MapEmbed className="order-last min-h-[26rem] lg:order-first lg:min-h-[38rem]" />
      <div className="px-5 py-16 md:px-10 lg:max-w-[42rem] lg:self-center lg:px-14 xl:px-20">
        {heading && <h2 className="mb-9 text-h2">No Juvevê, em Curitiba.</h2>}
        <dl className="space-y-6">
          <div>
            <dt className="font-semibold">Endereço</dt>
            <dd>
              {site.displayName}
              <br />
              {site.address.street}, {site.address.district}
              <br />
              {site.address.city}, {site.address.state}, CEP {site.address.zip}
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Telefone e WhatsApp</dt>
            <dd>
              <a
                href={site.phone.href}
                data-track="phone_click"
                className="inline-flex min-h-11 items-center underline underline-offset-4"
              >
                {site.phone.display}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-semibold">Horários</dt>
            <dd>
              <Hours />
            </dd>
          </div>
        </dl>
        <div className="mt-9 flex flex-wrap gap-3">
          <a
            href={site.google.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-track="directions_click"
            className={buttonClass("primary", "max-sm:w-full")}
          >
            <Navigation aria-hidden="true" className="size-5" strokeWidth={1.75} />
            Como chegar<span className="sr-only"> (abre o Google Maps em nova aba)</span>
          </a>
          <WhatsappButton variant="outline" event="whatsapp_click" className="max-sm:w-full">
            Entrar em contato
          </WhatsappButton>
        </div>
      </div>
    </section>
  );
}
