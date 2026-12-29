import Link from "next/link";
import { nav } from "@/config/site";
import { WhatsappButton } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6 short:h-14 xl:h-20">
        <Link href="/" className="flex min-h-12 items-center text-brand">
          <Logo className="h-9 xl:h-10" />
        </Link>
        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex gap-9">
            {nav.map((item) => (
              <li key={item.href}>
                <NavLink
                  {...item}
                  className="inline-flex min-h-11 items-center border-b-2 border-transparent text-[1.0625rem] transition-colors hover:text-indigo aria-[current=page]:border-brand aria-[current=page]:text-indigo"
                />
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-4">
          <div className="hidden md:block">
            <WhatsappButton>Agendar avaliação</WhatsappButton>
          </div>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
