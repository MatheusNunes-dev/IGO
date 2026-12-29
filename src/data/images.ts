import about from "../../public/images/about.jpg";
import facade from "../../public/images/facade.jpg";
import hero from "../../public/images/hero.jpg";
import implantsHero from "../../public/images/implants-hero.jpg";
import implants from "../../public/images/implants.jpg";
import prosthesis from "../../public/images/prosthesis.jpg";
import sedation from "../../public/images/sedation.jpg";
import type { SitePhoto } from "@/types";

/**
 * Fotografias do banco Burst (Shopify), licença livre para uso comercial sem atribuição:
 * https://www.shopify.com/stock-photos/licenses/shopify-some-rights-reserved
 * A do topo da página inicial (hero.jpg) também vem do Burst:
 * https://www.shopify.com/stock-photos/photos/man-smiling-wide
 * São provisórias e aparecem com a legenda "Imagem ilustrativa". Ao trocar por uma
 * fotografia real da clínica, usar illustrative: false.
 */
const stock = (src: SitePhoto["src"], alt: string, position?: string): SitePhoto => ({
  src,
  alt,
  position,
  illustrative: true,
});

/** Fotografia real da clínica: sem legenda de imagem ilustrativa. */
const real = (src: SitePhoto["src"], alt: string, position?: string): SitePhoto => ({
  src,
  alt,
  position,
  illustrative: false,
});

export const images = {
  /* Publicada pela clínica no Google Maps em jun/2022. Autorização de uso pendente. */
  facade: real(facade, "Fachada do IGO na Rua Augusto Stresser, 593, com letreiro do instituto", "center 31%"),
  hero: stock(hero, "Homem idoso de cabelos grisalhos com sorriso aberto, olhando para a câmera", "50% center"),
  implants: stock(implants, "Dentista ouve uma paciente sentada na cadeira do consultório"),
  implantsHero: stock(implantsHero, "Mulher madura sorri ao lado do companheiro em um banco de praça", "72% 40%"),
  prosthesis: stock(prosthesis, "Mãos seguram um modelo em gesso de uma arcada dentária", "center 60%"),
  sedation: stock(sedation, "Ambiente claro e tranquilo com sofá, planta e janela ampla", "center 72%"),
  about: stock(about, "Casal maduro caminha de mãos dadas em um parque arborizado", "center 32%"),
};
