"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { buttonClass } from "@/components/ui/Button";

type Consent = "granted" | "denied" | null;
const KEY = "igo-consentimento";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Montado apenas quando NEXT_PUBLIC_GA_ID existe. O GA4 só carrega após o aceite.
 * Os eventos levam nome e caminho da página, nunca mensagens, nomes ou dados de saúde.
 */
export function Analytics({ gaId }: { gaId: string }) {
  const [consent, setConsent] = useState<Consent | undefined>(undefined);
  const pathname = usePathname();

  useEffect(() => {
    const id = requestAnimationFrame(() => setConsent(localStorage.getItem(KEY) as Consent));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (consent !== "granted") return;
    const onClick = (e: MouseEvent) => {
      const name = (e.target as Element).closest<HTMLElement>("[data-track]")?.dataset.track;
      if (name) window.gtag?.("event", name, { page_path: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [consent]);

  useEffect(() => {
    if (consent === "granted" && /^\/tratamentos\/.+/.test(pathname)) {
      window.gtag?.("event", "treatment_view", { page_path: pathname });
    }
  }, [consent, pathname]);

  const choose = (value: "granted" | "denied") => {
    localStorage.setItem(KEY, value);
    setConsent(value);
  };

  return (
    <>
      {consent === "granted" && (
        <>
          <Script id="ga-init">
            {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${gaId}');`}
          </Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
        </>
      )}
      {consent === null && (
        <section
          aria-label="Aviso de cookies"
          className="fixed inset-x-0 bottom-14 z-40 border-t border-ink/15 bg-paper p-5 md:bottom-0"
        >
          <div className="wrap flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-[60ch] text-note">
              Com a sua autorização, usamos cookies de estatística para melhorar o site.{" "}
              <Link href="/politica-de-privacidade" className="underline underline-offset-4">
                Saiba mais
              </Link>
            </p>
            <div className="flex gap-3">
              <button type="button" className={buttonClass("outline")} onClick={() => choose("denied")}>
                Recusar
              </button>
              <button type="button" className={buttonClass("outline")} onClick={() => choose("granted")}>
                Aceitar
              </button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
