import { Plus } from "lucide-react";
import type { FaqItem } from "@/types";

export function FaqList({ items, name }: { items: FaqItem[]; name: string }) {
  return (
    <div className="faq border-b border-ink/20">
      {items.map((item) => (
        <details key={item.question} name={name} className="border-t border-ink/20">
          <summary className="flex min-h-16 items-center justify-between gap-6 py-5 hover:text-indigo">
            <h3 className="font-sans text-[1.25rem] leading-snug font-medium tracking-normal">
              {item.question}
            </h3>
            <Plus aria-hidden="true" className="plus size-6 shrink-0 text-brand" strokeWidth={1.75} />
          </summary>
          <p className="max-w-[62ch] pr-10 pb-7 text-slate">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
