import { FaqList } from "@/components/ui/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/config/site";
import { faqSchema } from "@/lib/schema";
import type { FaqItem } from "@/types";

export function Faq({ items, name }: { items: FaqItem[]; name: string }) {
  return (
    <section className="border-t border-ink/15">
      <div className="wrap section-y grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-h2">Perguntas frequentes</h2>
          <p className="mt-5 max-w-[36ch] text-slate">
            As respostas são gerais e não substituem uma consulta. Se preferir conversar, ligue para{" "}
            <a
              href={site.phone.href}
              data-track="phone_click"
              className="whitespace-nowrap text-indigo underline underline-offset-4"
            >
              {site.phone.display}
            </a>
            .
          </p>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <FaqList items={items} name={name} />
        </div>
      </div>
      <JsonLd data={faqSchema(items)} />
    </section>
  );
}
