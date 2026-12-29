import type { CSSProperties } from "react";

/** Etapas em degraus: no desktop cada linha começa um pouco depois da anterior. */
export function StepList({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="mt-12 lg:mt-20">
      {steps.map((s, i) => (
        <li
          key={s.title}
          style={{ "--i": i } as CSSProperties}
          className="grid grid-cols-[3.25rem_minmax(0,1fr)] border-t border-ink/25 py-6 md:grid-cols-[5rem_15rem_minmax(0,1fr)] xl:grid-cols-[5.5rem_23rem_minmax(0,1fr)] md:items-baseline md:gap-x-4 lg:ml-[calc(var(--i)*5.5%)] lg:py-8"
        >
          <span className="row-span-2 font-display text-[2.75rem] leading-[0.9] text-indigo md:row-span-1 lg:text-[3.5rem]">
            {i + 1}
          </span>
          <h3 className="text-h3">{s.title}</h3>
          <p className="mt-1.5 max-w-[46ch] text-slate max-md:col-start-2 md:mt-0">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
