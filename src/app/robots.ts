import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

// O site é exportado estático (`output: "export"`): a rota precisa ser declarada estática.
export const dynamic = "force-static";

// /contratacao/ não entra no sitemap e já sai do índice pelo noindex da própria página:
// bloquear aqui impediria o rastreamento e, com ele, a leitura do noindex.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: new URL("sitemap.xml", siteUrl).href,
  };
}
