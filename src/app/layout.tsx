import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Manrope } from "next/font/google";
import { MotionRoot } from "@/components/reveal";
import { hours } from "@/content/site";
import { rangeText } from "@/lib/hours";
import "./globals.css";
import { BrandOpening } from "@/components/brand-opening";

const display = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["800"],
});

const text = Manrope({
  variable: "--font-text",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const weekday = hours[0];
const description = `Academia de musculação na Zona Sul de Lavras (MG): dois andares climatizados, equipamentos importados, aberta de ${weekday.label.toLowerCase()} das ${rangeText(weekday.open, weekday.close)}. Planos com horário livre.`;

export const metadata: Metadata = {
  // Endereço oficial do site. Variável própria: NEXT_PUBLIC_SITE_URL já existe no projeto
  // da Vercel apontando para o domínio .vercel.app, que não é o endereço do negócio.
  metadataBase: new URL(process.env.NEXT_PUBLIC_CANONICAL_URL ?? "https://upfitnessacademias.com.br/"),
  // O site responde em dois domínios; este é o oficial para busca e compartilhamento.
  alternates: { canonical: "/" },
  title: "UP Fitness Zona Sul | Academia em Lavras, MG",
  description,
  applicationName: "UP Fitness",
  openGraph: {
    title: "UP Fitness Zona Sul · Lavras",
    description,
    locale: "pt_BR",
    type: "website",
    siteName: "UP Fitness",
  },
  twitter: { card: "summary_large_image", title: "UP Fitness Zona Sul · Lavras", description },
};

export const viewport: Viewport = {
  themeColor: "#0e0e0e",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${text.variable}`}>
      <body>
        <BrandOpening />
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        <noscript>
          {/* Without script, entrance animations never run: keep everything visible. */}
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <MotionRoot>{children}</MotionRoot>
      </body>
    </html>
  );
}

