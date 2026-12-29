import type { Metadata } from "next";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { Credibility } from "@/components/sections/Credibility";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { ImplantsFeature } from "@/components/sections/ImplantsFeature";
import { Journey } from "@/components/sections/Journey";
import { Location } from "@/components/sections/Location";
import { Reviews } from "@/components/sections/Reviews";
import { Structure } from "@/components/sections/Structure";
import { Team } from "@/components/sections/Team";
import { TreatmentsShowcase } from "@/components/sections/TreatmentsShowcase";
import { homeFaq } from "@/data/faq";
import { pageMetadata } from "@/lib/metadata";

const base = pageMetadata({
  title: "Implantes dentários em Curitiba | IGO Instituto Guskuma",
  description:
    "Clínica de implantes dentários em Curitiba, no Juvevê. Atendimento humanizado e planejamento individual. Agende sua avaliação pelo WhatsApp: (41) 3359-4884.",
  path: "/",
});
export const metadata: Metadata = {
  ...base,
  title: { absolute: base.title as string },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Credibility />
      <TreatmentsShowcase />
      <AboutPreview />
      <ImplantsFeature />
      <Journey />
      <Reviews />
      <Team />
      <Structure />
      <Faq items={homeFaq} name="faq-inicio" />
      <Location />
      <FinalCta />
    </>
  );
}
