import { site } from "@/config/site";

const items = [
  { title: "Atendimento humanizado,", text: "da recepção à cadeira do dentista." },
  { title: "Planejamento individualizado,", text: "com exames e avaliação antes de qualquer proposta." },
  { title: "Foco em implantes dentários", text: "e nas próteses que vão sobre eles." },
];

/** A foto do topo avança sobre esta faixa. A nota do Google já aparece logo acima. */
export function Credibility() {
  return (
    <section aria-label="Por que escolher o IGO" className="bg-mist">
      <div className="wrap grid gap-10 py-14 md:py-20 lg:grid-cols-12 lg:pt-20 lg:pb-24">
        <ul className="space-y-5 lg:col-span-6">
          {items.map((item) => (
            <li key={item.title} className="font-display text-h3 text-slate">
              <strong className="font-medium text-ink">{item.title}</strong> {item.text}
            </li>
          ))}
        </ul>
        <p className="border-t border-ink/20 pt-6 text-note text-slate lg:col-span-4 lg:col-start-8 lg:mt-16 lg:self-end">
          <span className="block font-medium text-ink">{site.technicalLead.name}</span>
          {site.technicalLead.role}, {site.technicalLead.cro}. Responsável técnico pelo instituto.
        </p>
      </div>
    </section>
  );
}
