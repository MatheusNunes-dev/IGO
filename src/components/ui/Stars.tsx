import { Star } from "lucide-react";

export function Stars({ className = "size-5" }: { className?: string }) {
  return (
    <span className="inline-flex gap-0.5 text-gold" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className={`${className} fill-current`} strokeWidth={0} />
      ))}
    </span>
  );
}
