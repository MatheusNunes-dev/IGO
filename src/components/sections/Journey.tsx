import { StepList } from "@/components/ui/StepList";

const steps = [
  { title: "Primeiro contato", text: "Você chama no WhatsApp ou liga, e a recepção encontra um horário." },
  { title: "Avaliação profissional", text: "O dentista ouve você, examina a boca e pede os exames necessários." },
  { title: "Planejamento individualizado", text: "Você recebe as opções para o seu caso e tira todas as dúvidas." },
  { title: "Tratamento indicado", text: "Cada etapa é explicada antes de acontecer, no ritmo do seu caso." },
  { title: "Acompanhamento", text: "Consultas de retorno para cuidar da cicatrização e da manutenção." },
];

export function Journey({ title = "Do primeiro contato ao acompanhamento." }: { title?: string }) {
  return (
    <section className="wrap section-y">
      <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
        <h2 className="max-w-[16ch] text-h2 lg:col-span-6">{title}</h2>
        <p className="max-w-[46ch] text-slate lg:col-span-5 lg:col-start-8">
          O caminho abaixo é uma referência. O tratamento, e se ele é indicado, depende sempre da
          avaliação individual.
        </p>
      </div>
      <StepList steps={steps} />
    </section>
  );
}
