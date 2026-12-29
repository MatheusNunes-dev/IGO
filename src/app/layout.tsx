import type { Metadata, Viewport } from "next";
import { DM_Sans, Livvic } from "next/font/google";
import { Analytics } from "@/components/layout/Analytics";
import { ContactBar } from "@/components/layout/ContactBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/ui/JsonLd";
import { gaId, indexable, siteUrl } from "@/config/site";
import { dentistSchema } from "@/lib/schema";
import "./globals.css";

const livvic = Livvic({ variable: "--font-livvic", subsets: ["latin"], weight: ["400", "500"] });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(
    siteUrl ??
      process.env.PAGES_BASE_URL ??
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000"),
  ),
  title: {
    default: "Implantes dentários em Curitiba | IGO Instituto Guskuma",
    template: "%s | IGO Instituto Guskuma",
  },
  robots: { index: indexable, follow: indexable },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#fbfaf8" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${livvic.variable} ${dmSans.variable}`}
    >
      <body>
        <a
          href="#conteudo"
          className="fixed top-2 left-2 z-50 -translate-y-24 bg-night px-5 py-3 font-medium text-white focus:translate-y-0"
        >
          Ir para o conteúdo
        </a>
        <Header />
        <main id="conteudo" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <ContactBar />
        <JsonLd data={dentistSchema()} />
        {gaId && <Analytics gaId={gaId} />}
      </body>
    </html>
  );
}
