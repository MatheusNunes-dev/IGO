import Link from "next/link";
import type { ReactNode } from "react";
import { nav, site } from "@/config/site";
import { FacebookIcon, InstagramIcon } from "@/components/ui/BrandIcons";
import { Hours } from "@/components/ui/Hours";
import { Logo } from "@/components/ui/Logo";
import { Pending } from "@/components/ui/Pending";

const link = "inline-flex min-h-11 min-w-11 items-center gap-3 underline-offset-4 hover:underline";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-3 font-sans text-note font-medium tracking-normal text-haze">{title}</h2>
      {children}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="on-dark bg-night pb-14 text-white md:pb-0">
      <div className="wrap grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.3fr_1fr] lg:py-20">
        <div>
          <Logo className="h-14" />
          <p className="mt-5 text-haze">{site.fullName}</p>
        </div>
        <Column title="Navegação">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Column>
        <Column title="Onde estamos">
          <address className="not-italic">
            {site.address.street}
            <br />
            {site.address.district}, {site.address.city}, {site.address.state}
            <br />
            CEP {site.address.zip}
          </address>
          <a href={site.phone.href} data-track="phone_click" className={`${link} mt-2`}>
            {site.phone.display}
          </a>
          <div className="mt-2 text-haze">
            <Hours />
          </div>
        </Column>
        <Column title="Redes sociais">
          <ul>
            <li>
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className={link}>
                <InstagramIcon className="size-5" />
                Instagram<span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
            <li>
              <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className={link}>
                <FacebookIcon className="size-5" />
                Facebook<span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
          </ul>
        </Column>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap flex flex-col gap-4 py-8 text-note text-haze md:pr-28 lg:flex-row lg:items-center lg:justify-between xl:pr-28">
          <div>
            <p>
              Responsável técnico: {site.technicalLead.name}, {site.technicalLead.role.toLowerCase()},{" "}
              {site.technicalLead.cro}
              {site.clinicRegistration && <>. Clínica: {site.clinicRegistration}</>}
            </p>
            {!site.clinicRegistration && <Pending>inscrição da clínica no CRO-PR</Pending>}
            <p>© 2026 {site.displayName}</p>
          </div>
          <Link href="/politica-de-privacidade" className={`${link} text-white`}>
            Política de privacidade
          </Link>
        </div>
      </div>
    </footer>
  );
}
