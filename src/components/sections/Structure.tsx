import { Pending } from "@/components/ui/Pending";
import { Photo } from "@/components/ui/Photo";
import { site } from "@/config/site";
import { images } from "@/data/images";

/** Só fotos reais. Incluir recepção, consultório e equipamentos quando a clínica enviar. */
export function Structure() {
  return (
    <section>
      <Photo
        photo={images.facade}
        sizes="(min-width: 768px) 100vw, 133vw"
        className="aspect-[4/3] md:aspect-[2/1] md:max-h-[46rem] md:w-full"
      />
      <div className="wrap grid gap-5 pt-10 pb-[clamp(4.5rem,3rem+6vw,8.5rem)] md:pt-14 lg:grid-cols-12 lg:pt-16">
        <h2 className="max-w-[18ch] text-h2 lg:col-span-6">Um lugar para chegar com tranquilidade.</h2>
        <div className="lg:col-span-5 lg:col-start-8 lg:pt-2">
          <p className="max-w-[44ch] text-lead text-slate">
            O instituto fica na {site.address.street}, no bairro {site.address.district}. Procure o
            muro azul.
          </p>
          <Pending>fotos da recepção, do consultório e dos equipamentos</Pending>
        </div>
      </div>
    </section>
  );
}
