import { site } from "@/config/site";
import { Pending } from "./Pending";

export function Hours() {
  if (site.hours) {
    return (
      <ul>
        {site.hours.map((h) => (
          <li key={h.days}>
            {h.days}: {h.time}
          </li>
        ))}
      </ul>
    );
  }
  return (
    <>
      <p>Consulte os horários por telefone ou WhatsApp.</p>
      <Pending>horários de atendimento</Pending>
    </>
  );
}
