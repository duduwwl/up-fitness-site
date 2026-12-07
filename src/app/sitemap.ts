import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

// O site é exportado estático (`output: "export"`): sem isto, `new Date()` torna a rota dinâmica.
export const dynamic = "force-static";

// Só a home: /contratacao/ é demonstração e está marcada como noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
