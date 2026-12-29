import type { ReactNode } from "react";
import { WhatsappIcon } from "./BrandIcons";
import { whatsappUrl } from "@/lib/links";

const base =
  "inline-flex min-h-[3.25rem] items-center justify-center gap-3 rounded-[4px] px-4 py-3 max-[380px]:gap-2 max-[380px]:px-2.5 max-[380px]:text-base sm:px-6 text-center text-[1.0625rem] font-medium leading-tight transition-colors duration-200";

const variants = {
  primary: "bg-indigo text-white hover:bg-night active:bg-night",
  light: "bg-white text-night hover:bg-haze active:bg-haze",
  outline: "border border-indigo/50 text-indigo hover:border-indigo hover:bg-indigo hover:text-white",
};

export function buttonClass(variant: keyof typeof variants = "primary", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

export function WhatsappButton({
  children,
  message,
  variant = "primary",
  className,
  event = "appointment_click",
}: {
  children: ReactNode;
  message?: string;
  variant?: keyof typeof variants;
  className?: string;
  event?: "appointment_click" | "whatsapp_click";
}) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      data-track={event}
      className={buttonClass(variant, className)}
    >
      <WhatsappIcon className="size-5 shrink-0" />
      <span>
        {children}
        <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
      </span>
    </a>
  );
}
