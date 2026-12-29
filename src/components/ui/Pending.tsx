/** Aviso de informação pendente. Só aparece em desenvolvimento. */
export function Pending({ children }: { children: string }) {
  if (process.env.NODE_ENV !== "development") return null;
  return (
    <span className="mt-1 block w-fit border border-dashed border-current px-2 py-0.5 text-sm">
      Pendente: {children}
    </span>
  );
}
