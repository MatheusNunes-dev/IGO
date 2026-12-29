import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[60vh] flex-col items-start justify-center py-24">
      <h1 className="text-h2">Não encontramos esta página.</h1>
      <p className="mt-4 text-lead text-slate">O endereço pode ter mudado. Volte ao início para continuar.</p>
      <Link href="/" className={buttonClass("primary", "mt-8")}>
        Ir para o início
      </Link>
    </div>
  );
}
