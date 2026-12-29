"use client";

import { Menu, Phone, X } from "lucide-react";
import { useRef } from "react";
import { nav, site } from "@/config/site";
import { WhatsappButton } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { NavLink } from "./NavLink";

/** <dialog> nativo: prende o foco, fecha com Esc e devolve o foco ao botão. */
export function MobileMenu() {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  return (
    <div className="xl:hidden">
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        aria-haspopup="dialog"
        className="-mr-2 flex min-h-12 items-center gap-2 px-2 text-[1.0625rem] font-medium"
      >
        <Menu aria-hidden="true" className="size-6" strokeWidth={1.75} />
        Menu
      </button>
      <dialog
        ref={ref}
        aria-label="Menu"
        onClick={(e) => e.target === ref.current && close()}
        className="menu m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-paper text-ink"
      >
        <div className="flex min-h-full flex-col px-5 pb-8 md:px-10">
          <div className="flex h-[4.5rem] items-center justify-between">
            <Logo className="h-9 text-brand" />
            <button
              type="button"
              onClick={close}
              className="-mr-2 flex min-h-12 items-center gap-2 px-2 text-[1.0625rem] font-medium"
            >
              <X aria-hidden="true" className="size-6" strokeWidth={1.75} />
              Fechar
            </button>
          </div>
          <nav aria-label="Principal" className="mt-6">
            <ul>
              {nav.map((item) => (
                <li key={item.href} className="border-b border-ink/15">
                  <NavLink
                    {...item}
                    onNavigate={close}
                    className="flex min-h-16 items-center font-display text-[1.75rem] aria-[current=page]:text-indigo"
                  />
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto grid gap-3 pt-10">
            <WhatsappButton>Agendar avaliação</WhatsappButton>
            <a
              href={site.phone.href}
              data-track="phone_click"
              className="flex min-h-12 items-center justify-center gap-3 font-medium"
            >
              <Phone aria-hidden="true" className="size-5" strokeWidth={1.75} />
              {site.phone.display}
            </a>
          </div>
        </div>
      </dialog>
    </div>
  );
}
