import Image from "next/image";
import type { SitePhoto } from "@/types";
import { LogoMark } from "./Logo";

/** Fotografia com proporção definida pelo contêiner. Banco de imagens recebe legenda visível. */
export function Photo({
  photo,
  sizes,
  className = "",
  eager = false,
}: {
  photo: SitePhoto;
  sizes: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <figure className={`settle relative overflow-hidden bg-haze ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: photo.position ?? "center" }}
        {...(eager && { preload: true, fetchPriority: "high" as const })}
      />
      {photo.illustrative && (
        <figcaption className="absolute bottom-0 left-0 bg-paper px-3 py-1.5 text-sm leading-tight text-slate">
          Imagem ilustrativa
        </figcaption>
      )}
    </figure>
  );
}

/** Espaço reservado e identificado para uma fotografia real que a clínica ainda vai fornecer. */
export function PhotoSlot({
  label,
  tone = "mist",
  mark = true,
  className = "",
}: {
  label: string;
  tone?: "mist" | "sand" | "brand" | "night";
  /** Símbolo da marca ao fundo */
  mark?: boolean;
  className?: string;
}) {
  const tones = {
    mist: "bg-mist text-indigo",
    sand: "bg-sand text-ink",
    brand: "bg-indigo text-white",
    night: "bg-night text-white",
  };
  return (
    <div className={`relative overflow-hidden ${tones[tone]} ${className}`}>
      {mark && (
        <LogoMark className="absolute -right-[12%] -bottom-[14%] h-[88%] opacity-[0.07]" />
      )}
      <p className="absolute top-0 left-0 p-5 leading-snug md:p-6">
        <span className="block font-display text-[1.375rem]">{label}</span>
        <span className="mt-1 block text-note opacity-90">Fotografia da clínica, a fornecer</span>
      </p>
    </div>
  );
}
