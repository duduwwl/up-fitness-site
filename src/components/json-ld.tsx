import { address, brand, contact, hours, googleReviews, mapsUrl } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

const SCHEMA_DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Schema.org não aceita "24:00"; meia-noite vira 23:59 para o dia não virar o seguinte.
const time = (value: string) => (value === "24:00" ? "23:59" : value);

// Coordenadas da unidade no Google Maps (place_id ChIJhQ-1CrasypQRjXkoY_Jf_Uk).
const geo = { latitude: -21.2613404, longitude: -44.9888076 };

const data = {
  "@context": "https://schema.org",
  "@type": "ExerciseGym",
  "@id": new URL("#academia", siteUrl).href,
  name: brand.unitName,
  alternateName: [brand.name, "UP Fitness Lavras", "Up Fitness Academia"],
  description: brand.tagline,
  url: siteUrl,
  telephone: `+${contact.whatsappNumber}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: address.street,
    addressLocality: address.city,
    addressRegion: address.state,
    postalCode: address.postalCode,
    addressCountry: "BR",
  },
  geo: { "@type": "GeoCoordinates", ...geo },
  areaServed: { "@type": "City", name: address.city },
  hasMap: mapsUrl,
  sameAs: [contact.instagramUnit, contact.instagramFranchise, googleReviews.url],
  openingHoursSpecification: hours.map((day) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: day.days.map((index) => SCHEMA_DAYS[index]),
    opens: time(day.open),
    closes: time(day.close),
  })),
};

/**
 * Dados estruturados da academia para a busca local.
 * Sem `aggregateRating`: o Google proíbe marcar as próprias avaliações na
 * página do negócio, e isso pode custar os resultados ricos do perfil.
 */
export function JsonLd() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
