import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Manrope } from "next/font/google";
import { MotionRoot } from "@/components/reveal";
import { JsonLd } from "@/components/json-ld";
import { hours } from "@/content/site";
import { rangeText } from "@/lib/hours";
import { siteUrl } from "@/lib/site-url";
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
  metadataBase: new URL(siteUrl),
  // O site responde em dois domínios; este é o oficial para busca e compartilhamento.
  alternates: { canonical: "/" },
  title: "UP Fitness Zona Sul | Academia em Lavras, MG",
  description,
  applicationName: "UP Fitness",
  // Propriedade do Search Console (upfitnessacademias.com.br).
  verification: { google: "hjsUuYCWK1-7rzdoQVz9CuS1looJPcLE_Gizk-F6QMo" },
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
        <JsonLd />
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

