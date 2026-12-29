import { site } from "@/config/site";

/** Mapa do Google. O navegador só o carrega quando a seção se aproxima da tela. */
export function MapEmbed({ className = "" }: { className?: string }) {
  return (
    <iframe
      src={site.google.embedUrl}
      title={`Mapa: ${site.address.street}, ${site.address.district}, ${site.address.city}`}
      className={`block h-full w-full border-0 bg-mist ${className}`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  );
}
