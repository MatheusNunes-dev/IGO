import Link from "next/link";
import type { ReactNode } from "react";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "./JsonLd";

export function Breadcrumb({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: "Início", path: "/" }, ...items];
  return (
    <nav aria-label="Trilha de navegação" className="text-note text-slate">
      <ol className="flex flex-wrap items-center gap-x-2">
        {all.map((item, i) => (
          <li key={item.path} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === all.length - 1 ? (
              <span aria-current="page">{item.name}</span>
            ) : (
              <Link
                href={item.path}
                className="inline-flex min-h-11 min-w-11 items-center underline-offset-4 hover:underline"
              >
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
      <JsonLd data={breadcrumbSchema(all)} />
    </nav>
  );
}

export function PageHeader({
  crumbs,
  title,
  children,
}: {
  crumbs: { name: string; path: string }[];
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="wrap pt-6 pb-14 md:pt-10 md:pb-20">
      <Breadcrumb items={crumbs} />
      <div className="mt-8 grid gap-6 md:mt-12 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h1 className="text-h1 lg:col-span-7">{title}</h1>
        {children && <div className="text-lead text-slate lg:col-span-5 lg:pb-2">{children}</div>}
      </div>
    </div>
  );
}
